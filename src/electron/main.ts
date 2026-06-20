import { app, BrowserWindow, ipcMain, dialog } from 'electron'
import path from 'path'
import fs from 'fs/promises'

const isDev = process.env.NODE_ENV === 'development' || !!process.env.VITE_DEV_SERVER_URL
let mainWindow: BrowserWindow | null = null

const recentFilePath = () => path.join(app.getPath('userData'), 'recent.json')

async function readRecentFiles() {
  try {
    const p = recentFilePath()
    const raw = await fs.readFile(p, 'utf-8')
    return JSON.parse(raw)
  } catch (e) {
    return []
  }
}

async function writeRecentFiles(list: any[]) {
  try {
    const p = recentFilePath()
    await fs.mkdir(path.dirname(p), { recursive: true })
    await fs.writeFile(p, JSON.stringify(list || []), 'utf-8')
  } catch (e) {
    console.error('Failed to write recent files', e)
  }
}

async function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1280,
    height: 800,
    minWidth: 1024,
    minHeight: 720,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    },
    show: false
  })

  if (isDev) {
    const url = 'http://localhost:5173'
    await mainWindow.loadURL(url)
    mainWindow.webContents.openDevTools()
  } else {
    const indexHtml = `file://${path.join(__dirname, '../renderer/index.html')}`
    await mainWindow.loadURL(indexHtml)
  }

  mainWindow.once('ready-to-show', () => {
    mainWindow?.show()
  })

  mainWindow.on('closed', () => {
    mainWindow = null
  })
}

app.whenReady().then(async () => {
  await createWindow()
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})

/**
 * File system IPC handlers
 */

ipcMain.handle('file:open', async (_, providedPath?: string) => {
  try {
    let filePath = providedPath
    if (!filePath) {
      const res = await dialog.showOpenDialog({
        properties: ['openFile'],
        filters: [
          { name: 'Documents', extensions: ['sodium', 'html', 'json', 'docx'] },
          { name: 'All Files', extensions: ['*'] }
        ]
      })

      if (res.canceled || res.filePaths.length === 0) return { canceled: true }
      filePath = res.filePaths[0]
    }

    const content = await fs.readFile(filePath, 'utf-8')

    // update recent files
    const recent = await readRecentFiles()
    const existing = recent.find((r: any) => r.path === filePath)
    const now = new Date().toISOString()
    if (existing) existing.lastOpened = now
    else recent.unshift({ path: filePath, lastOpened: now })
    // keep up to 50
    await writeRecentFiles(recent.slice(0, 50))

    return { canceled: false, filePath, content }
  } catch (err) {
    console.error('file:open error', err)
    return { canceled: false, error: String(err) }
  }
})

ipcMain.handle('file:save', async (_, { filePath, content }: { filePath?: string; content: string }) => {
  try {
    if (!filePath) {
      const res = await dialog.showSaveDialog({
        filters: [
          { name: 'Sodium format', extensions: ['sodium'] },
          { name: 'HTML', extensions: ['html'] },
          { name: 'JSON', extensions: ['json'] }
        ]
      })
      if (res.canceled || !res.filePath) return { canceled: true }
      filePath = res.filePath
    }

    await fs.mkdir(path.dirname(filePath), { recursive: true })
    await fs.writeFile(filePath, content, 'utf-8')

    const recent = await readRecentFiles()
    const now = new Date().toISOString()
    const existing = recent.find((r: any) => r.path === filePath)
    if (existing) existing.lastOpened = now
    else recent.unshift({ path: filePath, lastOpened: now })
    await writeRecentFiles(recent.slice(0, 50))

    return { canceled: false, filePath }
  } catch (err) {
    console.error('file:save error', err)
    return { canceled: false, error: String(err) }
  }
})

ipcMain.handle('file:getRecent', async () => {
  try {
    const recent = await readRecentFiles()
    return { success: true, recent }
  } catch (err) {
    console.error('file:getRecent', err)
    return { success: false, error: String(err) }
  }
})

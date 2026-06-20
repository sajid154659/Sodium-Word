import { contextBridge, ipcRenderer } from 'electron'

contextBridge.exposeInMainWorld('electronAPI', {
  showOpenDialog: (options: any) => ipcRenderer.invoke('dialog:showOpenDialog', options),
  showSaveDialog: (options: any) => ipcRenderer.invoke('dialog:showSaveDialog', options),

  // File operations
  openFile: (providedPath?: string) => ipcRenderer.invoke('file:open', providedPath),
  saveFile: (args: { filePath?: string; content: string }) => ipcRenderer.invoke('file:save', args),
  getRecentFiles: () => ipcRenderer.invoke('file:getRecent'),

  send: (channel: string, ...args: any[]) => {
    ipcRenderer.send(channel, ...args)
  },
  on: (channel: string, listener: (...args: any[]) => void) => {
    ipcRenderer.on(channel, (_, ...args) => listener(...args))
  }
})

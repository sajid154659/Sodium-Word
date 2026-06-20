declare global {
  interface Window {
    electronAPI?: {
      showOpenDialog: (opts: any) => Promise<any>
      showSaveDialog: (opts: any) => Promise<any>
      openFile: (providedPath?: string) => Promise<any>
      saveFile: (args: { filePath?: string; content: string }) => Promise<any>
      getRecentFiles: () => Promise<any>
      send: (channel: string, ...args: any[]) => void
      on: (channel: string, listener: (...args: any[]) => void) => void
    }
  }
}

export const openFile = async (providedPath?: string) => {
  return window.electronAPI?.openFile(providedPath)
}

export const saveFile = async (args: { filePath?: string; content: string }) => {
  return window.electronAPI?.saveFile(args)
}

export const getRecentFiles = async () => {
  return window.electronAPI?.getRecentFiles()
}

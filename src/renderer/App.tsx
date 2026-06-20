import React from 'react'
import Editor from './components/Editor'
import { openFile, saveFile, getRecentFiles } from './utils/ipc'

export default function App() {
  const handleOpen = async () => {
    const res = await openFile()
    if (res?.canceled) return
    if (res.error) {
      alert('Failed to open file: ' + res.error)
      return
    }
    // TODO: load content into editor store
    console.log('Opened', res.filePath)
    alert('Opened file: ' + res.filePath)
  }

  const handleSave = async () => {
    // TODO: get content from editor store; using placeholder
    const placeholder = '<p>Exported content</p>'
    const res = await saveFile({ content: placeholder })
    if (res?.canceled) return
    if (res.error) {
      alert('Failed to save file: ' + res.error)
      return
    }
    alert('Saved to ' + res.filePath)
  }

  const handleRecent = async () => {
    const res = await getRecentFiles()
    if (res.success) {
      console.log('Recent files', res.recent)
      alert('Recent files:\n' + res.recent.map((r: any) => r.path).join('\n'))
    }
  }

  return (
    <div className="h-screen w-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-white">
      <div className="flex h-full">
        <aside className="w-64 p-4 bg-white/60 backdrop-blur-sm border-r rounded-r-xl dark:bg-gray-800/60">
          <h2 className="text-xl font-semibold mb-4">Sodium Write</h2>
          <div className="space-y-2">
            <button onClick={() => alert('New document (not implemented)')} className="w-full py-2 px-3 rounded-md bg-sodium-blue text-white">New</button>
            <button onClick={handleOpen} className="w-full py-2 px-3 rounded-md border">Open</button>
            <button onClick={handleSave} className="w-full py-2 px-3 rounded-md border">Save</button>
            <button onClick={handleRecent} className="w-full py-2 px-3 rounded-md border">Recent</button>
          </div>
        </aside>

        <main className="flex-1 p-6">
          <div className="rounded-xl bg-white/70 dark:bg-gray-800/60 p-4 h-full backdrop-blur-sm shadow-lg">
            <div className="mb-4">
              <h3 className="text-lg font-medium">Untitled document</h3>
            </div>

            <Editor />
          </div>
        </main>
      </div>
    </div>
  )
}

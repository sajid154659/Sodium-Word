import React, { useEffect } from 'react'
import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Link from '@tiptap/extension-link'
import Image from '@tiptap/extension-image'
import Table from '@tiptap/extension-table'
import TableRow from '@tiptap/extension-table-row'
import TableHeader from '@tiptap/extension-table-header'
import TableCell from '@tiptap/extension-table-cell'

export default function Editor() {
  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        history: true
      }),
      Link.configure({
        openOnClick: true
      }),
      Image,
      Table.configure({
        resizable: true
      }),
      TableRow,
      TableHeader,
      TableCell
    ],
    content: `<p>Welcome to <strong>Sodium Write</strong> — a modern editor scaffold.</p><p>Start writing...</p>`
  })

  useEffect(() => {
    return () => {
      editor?.destroy()
    }
  }, [editor])

  if (!editor) return null

  return (
    <div className="h-full">
      <div className="mb-3 flex items-center gap-2">
        <button
          onClick={() => editor.chain().focus().toggleBold().run()}
          className="px-3 py-1 rounded-md border"
        >
          B
        </button>
        <button
          onClick={() => editor.chain().focus().toggleItalic().run()}
          className="px-3 py-1 rounded-md border"
        >
          I
        </button>
        <button
          onClick={() => editor.chain().focus().toggleStrike().run()}
          className="px-3 py-1 rounded-md border"
        >
          S
        </button>

        <button
          onClick={() =>
            editor.chain().focus().setParagraph().run()
          }
          className="px-3 py-1 rounded-md border"
        >
          P
        </button>

        <button
          onClick={() => editor.chain().focus().insertTable({ rows: 2, cols: 3, withHeaderRow: true }).run()}
          className="px-3 py-1 rounded-md border"
        >
          Insert table
        </button>
      </div>

      <div className="ProseMirror bg-transparent min-h-[400px] p-4 rounded-md">
        <EditorContent editor={editor} />
      </div>
    </div>
  )
}

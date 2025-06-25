import React from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";

const RichTextEditor = () => {
  const editor = useEditor({
    extensions: [StarterKit],
    content: "<p>Hello, this is a Tiptap editor!</p>",
  });

  if (!editor) return null;

  return (
    <div className="p-4 border rounded shadow">
      {/* Toolbar */}
      <div className="flex gap-2 mb-4">
        <button
          onClick={() => editor.chain().focus().toggleBold().run()}
          className={editor.isActive("bold") ? "bg-black text-white px-2 py-1" : "bg-gray-200 px-2 py-1"}
        >
          Bold
        </button>
        <button
          onClick={() => editor.chain().focus().toggleItalic().run()}
          className={editor.isActive("italic") ? "bg-black text-white px-2 py-1" : "bg-gray-200 px-2 py-1"}
        >
          Italic
        </button>
        <button
          onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
          className={editor.isActive("heading", { level: 1 }) ? "bg-black text-white px-2 py-1" : "bg-gray-200 px-2 py-1"}
        >
          H1
        </button>
        <button
          onClick={() => editor.chain().focus().setParagraph().run()}
          className={editor.isActive("paragraph") ? "bg-black text-white px-2 py-1" : "bg-gray-200 px-2 py-1"}
        >
          Paragraph
        </button>
      </div>

      {/* Editable Area */}
      <EditorContent editor={editor} className="min-h-[150px] border p-2 rounded bg-white" />
    </div>
  );
};

export default RichTextEditor;

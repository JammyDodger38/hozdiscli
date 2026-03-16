// components/TiptapEditor.jsx
'use client'

import { EditorContent, useEditor } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import { useEffect } from 'react'

export default function TiptapEditor({
	content,
	onChange,
	placeholder = 'Введите описание...',
}) {
	const editor = useEditor({
		extensions: [
			StarterKit.configure({
				heading: false,
			}),
		],
		content: content || '',
		onUpdate: ({ editor }) => {
			onChange(editor.getHTML())
		},
		editable: true,
		immediatelyRender: false,
	})

	useEffect(() => {
		if (editor && editor.getHTML() !== content) {
			editor.commands.setContent(content || '')
		}
	}, [content, editor])

	if (!editor) {
		return (
			<div className='border rounded-md p-2 min-h-[120px] bg-gray-50 animate-pulse' />
		)
	}

	return (
		<div className='relative border rounded-md p-2 min-h-[120px]'>
			{editor && (
				<div className='flex flex-wrap gap-1 mb-2 p-1 bg-gray-100 rounded'>
					<button
						type='button'
						onClick={() => editor.chain().focus().toggleBulletList().run()}
						className={
							editor.isActive('bulletList') ? 'bg-gray-300' : 'bg-white'
						}
					>
						•
					</button>
				</div>
			)}
			<EditorContent
				editor={editor}
				className='outline-none prose prose-sm max-w-none text-gray-700 min-h-[80px]'
			/>
		</div>
	)
}

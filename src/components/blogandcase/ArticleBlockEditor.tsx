'use client';

import { EditorContent, useEditor } from '@tiptap/react';
import Image from '@tiptap/extension-image';
import Link from '@tiptap/extension-link';
import Placeholder from '@tiptap/extension-placeholder';
import Underline from '@tiptap/extension-underline';
import StarterKit from '@tiptap/starter-kit';
import {
  Bold,
  Heading2,
  Heading3,
  ImagePlus,
  Italic,
  Link2,
  List,
  ListOrdered,
  Quote,
  Redo2,
  RemoveFormatting,
  Undo2,
  Underline as UnderlineIcon,
} from 'lucide-react';
import { type ChangeEvent, useEffect, useRef, useState } from 'react';

function normalizeHtml(editorHtml: string) {
  const trimmed = editorHtml.trim();

  if (!trimmed || trimmed === '<p></p>') {
    return '';
  }

  return trimmed;
}

type ToolbarButtonProps = {
  active?: boolean;
  disabled?: boolean;
  label: string;
  onClick: () => void;
};

function ToolbarButton({
  active = false,
  disabled = false,
  label,
  onClick,
}: ToolbarButtonProps) {
  return (
    <button
      className={[
        'inline-flex h-10 items-center justify-center rounded-xl border px-3 text-sm font-semibold transition-colors',
        active
          ? 'border-sky-200 bg-sky-50 text-sky-700'
          : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50',
        disabled ? 'cursor-not-allowed opacity-45' : '',
      ].join(' ')}
      disabled={disabled}
      onClick={onClick}
      type="button"
    >
      {label}
    </button>
  );
}

export function ArticleBlockEditor({
  initialContent = '',
  slug,
  title,
  type,
}: {
  initialContent?: string;
  slug: string;
  title: string;
  type: 'blog' | 'case-study';
}) {
  const [contentValue, setContentValue] = useState('');
  const [uploadError, setUploadError] = useState('');
  const [isUploadingImage, setIsUploadingImage] = useState(false);
  const imageInputRef = useRef<HTMLInputElement | null>(null);

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: {
          levels: [2, 3],
        },
      }),
      Underline,
      Link.configure({
        autolink: true,
        openOnClick: false,
      }),
      Image.configure({
        inline: false,
      }),
      Placeholder.configure({
        placeholder:
          'Write the article here. Use the toolbar for headings, lists, links, quotes, and inline images.',
      }),
    ],
    content: initialContent,
    editorProps: {
      attributes: {
        class: 'rich-editor-content min-h-[360px] focus:outline-none',
      },
    },
    immediatelyRender: false,
    onCreate({ editor: currentEditor }) {
      setContentValue(normalizeHtml(currentEditor.getHTML()));
    },
    onUpdate({ editor: currentEditor }) {
      setContentValue(normalizeHtml(currentEditor.getHTML()));
    },
  });

  useEffect(() => {
    if (!editor) {
      return;
    }

    const normalizedInitialContent = normalizeHtml(initialContent);

    if (normalizeHtml(editor.getHTML()) === normalizedInitialContent) {
      return;
    }

    editor.commands.setContent(normalizedInitialContent || '<p></p>', {
      emitUpdate: false,
    });
    setContentValue(normalizedInitialContent);
  }, [editor, initialContent]);

  async function handleImageSelection(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (!file || !editor) {
      return;
    }

    setIsUploadingImage(true);
    setUploadError('');

    try {
      const payload = new FormData();
      payload.set('file', file);
      payload.set('type', type);
      payload.set('title', title);
      payload.set('slug', slug);

      const response = await fetch('/api/blogandcase/upload-image', {
        body: payload,
        method: 'POST',
      });

      const result = (await response.json()) as { error?: string; url?: string };

      if (!response.ok || !result.url) {
        throw new Error(result.error || 'Unable to upload image.');
      }

      editor
        .chain()
        .focus()
        .setImage({
          alt: file.name.replace(/\.[^.]+$/, ''),
          src: result.url,
        })
        .run();
    } catch (error) {
      setUploadError(
        error instanceof Error ? error.message : 'Unable to upload image right now.'
      );
    } finally {
      setIsUploadingImage(false);

      if (imageInputRef.current) {
        imageInputRef.current.value = '';
      }
    }
  }

  function handleSetLink() {
    if (!editor) {
      return;
    }

    const previousUrl = editor.getAttributes('link').href as string | undefined;
    const nextUrl = window.prompt('Enter the link URL', previousUrl || 'https://');

    if (nextUrl === null) {
      return;
    }

    if (!nextUrl.trim()) {
      editor.chain().focus().extendMarkRange('link').unsetLink().run();
      return;
    }

    editor.chain().focus().extendMarkRange('link').setLink({ href: nextUrl }).run();
  }

  return (
    <div className="space-y-3">
      <input name="content" type="hidden" value={contentValue} />
      <input
        accept="image/*"
        className="hidden"
        onChange={handleImageSelection}
        ref={imageInputRef}
        type="file"
      />

      <div className="rich-editor-shell overflow-hidden rounded-[1.6rem] border border-slate-200 bg-white shadow-[0_18px_42px_rgba(15,23,42,0.06)]">
        <div className="rich-editor-toolbar flex flex-wrap items-center gap-2 border-b border-slate-200 bg-slate-50/80 px-4 py-3">
          <ToolbarButton
            active={editor?.isActive('bold')}
            disabled={!editor?.can().chain().focus().toggleBold().run()}
            label="Bold"
            onClick={() => editor?.chain().focus().toggleBold().run()}
          />
          <ToolbarButton
            active={editor?.isActive('italic')}
            disabled={!editor?.can().chain().focus().toggleItalic().run()}
            label="Italic"
            onClick={() => editor?.chain().focus().toggleItalic().run()}
          />
          <ToolbarButton
            active={editor?.isActive('underline')}
            disabled={!editor?.can().chain().focus().toggleUnderline().run()}
            label="Underline"
            onClick={() => editor?.chain().focus().toggleUnderline().run()}
          />
          <ToolbarButton
            active={editor?.isActive('heading', { level: 2 })}
            label="Heading 2"
            onClick={() => editor?.chain().focus().toggleHeading({ level: 2 }).run()}
          />
          <ToolbarButton
            active={editor?.isActive('heading', { level: 3 })}
            label="Heading 3"
            onClick={() => editor?.chain().focus().toggleHeading({ level: 3 }).run()}
          />
          <ToolbarButton
            active={editor?.isActive('bulletList')}
            label="Bullets"
            onClick={() => editor?.chain().focus().toggleBulletList().run()}
          />
          <ToolbarButton
            active={editor?.isActive('orderedList')}
            label="Numbers"
            onClick={() => editor?.chain().focus().toggleOrderedList().run()}
          />
          <ToolbarButton
            active={editor?.isActive('blockquote')}
            label="Quote"
            onClick={() => editor?.chain().focus().toggleBlockquote().run()}
          />
          <ToolbarButton
            active={editor?.isActive('link')}
            label="Link"
            onClick={handleSetLink}
          />
          <ToolbarButton
            disabled={isUploadingImage}
            label={isUploadingImage ? 'Uploading image...' : 'Image'}
            onClick={() => imageInputRef.current?.click()}
          />
          <ToolbarButton
            label="Clear"
            onClick={() =>
              editor
                ?.chain()
                .focus()
                .clearNodes()
                .unsetAllMarks()
                .run()
            }
          />
          <ToolbarButton
            disabled={!editor?.can().chain().focus().undo().run()}
            label="Undo"
            onClick={() => editor?.chain().focus().undo().run()}
          />
          <ToolbarButton
            disabled={!editor?.can().chain().focus().redo().run()}
            label="Redo"
            onClick={() => editor?.chain().focus().redo().run()}
          />
        </div>

        <div className="px-5 py-5">
          <div className="mb-3 flex flex-wrap gap-2 text-xs font-medium text-slate-400">
            <span className="inline-flex items-center gap-1">
              <Bold className="h-3.5 w-3.5" />
              Rich text
            </span>
            <span className="inline-flex items-center gap-1">
              <Heading2 className="h-3.5 w-3.5" />
              Headings
            </span>
            <span className="inline-flex items-center gap-1">
              <List className="h-3.5 w-3.5" />
              Lists
            </span>
            <span className="inline-flex items-center gap-1">
              <ImagePlus className="h-3.5 w-3.5" />
              Images
            </span>
            <span className="inline-flex items-center gap-1">
              <Link2 className="h-3.5 w-3.5" />
              Links
            </span>
          </div>
          <EditorContent editor={editor} />
        </div>
      </div>

      {uploadError ? (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          {uploadError}
        </div>
      ) : null}

      <div className="flex flex-wrap gap-2 text-xs leading-6 text-slate-500">
        <span className="inline-flex items-center gap-1">
          <Italic className="h-3.5 w-3.5" />
          Formatting toolbar
        </span>
        <span className="inline-flex items-center gap-1">
          <UnderlineIcon className="h-3.5 w-3.5" />
          Linkable, styled text
        </span>
        <span className="inline-flex items-center gap-1">
          <ListOrdered className="h-3.5 w-3.5" />
          Ordered sections
        </span>
        <span className="inline-flex items-center gap-1">
          <Quote className="h-3.5 w-3.5" />
          Editorial blocks
        </span>
        <span className="inline-flex items-center gap-1">
          <RemoveFormatting className="h-3.5 w-3.5" />
          Reset formatting
        </span>
        <span className="inline-flex items-center gap-1">
          <Undo2 className="h-3.5 w-3.5" />
          <Redo2 className="h-3.5 w-3.5" />
          Revision friendly
        </span>
      </div>
    </div>
  );
}

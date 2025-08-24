"use client";

import "./tiptap.css";

import { Color } from "@tiptap/extension-color";
import Highlight from "@tiptap/extension-highlight";
import Link from "@tiptap/extension-link";
import Subscript from "@tiptap/extension-subscript";
import Superscript from "@tiptap/extension-superscript";
import TextAlign from "@tiptap/extension-text-align";
import TextStyle from "@tiptap/extension-text-style";
import Typography from "@tiptap/extension-typography";
import Underline from "@tiptap/extension-underline";
import StarterKit from "@tiptap/starter-kit";
import Placeholder from "@tiptap/extension-placeholder";
import { EditorContent, type Extension, useEditor } from "@tiptap/react";
import { cn } from "@/lib/utils";
import { FloatingToolbar } from "@/components/tiptap/extensions/floating-toolbar";
import { EditorToolbar } from "./toolbars/editor-toolbar";
import { TipTapFloatingMenu } from "@/components/tiptap/extensions/floating-menu";
import SearchAndReplace from "@/components/tiptap/extensions/search-and-replace";
import { Label } from "../ui/label";
import { useEffect } from "react";

const extensionFn = (isSearch: boolean) => {
  const baseExtensions = [
    StarterKit.configure({
      orderedList: {
        HTMLAttributes: {
          class: "list-decimal",
        },
      },
      bulletList: {
        HTMLAttributes: {
          class: "list-disc",
        },
      },
      heading: {
        levels: [1, 2, 3, 4],
      },
    }),
    Placeholder.configure({
      emptyNodeClass: "is-editor-empty",
      placeholder: ({ node }) => {
        switch (node.type.name) {
          case "heading":
            return `Heading ${node.attrs.level}`;
          case "detailsSummary":
            return "Section title";
          case "codeBlock":
            return "";
          default:
            return "Write, type '/' for commands";
        }
      },
      includeChildren: false,
    }),
    TextAlign.configure({
      types: ["heading", "paragraph"],
    }),
    TextStyle,
    Subscript,
    Superscript,
    Underline,
    Link,
    Color,
    Highlight.configure({
      multicolor: true,
    }),
    Typography,
  ];

  if (isSearch) return [...baseExtensions, SearchAndReplace];

  return baseExtensions;
};
interface RichTextEditorProps {
  label?: string;
  content: string;
  className?: string;
  isSearch?: boolean;
  required?: boolean;
  setContent: (text: string) => void;
}
export const RichTextEditor = ({
  label = "",
  content = "",
  setContent,
  className = "",
  required = false,
  isSearch = true,
}: RichTextEditorProps) => {
  const extensions = extensionFn(isSearch);
  const editor = useEditor({
    immediatelyRender: false,
    extensions: extensions as Extension[],
    content: content,
    editorProps: {
      attributes: {
        class: "max-w-full focus:outline-none",
      },
    },
    onUpdate: ({ editor }) => {
      const text = editor.getHTML();
      setContent(text);
    },
  });

  useEffect(() => {
    if (editor && editor.getHTML() !== content) {
      editor.commands.setContent(content);
    }
  }, [content, editor]);

  if (!editor) return null;

  return (
    <div className="flex flex-col gap-1">
      {label && (
        <Label>
          {label} {required && <span className="text-red-500 -ml-0.5">*</span>}
        </Label>
      )}
      <div
        className={cn(
          "relative max-h-[calc(100dvh-6rem)]  w-full overflow-hidden overflow-y-scroll border bg-card rounded-xl",
          className
        )}>
        <EditorToolbar editor={editor} isSearch={isSearch} />
        <FloatingToolbar editor={editor} />
        <TipTapFloatingMenu editor={editor} />
        <EditorContent
          editor={editor}
          className=" min-h-[250px] w-full min-w-full cursor-text"
        />
      </div>
    </div>
  );
};

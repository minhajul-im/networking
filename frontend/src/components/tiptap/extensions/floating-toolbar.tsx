"use client";

import { BubbleMenu, type Editor } from "@tiptap/react";
import { BoldToolbar } from "../toolbars/bold";
import { ItalicToolbar } from "../toolbars/italic";
import { UnderlineToolbar } from "../toolbars/underline";
import { LinkToolbar } from "../toolbars/link";
import { ColorHighlightToolbar } from "../toolbars/color-and-highlight";
import { ToolbarProvider } from "../toolbars/toolbar-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { HeadingsToolbar } from "../toolbars/headings";
import { BulletListToolbar } from "../toolbars/bullet-list";
import { OrderedListToolbar } from "../toolbars/ordered-list";
import { AlignmentToolbar } from "../toolbars/alignment";
import { BlockquoteToolbar } from "../toolbars/blockquote";
import { useEffect, useState } from "react";
import { useMediaQuery } from "@/hooks/use-media-query";

export function FloatingToolbar({ editor }: { editor: Editor | null }) {
  const [isMounted, setIsMounted] = useState(false);
  const isMobile = useMediaQuery("(max-width: 640px)");

  useEffect(() => {
    if (!editor?.options.element || !isMobile) return;

    const handleContextMenu = (e: Event) => {
      e.preventDefault();
    };

    const el = editor.options.element;
    el.addEventListener("contextmenu", handleContextMenu);

    return () => el.removeEventListener("contextmenu", handleContextMenu);
  }, [editor, isMobile]);

  useEffect(() => {
    setIsMounted(true);
    return () => setIsMounted(false);
  }, []);

  if (!editor || !isMounted) {
    return null;
  }

  if (!isMobile) {
    return null;
  }

  return (
    <TooltipProvider>
      <BubbleMenu
        tippyOptions={{
          duration: 100,
          placement: "bottom",
          offset: [0, 10],
          appendTo: () => document.body,
        }}
        shouldShow={({ editor }) => {
          return editor.isEditable && editor.isFocused;
        }}
        editor={editor}
        className="w-full min-w-full mx-0 shadow-sm border rounded-sm bg-background">
        <ToolbarProvider editor={editor}>
          <ScrollArea className="h-fit py-0.5 w-full">
            <div className="flex items-center px-2 gap-0.5">
              <div className="flex items-center gap-0.5 p-1">
                <BoldToolbar />
                <ItalicToolbar />
                <UnderlineToolbar />
                <Separator orientation="vertical" className="h-6 mx-1" />

                <HeadingsToolbar />
                <BulletListToolbar />
                <OrderedListToolbar />
                <Separator orientation="vertical" className="h-6 mx-1" />

                <ColorHighlightToolbar />
                <LinkToolbar />
                <Separator orientation="vertical" className="h-6 mx-1" />

                <AlignmentToolbar />
                <BlockquoteToolbar />
              </div>
            </div>
            <ScrollBar className="h-0.5" orientation="horizontal" />
          </ScrollArea>
        </ToolbarProvider>
      </BubbleMenu>
    </TooltipProvider>
  );
}

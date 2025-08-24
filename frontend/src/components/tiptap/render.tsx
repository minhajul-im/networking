"use client";

import "./tiptap.css";
import React from "react";

export const RenderTextEditor = ({
  content,
  styles = {},
}: {
  content: string;
  styles?: { [key: string | number]: string | number };
}) => {
  return (
    <div
      className="ProseMirror"
      style={styles}
      dangerouslySetInnerHTML={{ __html: content }}
    />
  );
};

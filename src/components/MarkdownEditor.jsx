import React, { useState, useEffect } from "react";
import PreviewPane from "./PreviewPane";

export default function MarkdownEditor() {
  const [markdown, setMarkdown] = useState(
    localStorage.getItem("draft") || ""
  );

  useEffect(() => {
    localStorage.setItem("draft", markdown);
  }, [markdown]);

  return (
    <div className="editor-container">
      <textarea
        className="markdown-input"
        value={markdown}
        onChange={(e) => setMarkdown(e.target.value)}
        placeholder="Write your Markdown here..."
      ></textarea>
      <PreviewPane markdown={markdown} />
    </div>
  );
}

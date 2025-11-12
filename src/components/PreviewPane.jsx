import React from "react";
import { marked } from "marked";

export default function PreviewPane({ markdown }) {
  const getMarkdownText = () => {
    const rawMarkup = marked.parse(markdown, { breaks: true });
    return { __html: rawMarkup };
  };

  return (
    <div
      className="preview-pane"
      dangerouslySetInnerHTML={getMarkdownText()}
    ></div>
  );
}

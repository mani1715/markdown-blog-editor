import React, { useState } from "react";
import { marked } from "marked";
import "./App.css";

function App() {
  const [markdown, setMarkdown] = useState("# Hello 👋\nStart typing your markdown here...");

  const handleChange = (e) => {
    setMarkdown(e.target.value);
  };

  // Convert markdown to HTML
  const getMarkdownText = () => {
    const rawMarkup = marked.parse(markdown, { breaks: true });
    return { __html: rawMarkup };
  };

  return (
    <div className="container">
      <h1 className="title">📝 Markdown Blog Editor</h1>
      <div className="editor-preview">
        <textarea
          className="editor"
          value={markdown}
          onChange={handleChange}
        />
        <div
          className="preview"
          dangerouslySetInnerHTML={getMarkdownText()}
        />
      </div>
    </div>
  );
}

export default App;

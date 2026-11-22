import React, { useMemo, useState } from "react";
import Editor from "react-simple-code-editor";
import Prism from "prismjs";
import "./prism-theme.css";

// Import Prism core languages
import "prismjs/components/prism-markup.js"; // HTML, XML, SVG
import "prismjs/components/prism-css.js";
import "prismjs/components/prism-clike.js";
import "prismjs/components/prism-javascript.js";
import "prismjs/components/prism-jsx.js";
import "prismjs/components/prism-typescript.js";
import "prismjs/components/prism-tsx.js";
import "prismjs/components/prism-json.js";
import "prismjs/components/prism-python.js";
import "prismjs/components/prism-markdown.js";
import "prismjs/components/prism-bash.js";
import "prismjs/components/prism-yaml.js";
import "prismjs/components/prism-sql.js";

import { Copy, Check, FileCode } from "lucide-react";

// Detect language and Prism grammar from filename
export const getLanguageDetails = (filename = "") => {
  if (!filename) return { id: "text", name: "Plain Text", grammar: null };

  const ext = filename.split(".").pop()?.toLowerCase();

  switch (ext) {
    case "html":
    case "htm":
    case "svg":
    case "xml":
      return { id: "markup", name: "HTML", grammar: Prism.languages.markup };
    case "js":
    case "mjs":
    case "cjs":
      return { id: "javascript", name: "JavaScript", grammar: Prism.languages.javascript };
    case "jsx":
      return { id: "jsx", name: "React JSX", grammar: Prism.languages.jsx || Prism.languages.javascript };
    case "ts":
      return { id: "typescript", name: "TypeScript", grammar: Prism.languages.typescript || Prism.languages.javascript };
    case "tsx":
      return { id: "tsx", name: "React TSX", grammar: Prism.languages.tsx || Prism.languages.jsx || Prism.languages.javascript };
    case "css":
    case "scss":
    case "less":
      return { id: "css", name: "CSS", grammar: Prism.languages.css };
    case "json":
      return { id: "json", name: "JSON", grammar: Prism.languages.json };
    case "py":
      return { id: "python", name: "Python", grammar: Prism.languages.python };
    case "md":
    case "markdown":
      return { id: "markdown", name: "Markdown", grammar: Prism.languages.markdown };
    case "sh":
    case "bash":
    case "zsh":
      return { id: "bash", name: "Shell", grammar: Prism.languages.bash };
    case "yml":
    case "yaml":
      return { id: "yaml", name: "YAML", grammar: Prism.languages.yaml };
    case "sql":
      return { id: "sql", name: "SQL", grammar: Prism.languages.sql };
    default:
      return { id: "clike", name: ext ? ext.toUpperCase() : "Plain Text", grammar: Prism.languages.clike };
  }
};

const CodeEditor = ({
  filename,
  value = "",
  onChange,
  onSave,
  readOnly = false,
}) => {
  const [copied, setCopied] = useState(false);

  const langDetails = useMemo(() => getLanguageDetails(filename), [filename]);

  const lines = useMemo(() => {
    return (value || "").split("\n");
  }, [value]);

  const highlightCode = (code) => {
    if (!code) return "";
    const grammar = langDetails.grammar || Prism.languages.clike;
    if (!grammar) {
      // Escape HTML for plain text
      return code
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
    }
    try {
      return Prism.highlight(code, grammar, langDetails.id);
    } catch (err) {
      console.warn("Prism highlight error:", err);
      return code
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
    }
  };

  const handleCopy = () => {
    if (!value) return;
    navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-col h-full w-full bg-zinc-950/95 overflow-hidden">
      {/* Editor Main Canvas with Sticky Gutter */}
      <div className="flex-1 overflow-auto custom-scrollbar flex relative">
        {/* Line Numbers Gutter */}
        <div
          className="sticky left-0 z-10 select-none py-3.5 px-3 text-right text-zinc-600 bg-zinc-950 border-r border-zinc-800/80 font-mono text-[13px] shrink-0"
          style={{ minWidth: "48px" }}
        >
          {lines.map((_, index) => (
            <div
              key={index}
              className="leading-[1.6] h-[20.8px] text-zinc-600 hover:text-zinc-400 transition-colors"
            >
              {index + 1}
            </div>
          ))}
        </div>

        {/* Code Editor Surface */}
        <div className="flex-1 min-w-[500px]">
          <Editor
            value={value}
            onValueChange={onChange}
            highlight={highlightCode}
            padding={14}
            tabSize={2}
            insertSpaces={true}
            className="code-editor-wrapper"
            textareaClassName="code-editor-textarea outline-none"
            style={{
              fontFamily:
                '"JetBrains Mono", "Fira Code", "SF Mono", Menlo, Monaco, Consolas, monospace',
              fontSize: 13,
              lineHeight: 1.6,
              minHeight: "100%",
              backgroundColor: "transparent",
            }}
            readOnly={readOnly}
          />
        </div>
      </div>

      {/* Editor Status Bar */}
      <div className="h-7 bg-zinc-900/90 border-t border-zinc-800/80 px-4 flex items-center justify-between text-[11px] font-mono text-zinc-400 select-none shrink-0">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1.5 text-zinc-300 font-semibold">
            <FileCode size={13} className="text-emerald-400" />
            {filename || "Untitled"}
          </span>
          <span className="text-zinc-600">|</span>
          <span className="px-1.5 py-0.5 rounded bg-zinc-800 text-sky-400 text-[10px] font-bold">
            {langDetails.name}
          </span>
          <span className="text-zinc-500">
            {lines.length} {lines.length === 1 ? "line" : "lines"}
          </span>
          <span className="text-zinc-500">{value.length} chars</span>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleCopy}
            className="flex items-center gap-1 hover:text-white transition cursor-pointer"
            title="Copy file contents"
          >
            {copied ? (
              <>
                <Check size={12} className="text-emerald-400" />
                <span className="text-emerald-400">Copied</span>
              </>
            ) : (
              <>
                <Copy size={12} />
                <span>Copy</span>
              </>
            )}
          </button>
          <span className="text-zinc-600">|</span>
          <span className="text-zinc-500">UTF-8</span>
          <span className="text-zinc-500">Spaces: 2</span>
        </div>
      </div>
    </div>
  );
};

export default CodeEditor;

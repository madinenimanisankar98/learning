"use client";

import { useState } from "react";
import { Copy, Download, Pencil, RotateCcw, Play, Check } from "lucide-react";

type Props = {
  code: string;
  fileName: string;
};

export default function CodeBlock({ code, fileName }: Props) {
  const [value, setValue] = useState(code);
  const [editing, setEditing] = useState(false);
  const [copied, setCopied] = useState(false);

  async function copy() {
    await navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  function download() {
    const blob = new Blob([value], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = fileName;
    link.click();
    URL.revokeObjectURL(url);
  }

  const buttonClass =
    "inline-flex items-center gap-2 rounded-full border border-slate-300 px-4 py-1.5 text-sm font-semibold transition hover:bg-slate-100 dark:border-white/20 dark:hover:bg-white/10";

  return (
    <div>
      <div className="mb-3 flex flex-wrap gap-2">
        <button onClick={copy} className={buttonClass}>
          {copied ? <Check size={14} /> : <Copy size={14} />} {copied ? "Copied" : "Copy"}
        </button>
        <button onClick={download} className={buttonClass}>
          <Download size={14} /> Download
        </button>
        <button onClick={() => setEditing((v) => !v)} className={buttonClass}>
          <Pencil size={14} /> {editing ? "Done" : "Edit"}
        </button>
        <button onClick={() => setValue(code)} className={buttonClass}>
          <RotateCcw size={14} /> Reset
        </button>
        <button
          disabled
          title="Code execution is added in Phase 3 with a secure sandbox"
          className={`${buttonClass} cursor-not-allowed opacity-50`}
        >
          <Play size={14} /> Run (Phase 3)
        </button>
      </div>

      {editing ? (
        <textarea
          value={value}
          onChange={(e) => setValue(e.target.value)}
          spellCheck={false}
          className="h-96 w-full rounded-2xl bg-slate-950 p-4 font-mono text-sm text-slate-100 outline-none focus:ring-2 focus:ring-accent"
        />
      ) : (
        <pre className="overflow-x-auto rounded-2xl bg-slate-950 p-4 text-sm text-slate-100">
          <code>{value}</code>
        </pre>
      )}
    </div>
  );
}

"use client";
import { useRef } from "react";

const TOOLS: [string, string, string][] = [["Bold", "**", "**"], ["Heading", "\n## ", ""], ["List item", "\n- ", ""], ["Quote", "\n> ", ""], ["Link", "[", "](https://)"]];

export default function MarkdownField({ name, label, value, help, error }: { name: string; label: string; value: string; help?: string; error?: string }) {
  const ref = useRef<HTMLTextAreaElement>(null);
  const wrap = (a: string, b: string) => {
    const t = ref.current; if (!t) return;
    const s = t.selectionStart, e = t.selectionEnd, sel = t.value.slice(s, e);
    t.setRangeText(a + sel + b, s, e, "end");
    t.focus();
  };
  return (
    <div className="lbl">
      <label htmlFor={`f-${name}`}>{label}</label>
      <span className="help">{help || "Leave an empty line between paragraphs. Use the buttons for bold text, headings, lists and links."}</span>
      <div className="mdbar" role="toolbar" aria-label="Formatting">
        {TOOLS.map(([l, a, b]) => <button key={l} type="button" onClick={() => wrap(a, b)}>{l}</button>)}
      </div>
      <textarea ref={ref} id={`f-${name}`} className="md" name={name} defaultValue={value} aria-invalid={error ? true : undefined} />
      {error ? <span className="err">{error}</span> : null}
    </div>
  );
}

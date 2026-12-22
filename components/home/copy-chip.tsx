"use client";

import { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";
import { copyText } from "@/lib/clipboard";

/** A pill of ready-made styled text. Tapping it copies the text. */
export function CopyChip({ text, label }: { text: string; label: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  async function handleClick() {
    if (!(await copyText(text))) return;
    setCopied(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 1600);
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={copied ? `${label} – copied` : label}
      className={`inline-flex min-h-11 items-center gap-1.5 rounded-full px-5 py-2 text-base shadow-sm transition-colors ${
        copied ? "bg-accent text-white" : "bg-white text-ink hover:bg-mist"
      }`}
    >
      {copied ? (
        <>
          <Check size={16} aria-hidden />
          <span aria-hidden>Copied</span>
        </>
      ) : (
        <span aria-hidden className="preview-text">
          {text}
        </span>
      )}
    </button>
  );
}

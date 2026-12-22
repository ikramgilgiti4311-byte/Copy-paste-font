"use client";

import { createContext, useContext, useEffect, useId, useRef, useState } from "react";
import { Lock, X } from "lucide-react";
import { CopyButton } from "@/components/copy-button";
import { FontGenerator } from "@/components/font-generator";
import { convertWith, getStyle } from "@/lib/styles";
import { siteConfig } from "@/lib/site-config";

/**
 * The homepage has one text box (in the hero) that drives both the hero preview cards and the
 * full generator further down. This context shares that text between them.
 */
const HomeTextContext = createContext<{ text: string; setText: (t: string) => void }>({
  text: "",
  setText: () => {},
});

export function HomeTextProvider({ children }: { children: React.ReactNode }) {
  const [text, setText] = useState("");
  return <HomeTextContext.Provider value={{ text, setText }}>{children}</HomeTextContext.Provider>;
}

/** "Your text" box in the hero. */
export function HeroInput({ placeholder }: { placeholder: string }) {
  const { text, setText } = useContext(HomeTextContext);
  const id = useId();
  const hintId = useId();
  const ref = useRef<HTMLTextAreaElement>(null);

  // Focus on desktop only, so mobile keyboards don't pop up on page load.
  useEffect(() => {
    if (window.matchMedia("(pointer: fine)").matches) ref.current?.focus({ preventScroll: true });
  }, []);

  return (
    <div className="mt-7">
      <label htmlFor={id} className="text-sm font-semibold text-ink">
        Your text
      </label>
      <div className="relative mt-2">
        <textarea
          id={id}
          ref={ref}
          value={text}
          onChange={(e) => setText(e.target.value)}
          maxLength={siteConfig.maxInputLength}
          rows={1}
          placeholder={placeholder}
          aria-describedby={hintId}
          spellCheck={false}
          autoComplete="off"
          autoCapitalize="off"
          className="block min-h-[3.75rem] w-full resize-none rounded-2xl border-2 border-ink bg-white px-5 py-4 pr-12 text-lg text-ink shadow-[0_4px_0_0_rgba(38,26,92,0.12)] placeholder:text-ink-soft/70 focus:border-accent focus:outline-none focus:ring-4 focus:ring-accent/20"
        />
        {text && (
          <button
            type="button"
            onClick={() => {
              setText("");
              ref.current?.focus();
            }}
            className="absolute right-3 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-ink-soft hover:bg-mist hover:text-ink"
            aria-label="Clear text"
          >
            <X size={18} aria-hidden />
          </button>
        )}
      </div>
      <p id={hintId} className="mt-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-xs text-ink-soft">
        <span className="inline-flex items-center gap-1.5">
          <Lock size={12} aria-hidden />
          Converted in your browser. Your text is never sent or saved.
        </span>
        <span>
          {text.length}/{siteConfig.maxInputLength}
        </span>
      </p>
    </div>
  );
}

/** Stack of live preview cards next to the hero text box. */
export function HeroPreview({ items, placeholder }: { items: { id: string; label: string }[]; placeholder: string }) {
  const { text } = useContext(HomeTextContext);
  const source = text.trim() ? text : placeholder;
  return (
    <ul className="grid gap-2.5" aria-label="Font style previews">
      {items.map((item, i) => {
        const output = convertWith(item.id, source);
        const name = getStyle(item.id)?.name ?? item.label;
        return (
          <li
            key={item.id}
            className={`flex items-center justify-between gap-3 rounded-2xl py-2.5 pl-4 pr-2.5 shadow-sm ${
              i % 2 === 1 ? "bg-blush-soft" : "bg-white"
            }`}
          >
            <div className="min-w-0">
              <p className="text-[11px] font-medium text-ink-soft">{item.label}</p>
              <p className="preview-text max-h-14 overflow-hidden text-lg leading-snug text-ink" aria-hidden="true">
                {output}
              </p>
              <span className="sr-only">
                {name} style of: {source}
              </span>
            </div>
            <CopyButton text={output} label={`Copy ${name} text`} variant="pill" />
          </li>
        );
      })}
    </ul>
  );
}

/** Full generator lower on the page, fed by the hero text box. */
export function AllStyles({ placeholder }: { placeholder: string }) {
  const { text } = useContext(HomeTextContext);
  return <FontGenerator text={text} placeholder={placeholder} />;
}

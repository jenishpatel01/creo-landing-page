"use client";

import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent, type RefObject } from "react";
import { usePrefersReducedMotion } from "@/hooks/use-reduced-motion";

/*
 * AI prompt box, ported from the supplied HTML: rounded dark box, "@" button, auto-growing textarea,
 * a select, a send button that lights up when there is text, a placeholder that types and erases
 * example ideas, and the border beam (CSS in globals.css, MIT, Jakub Antalik).
 */

export type BeamState = "active" | "fading" | "off";

type Option = { value: string; label: string };

export function AiPromptBox({
  value,
  onValueChange,
  onSubmit,
  option,
  options,
  onOptionChange,
  optionLabel = "Type",
  placeholderIdeas,
  animatePlaceholder = true,
  beam = "active",
  paused = false,
  pressed = false,
  onFocus,
  inputRef,
  inputLabel = "Your idea",
}: {
  value: string;
  onValueChange: (v: string) => void;
  onSubmit: () => void;
  option: string;
  options: Option[];
  onOptionChange: (v: string) => void;
  optionLabel?: string;
  placeholderIdeas: string[];
  animatePlaceholder?: boolean;
  beam?: BeamState;
  paused?: boolean;
  pressed?: boolean;
  onFocus?: () => void;
  inputRef?: RefObject<HTMLTextAreaElement | null>;
  inputLabel?: string;
}) {
  const ownRef = useRef<HTMLTextAreaElement>(null);
  const ref = inputRef ?? ownRef;
  const [typed, setTyped] = useState(placeholderIdeas[0] ?? "");
  const reduce = usePrefersReducedMotion();
  const still = reduce || !animatePlaceholder || !!value;
  const placeholder = still ? (placeholderIdeas[0] ?? "") : typed;

  // Typing placeholder: type, hold, erase, next idea.
  useEffect(() => {
    if (still) return;
    const TYPE = 55;
    const ERASE = 28;
    const HOLD = 1500;
    let i = 0;
    let n = 0;
    let erasing = false;
    let id = 0;
    const tick = () => {
      const t = placeholderIdeas[i];
      n += erasing ? -1 : 1;
      setTyped(t.slice(0, n) || " ");
      let wait = erasing ? ERASE : TYPE;
      if (!erasing && n === t.length) {
        erasing = true;
        wait = HOLD;
      } else if (erasing && n === 0) {
        erasing = false;
        i = (i + 1) % placeholderIdeas.length;
        wait = 350;
      }
      id = window.setTimeout(tick, wait);
    };
    id = window.setTimeout(tick, 200);
    return () => window.clearTimeout(id);
  }, [still, placeholderIdeas]);

  // Auto-grow the textarea with its content.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${el.scrollHeight}px`;
  }, [value, ref]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (value.trim()) onSubmit();
  };
  const onKey = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      e.currentTarget.form?.requestSubmit();
    }
  };
  const insertAt = () => {
    const el = ref.current;
    if (!el) return;
    const s = el.selectionStart ?? value.length;
    const e = el.selectionEnd ?? value.length;
    onValueChange(`${value.slice(0, s)}@${value.slice(e)}`);
    el.focus();
  };
  const ready = value.trim() !== "";
  const btn =
    "inline-flex h-[30px] items-center justify-center gap-2 rounded-full border border-[#ffffff0a] bg-[#ffffff0a] text-sm text-[#d4d4d4] transition-colors hover:bg-[#ffffff17] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8b5cf6]";

  return (
    <div
      data-beam="ai"
      data-active={beam === "active" ? "" : undefined}
      data-fading={beam === "fading" ? "" : undefined}
      data-paused={paused ? "" : undefined}
      style={{ ["--beam-strength" as string]: 1 }}
    >
      <form onSubmit={submit} className="flex flex-col gap-3 rounded-[20px] bg-[#1a1520] p-2.5 shadow-[inset_0_0_0_1px_#ffffff0d] transition-shadow focus-within:shadow-[inset_0_0_0_1px_#a855f799]">
        <button type="button" onClick={insertAt} aria-label="Mention" className={`${btn} size-8 self-start text-[#8a8a8a]`}>
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="4" />
            <path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8" />
          </svg>
        </button>
        <textarea
          ref={ref}
          rows={2}
          value={value}
          onChange={(e) => onValueChange(e.target.value.slice(0, 120))}
          onKeyDown={onKey}
          onFocus={onFocus}
          aria-label={inputLabel}
          placeholder={placeholder}
          className="max-h-[180px] min-h-12 w-full resize-none border-0 bg-transparent px-1 py-1.5 text-[15px] leading-normal text-[#ededed] outline-0 placeholder:text-[#6b6475] focus-visible:outline-none"
        />
        <div className="flex items-center gap-2">
          <label className="relative">
            <span className="sr-only">{optionLabel}</span>
            <select
              value={option}
              onChange={(e) => onOptionChange(e.target.value)}
              className="h-[30px] cursor-pointer appearance-none rounded-full border border-[#ffffff0a] bg-[#ffffff0a] pl-3 pr-8 text-sm text-[#d4d4d4] outline-0 transition-colors hover:bg-[#ffffff17] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8b5cf6]"
            >
              {options.map((o) => (
                <option key={o.value} value={o.value} className="bg-[#1a1520]">
                  {o.label}
                </option>
              ))}
            </select>
            <svg className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8a8a8a]" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m6 9 6 6 6-6" />
            </svg>
          </label>
          <button
            type="submit"
            aria-label="Generate ideas"
            className={`${btn} ml-auto size-8 transition-[background-color,color,scale] ${ready ? "!bg-[#ededed] !text-[#111]" : ""} ${pressed ? "scale-90" : ""}`}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 19V5M5 12l7-7 7 7" />
            </svg>
          </button>
        </div>
      </form>
      <div data-beam-bloom />
    </div>
  );
}

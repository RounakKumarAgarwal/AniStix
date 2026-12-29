"use client";

import { useEffect, useRef, useState } from "react";

interface CopyButtonProps {
  text: string;
  label: string;
  copiedLabel?: string;
  variant?: "primary" | "secondary";
  className?: string;
}

export function CopyButton({
  text,
  label,
  copiedLabel = "Copied",
  variant = "secondary",
  className = "",
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback ignored if clipboard is restricted
    }
  }

  const baseStyles =
    variant === "primary"
      ? "bg-as-accent text-as-accent-text border-transparent hover:brightness-110"
      : "bg-as-surface text-as-text-strong border-as-line";

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`inline-grid h-8.5 place-items-center rounded-md border px-3 text-xs font-medium cursor-pointer ${baseStyles} ${className}`}
    >
      <span
        aria-hidden={copied}
        className={`col-start-1 row-start-1 inline-flex items-center gap-1.5 whitespace-nowrap ${
          copied ? "invisible" : "visible"
        }`}
      >
        <span className="font-mono text-xs">⧉</span>
        <span>{label}</span>
      </span>
      <span
        aria-hidden={!copied}
        className={`col-start-1 row-start-1 inline-flex items-center gap-1.5 whitespace-nowrap ${
          copied ? "visible" : "invisible"
        }`}
      >
        <span className="font-mono text-xs">✓</span>
        <span>{copiedLabel}</span>
      </span>
    </button>
  );
}


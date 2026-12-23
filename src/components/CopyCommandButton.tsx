"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

interface CopyCommandButtonProps {
  value: string;
  label?: string;
  className?: string;
}

export function CopyCommandButton({
  value,
  label = "Copy command",
  className = "",
}: CopyCommandButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? "Copied to clipboard" : label}
      className={`inline-flex items-center gap-1.5 rounded-md border border-rule bg-surface px-2.5 py-1 text-xs font-medium text-ink-secondary transition-colors hover:border-rule-strong hover:text-ink ${className}`}
    >
      {copied ? (
        <Check className="h-3.5 w-3.5 text-verified" strokeWidth={1.75} aria-hidden="true" />
      ) : (
        <Copy className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
      )}
      <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
    </button>
  );
}

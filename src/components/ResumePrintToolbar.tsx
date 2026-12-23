"use client";

import Link from "next/link";
import { ArrowLeft, Download, Printer } from "lucide-react";
import { PROFILE } from "@/data/profile";

export function ResumePrintToolbar() {
  return (
    <div className="no-print sticky top-0 z-30 border-b border-rule bg-ground/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[8.5in] flex-wrap items-center justify-between gap-3 px-4 py-3">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-secondary transition-colors hover:text-ink"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          <span>Back to abiorh.com</span>
        </Link>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-rule bg-surface px-3.5 py-1.5 text-sm font-medium text-ink transition-colors hover:border-rule-strong hover:bg-surface-subtle"
          >
            <Printer className="h-4 w-4 text-ink-secondary" strokeWidth={1.75} aria-hidden="true" />
            <span>Print</span>
          </button>
          <a
            href={PROFILE.resumePdfPath}
            download="Abiola-Adeshina-Resume.pdf"
            className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-3.5 py-1.5 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
          >
            <Download className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            <span>Download PDF</span>
          </a>
        </div>
      </div>
    </div>
  );
}

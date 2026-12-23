"use client";

import { useState } from "react";
import Link from "next/link";
import { FileText, Mail, Menu, X } from "lucide-react";
import { PROFILE } from "@/data/profile";

const NAV_ITEMS = [
  { label: "Systems", href: "/#systems" },
  { label: "Experience", href: "/#experience" },
  { label: "Evaluation", href: "/#evaluation" },
  { label: "Writing", href: "/#writing" },
  { label: "About", href: "/#about" },
];

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-ground/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link
          href="/"
          className="flex items-center gap-3 text-ink transition-colors hover:text-accent"
        >
          <span
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-ink font-mono text-xs font-medium tracking-tight text-ground"
          >
            AA
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-sm font-semibold tracking-tight text-ink">
              {PROFILE.name}
            </span>
            <span className="text-xs text-ink-muted">
              Agent Infrastructure &amp; Evals
            </span>
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-ink-secondary transition-colors hover:text-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <Link
            href="/resume"
            className="inline-flex items-center gap-1.5 rounded-lg border border-rule bg-surface px-3 py-1.5 text-sm font-medium text-ink transition-colors hover:border-rule-strong hover:bg-surface-subtle"
          >
            <FileText className="h-3.5 w-3.5 text-ink-secondary" strokeWidth={1.75} aria-hidden="true" />
            <span>Resume</span>
          </Link>
          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-3.5 py-1.5 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
          >
            <Mail className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
            <span>Contact</span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-rule bg-surface text-ink transition-colors hover:bg-surface-subtle md:hidden"
        >
          {mobileOpen ? (
            <X className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          ) : (
            <Menu className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          )}
        </button>
      </div>

      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-rule bg-surface px-5 py-4 md:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-md px-3 py-2 text-sm font-medium text-ink-secondary transition-colors hover:bg-surface-subtle hover:text-ink"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-3 flex flex-col gap-2 border-t border-rule pt-3">
              <Link
                href="/resume"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-rule bg-ground px-3.5 py-2 text-sm font-medium text-ink transition-colors hover:border-rule-strong"
              >
                <FileText className="h-4 w-4 text-ink-secondary" strokeWidth={1.75} aria-hidden="true" />
                <span>View 1-Page Resume</span>
              </Link>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-3.5 py-2 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
              >
                <Mail className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                <span>Email Abiola</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

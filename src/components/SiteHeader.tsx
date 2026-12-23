"use client";

import { useState } from "react";
import Link from "next/link";
import { Command, FileText, Menu, Moon, Sun, X } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { useTheme } from "./ThemeProvider";

const NAV_ITEMS = [
  { label: "Systems", href: "/#systems" },
  { label: "Experience", href: "/#experience" },
  { label: "Evaluation", href: "/#evaluation" },
  { label: "Writing", href: "/#writing" },
  { label: "About", href: "/#about" },
];

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  function openPalette() {
    window.dispatchEvent(new Event("abiorh-open-palette"));
  }

  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-ground/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link
          href="/"
          className="group flex items-center gap-3 text-ink transition-colors hover:text-accent-ink"
        >
          <span
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-rule-strong bg-surface-elevated font-mono text-xs font-semibold tracking-tight text-ink transition-colors group-hover:border-accent"
          >
            AA
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-display text-sm font-semibold tracking-tight text-ink">
              {PROFILE.name}
            </span>
            <span className="font-mono text-[11px] text-ink-muted">
              abiorh.com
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

        <div className="hidden items-center gap-2 md:flex">
          <button
            type="button"
            onClick={openPalette}
            aria-label="Open command palette"
            className="inline-flex items-center gap-1.5 rounded-lg border border-rule bg-surface px-2.5 py-1.5 font-mono text-xs text-ink-secondary transition-colors hover:border-rule-strong hover:text-ink"
          >
            <Command className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
            <span>K</span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-rule bg-surface text-ink-secondary transition-colors hover:border-rule-strong hover:text-ink"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>

          <Link
            href="/resume"
            className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-3.5 py-1.5 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
          >
            <FileText className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
            <span>Resume</span>
          </Link>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-rule bg-surface text-ink-secondary transition-colors hover:text-ink"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-rule bg-surface text-ink transition-colors hover:bg-surface-subtle"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>
        </div>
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
                className="rounded-lg px-3 py-2 text-sm font-medium text-ink-secondary transition-colors hover:bg-surface-subtle hover:text-ink"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-3 flex flex-col gap-2 border-t border-rule pt-3">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  openPalette();
                }}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-rule bg-ground px-3.5 py-2 font-mono text-xs font-medium text-ink"
              >
                <Command className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                <span>Command Palette (⌘K)</span>
              </button>
              <Link
                href="/resume"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-3.5 py-2 text-sm font-medium text-white"
              >
                <FileText className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                <span>1-Page Resume</span>
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

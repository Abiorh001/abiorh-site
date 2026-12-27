"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Download,
  FileText,
  Layers,
  Mail,
  Moon,
  Search,
  Sun,
  Terminal,
  Zap,
} from "lucide-react";
import { PROFILE, SYSTEMS } from "@/data/profile";
import { useTheme } from "./ThemeProvider";

interface PaletteItem {
  id: string;
  group: string;
  label: string;
  hint?: string;
  keywords: string;
  icon: React.ReactNode;
  run: () => void;
}

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [feedback, setFeedback] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();

  const closePalette = useCallback(() => {
    setOpen(false);
    setQuery("");
    setActiveIndex(0);
  }, []);

  const openPalette = useCallback(() => {
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    setOpen(true);
  }, []);

  const flashFeedback = useCallback((message: string) => {
    setFeedback(message);
  }, []);

  useEffect(() => {
    if (!feedback) return;
    const timer = window.setTimeout(() => setFeedback(null), 1800);
    return () => window.clearTimeout(timer);
  }, [feedback]);

  useEffect(() => {
    if (open) {
      const timer = window.setTimeout(() => inputRef.current?.focus(), 20);
      return () => window.clearTimeout(timer);
    }
    if (previousFocusRef.current) {
      previousFocusRef.current.focus();
      previousFocusRef.current = null;
    }
  }, [open]);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (open) {
          closePalette();
        } else {
          openPalette();
        }
      } else if (event.key === "Escape" && open) {
        event.preventDefault();
        closePalette();
      } else if (event.key === "Tab" && open && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'input, button, [href], [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    }

    function onExternalOpen() {
      openPalette();
    }

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("abiorh-open-palette", onExternalOpen);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("abiorh-open-palette", onExternalOpen);
    };
  }, [closePalette, open, openPalette]);

  const items = useMemo<PaletteItem[]>(() => {
    const systemItems: PaletteItem[] = SYSTEMS.map((sys) => ({
      id: `sys-${sys.id}`,
      group: "Open-Source Systems",
      label: sys.name,
      hint: sys.status,
      keywords: `${sys.name} ${sys.category} ${sys.status}`,
      icon: <Layers className="h-4 w-4 text-accent-ink" strokeWidth={1.75} aria-hidden="true" />,
      run: () => {
        const url = new URL(window.location.href);
        url.pathname = "/";
        url.searchParams.set("system", sys.id);
        url.hash = "systems";
        window.history.replaceState({}, "", url.toString());
        window.dispatchEvent(new Event("abiorh-system-change"));
        document.getElementById("systems")?.scrollIntoView({ behavior: "smooth" });
        closePalette();
      },
    }));

    return [
      {
        id: "action-theme",
        group: "Interactive",
        label: theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode",
        hint: "Theme",
        keywords: "theme dark light mode appearance toggle",
        icon:
          theme === "dark" ? (
            <Sun className="h-4 w-4 text-warn" strokeWidth={1.75} aria-hidden="true" />
          ) : (
            <Moon className="h-4 w-4 text-accent-ink" strokeWidth={1.75} aria-hidden="true" />
          ),
        run: () => {
          toggleTheme();
          closePalette();
        },
      },
      {
        id: "action-kill9",
        group: "Interactive",
        label: "Trigger kill -9 in WAL Simulator",
        hint: "Simulation",
        keywords: "sigkill kill -9 crash wal simulator demo",
        icon: <Zap className="h-4 w-4 text-danger-ink" strokeWidth={1.75} aria-hidden="true" />,
        run: () => {
          document
            .getElementById("wal-simulator")
            ?.scrollIntoView({ behavior: "smooth", block: "center" });
          window.dispatchEvent(new Event("abiorh-trigger-sigkill"));
          closePalette();
        },
      },
      ...systemItems,
      {
        id: "nav-experience",
        group: "Navigation",
        label: "Experience (Flow Research, Snorkel AI & Prior)",
        hint: "Section",
        keywords: "experience snorkel flow research santry contraview gridflow reviews terminal-bench",
        icon: <ArrowUpRight className="h-4 w-4 text-ink-muted" strokeWidth={1.75} aria-hidden="true" />,
        run: () => {
          document.getElementById("experience")?.scrollIntoView({ behavior: "smooth" });
          closePalette();
        },
      },
      {
        id: "nav-evaluation",
        group: "Navigation",
        label: "Evaluation Principles & Failure-Mode Ledger",
        hint: "Section",
        keywords: "evaluation principles grader verifier benchmark rlvr",
        icon: <ArrowUpRight className="h-4 w-4 text-ink-muted" strokeWidth={1.75} aria-hidden="true" />,
        run: () => {
          document.getElementById("evaluation")?.scrollIntoView({ behavior: "smooth" });
          closePalette();
        },
      },
      {
        id: "nav-writing",
        group: "Navigation",
        label: "Talks (SysConf 2026), Writing & Research",
        hint: "Section",
        keywords: "sysconf talk youtube writing blog substack medium paper zenodo gemini omniclaw",
        icon: <ArrowUpRight className="h-4 w-4 text-ink-muted" strokeWidth={1.75} aria-hidden="true" />,
        run: () => {
          document.getElementById("writing")?.scrollIntoView({ behavior: "smooth" });
          closePalette();
        },
      },
      {
        id: "nav-about",
        group: "Navigation",
        label: "About & Technical Skills",
        hint: "Section",
        keywords: "about bio portrait skills languages stack contact",
        icon: <ArrowUpRight className="h-4 w-4 text-ink-muted" strokeWidth={1.75} aria-hidden="true" />,
        run: () => {
          document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
          closePalette();
        },
      },
      {
        id: "nav-resume",
        group: "Resume & Contact",
        label: "Read 1-Page Systems Resume",
        hint: "/resume",
        keywords: "resume cv web page read",
        icon: <FileText className="h-4 w-4 text-accent-ink" strokeWidth={1.75} aria-hidden="true" />,
        run: () => {
          router.push("/resume");
          closePalette();
        },
      },
      {
        id: "action-download-pdf",
        group: "Resume & Contact",
        label: "Download ATS 1-Page Resume PDF",
        hint: "PDF",
        keywords: "download pdf resume cv hire ats",
        icon: <Download className="h-4 w-4 text-verified" strokeWidth={1.75} aria-hidden="true" />,
        run: () => {
          const link = document.createElement("a");
          link.href = PROFILE.resumePdfPath;
          link.download = "Abiola-Adeshina-Resume.pdf";
          link.click();
          closePalette();
        },
      },
      {
        id: "action-copy-email",
        group: "Resume & Contact",
        label: `Copy Email (${PROFILE.email})`,
        hint: "Clipboard",
        keywords: "email contact copy mail",
        icon: <Mail className="h-4 w-4 text-ink-muted" strokeWidth={1.75} aria-hidden="true" />,
        run: async () => {
          try {
            await navigator.clipboard.writeText(PROFILE.email);
            flashFeedback("Copied email address");
          } catch {
            flashFeedback("Unable to access clipboard");
          }
          closePalette();
        },
      },
      {
        id: "action-copy-pip",
        group: "Resume & Contact",
        label: 'Copy pip install "omnicoreagent[harbor]==0.8.0"',
        hint: "CLI",
        keywords: "pip install omnicoreagent harbor atif",
        icon: <Terminal className="h-4 w-4 text-verified" strokeWidth={1.75} aria-hidden="true" />,
        run: async () => {
          try {
            await navigator.clipboard.writeText('pip install "omnicoreagent[harbor]==0.8.0"');
            flashFeedback("Copied install command");
          } catch {
            flashFeedback("Unable to access clipboard");
          }
          closePalette();
        },
      },
      {
        id: "link-github",
        group: "External Links",
        label: "Open GitHub (@Abiorh001)",
        hint: "External",
        keywords: "github repos code open source",
        icon: <ArrowUpRight className="h-4 w-4 text-ink-muted" strokeWidth={1.75} aria-hidden="true" />,
        run: () => {
          window.open(PROFILE.social.github, "_blank", "noopener,noreferrer");
          closePalette();
        },
      },
      {
        id: "link-linkedin",
        group: "External Links",
        label: "Open LinkedIn Profile",
        hint: "External",
        keywords: "linkedin profile",
        icon: <ArrowUpRight className="h-4 w-4 text-ink-muted" strokeWidth={1.75} aria-hidden="true" />,
        run: () => {
          window.open(PROFILE.social.linkedin, "_blank", "noopener,noreferrer");
          closePalette();
        },
      },
    ];
  }, [closePalette, flashFeedback, router, theme, toggleTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  const safeIndex = filtered.length > 0 ? Math.min(activeIndex, filtered.length - 1) : 0;
  const activeOptionId = filtered[safeIndex] ? `palette-opt-${filtered[safeIndex].id}` : undefined;

  useEffect(() => {
    if (!open || !activeOptionId) return;
    document.getElementById(activeOptionId)?.scrollIntoView({ block: "nearest" });
  }, [activeOptionId, open]);

  const grouped = useMemo(() => {
    const map = new Map<string, { item: PaletteItem; flatIndex: number }[]>();
    filtered.forEach((item, flatIndex) => {
      const existing = map.get(item.group) ?? [];
      existing.push({ item, flatIndex });
      map.set(item.group, existing);
    });
    return Array.from(map.entries());
  }, [filtered]);

  function handleInputKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((prev) =>
        filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
      );
    } else if (event.key === "Enter" && filtered[safeIndex]) {
      event.preventDefault();
      filtered[safeIndex].run();
    }
  }

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.14 }}
            onClick={closePalette}
            className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 px-4 pt-[12vh] backdrop-blur-xs"
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
          >
            <motion.div
              ref={dialogRef}
              initial={{ opacity: 0, scale: 0.97, y: -8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: -6 }}
              transition={{ duration: 0.16, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl overflow-hidden rounded-2xl border border-rule-strong bg-surface"
            >
              <div className="flex items-center gap-3 border-b border-rule px-4 py-3.5 transition-shadow focus-within:ring-2 focus-within:ring-inset focus-within:ring-accent-ink/70">
                <Search className="h-4 w-4 shrink-0 text-ink-muted" strokeWidth={1.75} aria-hidden="true" />
                <input
                  ref={inputRef}
                  name="command-search"
                  type="text"
                  role="combobox"
                  aria-expanded={open}
                  aria-controls="command-palette-listbox"
                  aria-activedescendant={activeOptionId}
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setActiveIndex(0);
                  }}
                  onKeyDown={handleInputKeyDown}
                  placeholder="Jump to system, trigger kill -9, toggle theme…"
                  aria-label="Search commands"
                  spellCheck={false}
                  autoComplete="off"
                  className="w-full bg-transparent text-sm text-ink placeholder:text-ink-muted focus:outline-none"
                />
                <kbd className="rounded border border-rule bg-surface-subtle px-1.5 py-0.5 font-mono text-[10px] text-ink-muted">
                  ESC
                </kbd>
              </div>

              <div
                id="command-palette-listbox"
                role="listbox"
                aria-label="Commands"
                className="max-h-[360px] overflow-y-auto overscroll-contain p-2"
              >
                {grouped.length === 0 ? (
                  <p className="px-3 py-8 text-center text-sm text-ink-muted">
                    No matching commands for “{query}”.
                  </p>
                ) : (
                  grouped.map(([groupName, entries]) => (
                    <div key={groupName} className="mb-2 last:mb-0">
                      <p className="px-3 py-1.5 font-mono text-[10.5px] font-semibold tracking-wider text-ink-muted uppercase">
                        {groupName}
                      </p>
                      {entries.map(({ item, flatIndex }) => {
                        const selected = flatIndex === safeIndex;
                        return (
                          <button
                            key={item.id}
                            id={`palette-opt-${item.id}`}
                            type="button"
                            role="option"
                            aria-selected={selected}
                            onMouseEnter={() => setActiveIndex(flatIndex)}
                            onClick={item.run}
                            className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2 text-left transition-colors ${
                              selected
                                ? "bg-accent-soft text-ink"
                                : "text-ink-secondary hover:bg-surface-subtle hover:text-ink"
                            }`}
                          >
                            <span className="flex min-w-0 items-center gap-3">
                              {item.icon}
                              <span className="truncate text-sm font-medium">{item.label}</span>
                            </span>
                            {item.hint && (
                              <span className="shrink-0 font-mono text-[11px] text-ink-muted">
                                {item.hint}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  ))
                )}
              </div>

              <div className="flex items-center justify-between border-t border-rule bg-surface-subtle/60 px-4 py-2 font-mono text-[11px] text-ink-muted">
                <span>↑↓ navigate · ↵ select</span>
                <span>⌘&nbsp;K / Ctrl+K</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Subtle toast feedback */}
      <AnimatePresence>
        {feedback && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            role="status"
            aria-live="polite"
            className="fixed right-5 bottom-5 z-50 rounded-xl border border-rule-strong bg-surface-elevated px-4 py-2.5 font-mono text-xs font-medium text-ink"
          >
            {feedback}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Copy,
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
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();

  const closePalette = useCallback(() => {
    setOpen(false);
    setQuery("");
    setActiveIndex(0);
  }, []);

  const flashFeedback = useCallback((message: string) => {
    setFeedback(message);
    window.setTimeout(() => setFeedback(null), 1800);
  }, []);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((prev) => !prev);
      } else if (event.key === "Escape") {
        setOpen(false);
      }
    }
    function onExternalOpen() {
      setOpen(true);
    }

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("abiorh-open-palette", onExternalOpen);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("abiorh-open-palette", onExternalOpen);
    };
  }, []);

  useEffect(() => {
    if (open) {
      window.setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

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
        hint: "Live Demo",
        keywords: "sigkill kill -9 crash wal simulator demo",
        icon: <Zap className="h-4 w-4 text-danger" strokeWidth={1.75} aria-hidden="true" />,
        run: () => {
          document.getElementById("wal-simulator")?.scrollIntoView({ behavior: "smooth", block: "center" });
          window.dispatchEvent(new Event("abiorh-trigger-sigkill"));
          closePalette();
        },
      },
      ...systemItems,
      {
        id: "nav-experience",
        group: "Navigation",
        label: "Experience (Flow Research, Snorkel AI, Santry, Contraview, GridFlow)",
        hint: "Section",
        keywords: "experience snorkel flow research santry contraview gridflow reviews terminal-bench",
        icon: <ArrowUpRight className="h-4 w-4 text-ink-muted" strokeWidth={1.75} aria-hidden="true" />,
        run: () => {
          document.getElementById("experience")?.scrollIntoView({ behavior: "smooth" });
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
        label: "Download Resume PDF",
        hint: "PDF",
        keywords: "download pdf resume cv hire",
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
          await navigator.clipboard?.writeText(PROFILE.email);
          flashFeedback("Copied email address");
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
          await navigator.clipboard?.writeText('pip install "omnicoreagent[harbor]==0.8.0"');
          flashFeedback("Copied install command");
          closePalette();
        },
      },
      {
        id: "link-github",
        group: "External Links",
        label: "Open GitHub (@Abiorh001)",
        hint: "External",
        keywords: "github repos code open source",
        icon: <Copy className="h-4 w-4 text-ink-muted" strokeWidth={1.75} aria-hidden="true" />,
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
              initial={{ opacity: 0, scale: 0.97, y: -8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: -6 }}
              transition={{ duration: 0.16, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl overflow-hidden rounded-2xl border border-rule-strong bg-surface shadow-[0_28px_80px_-20px_rgba(0,0,0,0.65)]"
            >
              <div className="flex items-center gap-3 border-b border-rule px-4 py-3.5">
                <Search className="h-4 w-4 shrink-0 text-ink-muted" strokeWidth={1.75} aria-hidden="true" />
                <input
                  ref={inputRef}
                  type="text"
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

              <div className="max-h-[360px] overflow-y-auto overscroll-contain p-2">
                {filtered.length === 0 ? (
                  <p className="px-3 py-8 text-center text-sm text-ink-muted">
                    No matching commands for “{query}”.
                  </p>
                ) : (
                  filtered.map((item, idx) => {
                    const selected = idx === safeIndex;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onMouseEnter={() => setActiveIndex(idx)}
                        onClick={item.run}
                        className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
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
                  })
                )}
              </div>

              <div className="flex items-center justify-between border-t border-rule bg-surface-subtle/60 px-4 py-2 font-mono text-[11px] text-ink-muted">
                <span>↑↓ navigate · ↵ select</span>
                <span>⌘K / Ctrl+K</span>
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
            className="fixed right-5 bottom-5 z-50 rounded-xl border border-rule-strong bg-surface px-4 py-2.5 font-mono text-xs font-medium text-ink shadow-lg"
          >
            {feedback}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

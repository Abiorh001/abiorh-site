"use client";

import { useCallback, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Terminal } from "lucide-react";
import { SYSTEMS, type SystemSpec } from "@/data/profile";
import { CopyCommandButton } from "./CopyCommandButton";

const SYSTEM_CHANGE_EVENT = "abiorh-system-change";

function subscribeToSystemQuery(callback: () => void) {
  window.addEventListener("popstate", callback);
  window.addEventListener(SYSTEM_CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("popstate", callback);
    window.removeEventListener(SYSTEM_CHANGE_EVENT, callback);
  };
}

function getClientSystemId(): string {
  const requested = new URLSearchParams(window.location.search).get("system");
  if (requested && SYSTEMS.some((s) => s.id === requested)) {
    return requested;
  }
  return SYSTEMS[0].id;
}

function getServerSystemId(): string {
  return SYSTEMS[0].id;
}

export function SystemsInspector() {
  const activeId = useSyncExternalStore(
    subscribeToSystemQuery,
    getClientSystemId,
    getServerSystemId
  );

  const selectSystem = useCallback((id: string) => {
    const url = new URL(window.location.href);
    url.searchParams.set("system", id);
    window.history.replaceState({}, "", url.toString());
    window.dispatchEvent(new Event(SYSTEM_CHANGE_EVENT));
  }, []);

  function handleKeyDown(event: React.KeyboardEvent<HTMLButtonElement>, index: number) {
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      event.preventDefault();
      const next = SYSTEMS[(index + 1) % SYSTEMS.length];
      selectSystem(next.id);
      document.getElementById(`system-tab-${next.id}`)?.focus();
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      event.preventDefault();
      const prev = SYSTEMS[(index - 1 + SYSTEMS.length) % SYSTEMS.length];
      selectSystem(prev.id);
      document.getElementById(`system-tab-${prev.id}`)?.focus();
    }
  }

  const active: SystemSpec =
    SYSTEMS.find((item) => item.id === activeId) ?? SYSTEMS[0];

  return (
    <div className="overflow-hidden rounded-2xl border border-rule-strong bg-surface">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left Rail: System Selector */}
        <div
          role="tablist"
          aria-label="Open-source systems"
          className="flex flex-row overflow-x-auto border-b border-rule bg-surface-subtle/60 p-2 lg:col-span-4 lg:flex-col lg:gap-1 lg:overflow-visible lg:border-r lg:border-b-0 lg:p-3"
        >
          {SYSTEMS.map((sys, index) => {
            const isSelected = sys.id === active.id;
            return (
              <button
                key={sys.id}
                id={`system-tab-${sys.id}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`system-panel-${sys.id}`}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => selectSystem(sys.id)}
                onKeyDown={(e) => handleKeyDown(e, index)}
                className={`relative flex min-w-[215px] shrink-0 flex-col items-start gap-1.5 rounded-xl px-4 py-3.5 text-left transition-colors lg:min-w-0 ${
                  isSelected
                    ? "text-ink"
                    : "text-ink-secondary hover:bg-surface/50 hover:text-ink"
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="active-system-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-xl border border-rule-strong bg-surface-elevated shadow-xs"
                  />
                )}
                <div className="relative z-10 flex w-full items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className={`h-2 w-2 rounded-full transition-colors ${
                        isSelected ? "bg-accent" : "bg-ink-muted/40"
                      }`}
                    />
                    <span
                      className={`font-display text-base font-semibold tracking-tight ${
                        isSelected ? "text-ink" : "text-ink-secondary"
                      }`}
                      translate="no"
                    >
                      {sys.name}
                    </span>
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 font-mono text-[10.5px] font-medium ${
                      sys.id === "omnicoreagent"
                        ? "bg-verified-soft text-verified"
                        : "bg-ground text-ink-muted"
                    }`}
                  >
                    {sys.status}
                  </span>
                </div>
                <span className="relative z-10 pl-4 text-xs text-ink-muted">
                  {sys.category}
                </span>
              </button>
            );
          })}
        </div>

        {/* Right Dossier: Active Specification */}
        <div
          id={`system-panel-${active.id}`}
          role="tabpanel"
          aria-labelledby={`system-tab-${active.id}`}
          className="p-6 sm:p-8 lg:col-span-8"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16, ease: "easeOut" }}
            >
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-rule pb-5">
                <div>
                  <h3 className="text-2xl font-bold text-ink" translate="no">
                    {active.name}
                  </h3>
                  <p className="mt-1 text-sm text-ink-muted">{active.category}</p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {active.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg border border-rule bg-surface-elevated px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:border-accent hover:text-accent-ink"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>

              <p className="mt-5 max-w-[66ch] text-[15px] leading-relaxed text-ink-secondary">
                {active.summary}
              </p>

              {/* Metrics Strip */}
              <dl
                className={`mt-6 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-rule bg-rule sm:grid-cols-2 ${
                  active.metrics.length === 4 ? "xl:grid-cols-4" : "xl:grid-cols-3"
                }`}
              >
                {active.metrics.map((metric) => (
                  <div key={metric.label} className="bg-surface-subtle/80 px-4 py-3.5">
                    <dt className="text-xs font-medium text-ink-muted">{metric.label}</dt>
                    <dd
                      className={`mt-1 font-mono text-lg font-semibold tabular-nums ${
                        metric.verified ? "text-verified" : "text-ink"
                      }`}
                    >
                      {metric.value}
                    </dd>
                    <p className="mt-1 text-xs leading-snug text-ink-secondary">
                      {metric.detail}
                    </p>
                  </div>
                ))}
              </dl>

              {/* Architectural Invariants */}
              <div className="mt-6">
                <h4 className="font-mono text-xs font-semibold text-ink-muted uppercase tracking-wider">
                  Core Invariants
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {active.invariants.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-secondary"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-accent-ink"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Install command if present */}
              {active.installCommand && (
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-rule bg-code-bg px-4 py-2.5">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <Terminal
                      className="h-4 w-4 shrink-0 text-accent-ink"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <code
                      translate="no"
                      className="truncate font-mono text-xs text-ink sm:text-[13px]"
                    >
                      {active.installCommand}
                    </code>
                  </div>
                  <CopyCommandButton
                    value={active.installCommand}
                    label={`Copy install command for ${active.name}`}
                  />
                </div>
              )}

              {/* Artifact / Evidence Preview */}
              <div className="mt-6 overflow-hidden rounded-xl border border-rule bg-code-bg">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rule bg-surface-subtle/60 px-4 py-2.5">
                  <span className="font-mono text-xs font-medium text-ink" translate="no">
                    {active.artifactTitle}
                  </span>
                  <span className="text-xs text-ink-muted">{active.artifactCaption}</span>
                </div>

                {active.lifecycleStages ? (
                  <ol className="grid grid-cols-1 gap-px bg-rule sm:grid-cols-2 lg:grid-cols-4">
                    {active.lifecycleStages.map((stage) => (
                      <li key={stage.step} className="bg-surface p-4">
                        <div className="flex items-center gap-2">
                          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-accent-soft font-mono text-[11px] font-semibold text-accent-ink tabular-nums">
                            {stage.step}
                          </span>
                          <span className="text-sm font-semibold text-ink">{stage.name}</span>
                        </div>
                        <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
                          {stage.detail}
                        </p>
                      </li>
                    ))}
                  </ol>
                ) : (
                  <pre
                    translate="no"
                    className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-ink"
                  >
                    <code>{active.artifactCode}</code>
                  </pre>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

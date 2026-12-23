"use client";

import { useCallback, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, ShieldCheck, Terminal } from "lucide-react";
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
      {/* Top Segmented Switcher */}
      <div
        role="tablist"
        aria-label="Open-source systems"
        className="grid grid-cols-1 gap-2 border-b border-rule bg-surface-subtle/60 p-2.5 sm:grid-cols-2 sm:p-3"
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
              className={`relative flex flex-col items-start gap-1 rounded-xl px-4 py-3 text-left transition-colors ${
                isSelected
                  ? "text-ink"
                  : "text-ink-secondary hover:bg-surface/60 hover:text-ink"
              }`}
            >
              {isSelected && (
                <motion.span
                  layoutId="active-system-pill"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  className="absolute inset-0 rounded-xl border border-rule-strong bg-surface-elevated"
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
                    className={`font-display text-base font-bold tracking-tight ${
                      isSelected ? "text-ink" : "text-ink-secondary"
                    }`}
                    translate="no"
                  >
                    {sys.name}
                  </span>
                </span>
                <span
                  className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium ${
                    sys.id === "omnicoreagent"
                      ? "bg-verified-soft text-verified"
                      : "bg-accent-soft text-accent-ink"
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

      {/* Flattened 7 / 5 Architectural Specification Sheet */}
      <div
        id={`system-panel-${active.id}`}
        role="tabpanel"
        aria-labelledby={`system-tab-${active.id}`}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
            className="grid grid-cols-1 divide-y divide-rule lg:grid-cols-12 lg:divide-x lg:divide-y-0"
          >
            {/* Left 7 Cols: Overview, Clickable Verified Proof Metrics, Invariants & CLI */}
            <div className="p-6 sm:p-8 lg:col-span-7">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h3 className="text-2xl font-bold text-ink sm:text-3xl" translate="no">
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

              <p className="mt-5 max-w-[64ch] text-[15px] leading-relaxed text-ink-secondary">
                {active.summary}
              </p>

              {/* Hairline-Ruled Clickable Metrics Strip (Valid <dl>) */}
              <dl className="mt-6 grid grid-cols-1 gap-4 border-y border-rule py-5 sm:grid-cols-2">
                {active.metrics.map((metric) => (
                  <div key={metric.label} className="min-w-0">
                    <dt className="flex items-center justify-between gap-2 text-xs font-medium text-ink-muted">
                      <span>{metric.label}</span>
                      {metric.href && (
                        <a
                          href={metric.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Verify ${metric.label} in repository`}
                          className="inline-flex items-center gap-0.5 font-mono text-[11px] text-accent-ink hover:underline"
                        >
                          <span>Proof</span>
                          <ArrowUpRight className="h-3 w-3" strokeWidth={1.75} aria-hidden="true" />
                        </a>
                      )}
                    </dt>
                    <dd
                      className={`mt-1 font-mono text-lg font-semibold tabular-nums ${
                        metric.verified ? "text-verified" : "text-ink"
                      }`}
                    >
                      {metric.value}
                    </dd>
                    <dd className="mt-0.5 text-xs leading-snug text-ink-secondary">
                      {metric.detail}
                    </dd>
                  </div>
                ))}
              </dl>

              {/* Architectural Invariants */}
              <div className="mt-6">
                <h4 className="font-mono text-xs font-semibold tracking-wider text-ink-muted uppercase">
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

              {/* Inline Install Command */}
              {active.installCommand && (
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-rule pt-5">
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
            </div>

            {/* Right 5 Cols: Distinct Visual Proof Artifact (No Duplicate Hero JSON) */}
            <div className="bg-surface-subtle/40 p-6 sm:p-8 lg:col-span-5">
              <div className="border-b border-rule pb-4">
                <p className="font-mono text-xs font-semibold text-ink" translate="no">
                  {active.artifactTitle}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                  {active.artifactCaption}
                </p>
              </div>

              {active.provingHighlights && (
                <ol className="mt-5 space-y-4">
                  {active.provingHighlights.map((item, idx) => (
                    <li
                      key={item.incident}
                      className="border-b border-rule pb-4 last:border-b-0 last:pb-0"
                    >
                      <div className="flex items-start gap-2.5">
                        <ShieldCheck
                          className="mt-0.5 h-4 w-4 shrink-0 text-verified"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                        <div>
                          <p className="text-sm font-semibold text-ink">
                            <span className="mr-1.5 font-mono text-xs text-ink-muted tabular-nums">
                              0{idx + 1}
                            </span>
                            {item.incident}
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                            {item.fix}
                          </p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ol>
              )}

              {active.lifecycleStages && (
                <ol className="relative mt-5 space-y-5">
                  {active.lifecycleStages.map((stage, idx) => (
                    <li key={stage.step} className="relative flex items-start gap-3.5">
                      {idx < (active.lifecycleStages?.length ?? 0) - 1 && (
                        <span
                          aria-hidden="true"
                          className="absolute top-6 bottom-[-18px] left-[11px] w-px bg-rule-strong"
                        />
                      )}
                      <span className="relative z-10 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-rule-strong bg-surface-elevated font-mono text-[11px] font-semibold text-accent-ink tabular-nums">
                        {stage.step}
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-ink">{stage.name}</p>
                        <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                          {stage.detail}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

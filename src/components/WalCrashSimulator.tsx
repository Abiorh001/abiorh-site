"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  FileJson2,
  Play,
  RotateCcw,
  SearchCheck,
  ShieldAlert,
  Terminal,
  Zap,
} from "lucide-react";

type SimPhase = "running" | "killed" | "reconciling" | "reconciled";
type ViewTab = "wal" | "atif";

interface PhaseStep {
  id: SimPhase;
  num: string;
  label: string;
}

const PHASES: PhaseStep[] = [
  { id: "running", num: "01", label: "In-Flight" },
  { id: "killed", num: "02", label: "SIGKILL" },
  { id: "reconciling", num: "03", label: "Reconcile" },
  { id: "reconciled", num: "04", label: "Resumed" },
];

interface WalRow {
  callId: string;
  tool: string;
  idempotent: boolean;
  state: "completed" | "started" | "interrupted" | "unknown" | "checking" | "queued";
  note: string;
}

const PHASE_ROWS: Record<SimPhase, WalRow[]> = {
  running: [
    {
      callId: "call_01",
      tool: "read_invoice(inv_904)",
      idempotent: true,
      state: "completed",
      note: "Committed to WAL · $420.00 due",
    },
    {
      callId: "call_02",
      tool: "charge_customer(inv_904, 420)",
      idempotent: false,
      state: "started",
      note: "In-flight HTTP POST · WAL started row flushed",
    },
    {
      callId: "call_03",
      tool: "emit_receipt(inv_904)",
      idempotent: true,
      state: "queued",
      note: "Waiting for call_02 result",
    },
  ],
  killed: [
    {
      callId: "call_01",
      tool: "read_invoice(inv_904)",
      idempotent: true,
      state: "completed",
      note: "Preserved in PostgreSQL run_states",
    },
    {
      callId: "call_02",
      tool: "charge_customer(inv_904, 420)",
      idempotent: false,
      state: "interrupted",
      note: "SIGKILL (exit 137) mid-flight · external commit uncertain",
    },
    {
      callId: "call_03",
      tool: "emit_receipt(inv_904)",
      idempotent: true,
      state: "queued",
      note: "Never dispatched",
    },
  ],
  reconciling: [
    {
      callId: "call_01",
      tool: "read_invoice(inv_904)",
      idempotent: true,
      state: "completed",
      note: "Loaded from WAL (0 re-execution)",
    },
    {
      callId: "call_02",
      tool: "charge_customer(inv_904, 420)",
      idempotent: false,
      state: "unknown",
      note: "Runtime reports unknown_outcome to the model · not re-run",
    },
    {
      callId: "call_02b",
      tool: "lookup_charge(inv_904)",
      idempotent: true,
      state: "checking",
      note: "Model checks first → gateway shows $420 already settled",
    },
  ],
  reconciled: [
    {
      callId: "call_02",
      tool: "charge_customer(inv_904, 420)",
      idempotent: false,
      state: "unknown",
      note: "Stays unknown in the WAL · model found the charge and didn't repeat it",
    },
    {
      callId: "call_02b",
      tool: "lookup_charge(inv_904)",
      idempotent: true,
      state: "completed",
      note: "Found receipt ch_904_ok · one charge",
    },
    {
      callId: "call_03",
      tool: "emit_receipt(inv_904)",
      idempotent: true,
      state: "completed",
      note: "Completed in traj_01j_resume · outcome appended later",
    },
  ],
};

// Record shapes follow omnicoreagent 0.8.0's ATIF exporter, trimmed for length.
const PHASE_ATIF: Record<SimPhase, string> = {
  running: `{
  "type": "event",
  "session_id": "sess_8f31c",
  "trajectory_id": "traj_01j_sigkill",
  "event": {
    "timestamp": "2026-12-23T12:04:10Z",
    "action": {
      "action_id": "call_01",
      "type": "tool",
      "executor": "client",
      "name": "read_invoice",
      "errored": false,
      "extensions": {
        "com.omnicoreagent.wal": {
          "wal_reconciled": false,
          "wal_state": "completed",
          "wal_outcome": "success",
          "idempotent": true
        }
      }
    }
  }
}`,
  killed: `{
  "type": "event",
  "session_id": "sess_8f31c",
  "trajectory_id": "traj_01j_sigkill",
  "event": {
    "trajectory": {
      "status": "cancelled",
      "agent": { "name": "billing", "version": "0.8.0" },
      "extensions": {
        "com.omnicoreagent.wal": {
          "run_id": "run_8f31c",
          "evidence_status": "partial"
        }
      }
    }
  }
}`,
  reconciling: `{
  "type": "event",
  "session_id": "sess_8f31c",
  "trajectory_id": "traj_01j_resume",
  "event": {
    "action": {
      "action_id": "call_02",
      "type": "tool",
      "executor": "client",
      "name": "charge_customer",
      "errored": true,
      "error": { "code": "unknown" },
      "extensions": {
        "com.omnicoreagent.wal": {
          "wal_reconciled": true,
          "wal_state": "started",
          "wal_outcome": "unknown",
          "idempotent": false
        }
      }
    }
  }
}`,
  reconciled: `{
  "type": "extension",
  "session_id": "sess_8f31c",
  "trajectory_id": "traj_01j_resume",
  "extension": {
    "namespace": "com.omnicoreagent.outcome",
    "data": {
      "schema_version": "1.0",
      "recorded_at": "2026-12-23T12:06:02Z",
      "source": "support-lead",
      "reward": 1.0,
      "label": "resolved",
      "run_id": "run_8f31c"
    }
  }
}`,
};

function SyntaxJson({ code }: { code: string }) {
  const lines = code.split("\n");
  return (
    <code>
      {lines.map((line, i) => {
        const match = line.match(/^(\s*)("[^"]+")(:\s*)(.+)$/);
        if (!match) {
          return (
            <span key={i} className="block text-ink-muted">
              {line}
            </span>
          );
        }
        const [, indent, key, colon, val] = match;
        const isString = val.startsWith('"');
        const isBoolOrNum = /^(true|false|\d)/.test(val);
        return (
          <span key={i} className="block">
            {indent}
            <span className="text-accent-ink">{key}</span>
            <span className="text-ink-muted">{colon}</span>
            <span
              className={
                isString
                  ? "text-verified"
                  : isBoolOrNum
                    ? "text-warn"
                    : "text-ink"
              }
            >
              {val}
            </span>
          </span>
        );
      })}
    </code>
  );
}

export function WalCrashSimulator() {
  const [phase, setPhase] = useState<SimPhase>("running");
  const [view, setView] = useState<ViewTab>("wal");

  useEffect(() => {
    function onTriggerKill() {
      setPhase("killed");
      setView("wal");
    }
    window.addEventListener("abiorh-trigger-sigkill", onTriggerKill);
    return () => window.removeEventListener("abiorh-trigger-sigkill", onTriggerKill);
  }, []);

  function handleTabKeyDown(event: React.KeyboardEvent<HTMLButtonElement>) {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      const next: ViewTab = view === "wal" ? "atif" : "wal";
      setView(next);
      document.getElementById(`sim-tab-${next}`)?.focus();
    }
  }

  const rows = PHASE_ROWS[phase];

  return (
    <div
      id="wal-simulator"
      className="overflow-hidden rounded-2xl border border-rule-strong bg-surface"
    >
      {/* Console Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rule bg-surface-subtle/80 px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2">
          <Terminal className="h-4 w-4 text-accent-ink" strokeWidth={1.75} aria-hidden="true" />
          <span className="font-mono text-xs font-medium text-ink" translate="no">
            simulation
          </span>
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium ${
              phase === "running"
                ? "bg-accent-soft text-accent-ink"
                : phase === "killed"
                  ? "bg-danger-soft text-danger-ink"
                  : phase === "reconciling"
                    ? "bg-warn-soft text-warn"
                    : "bg-verified-soft text-verified"
            }`}
          >
            <span
              aria-hidden="true"
              className={`h-1.5 w-1.5 rounded-full ${
                phase === "running"
                  ? "bg-accent-ink"
                  : phase === "killed"
                    ? "bg-danger-ink"
                    : phase === "reconciling"
                      ? "bg-warn"
                      : "bg-verified"
              }`}
            />
            {phase === "running" && "In-Flight"}
            {phase === "killed" && "SIGKILL · 137"}
            {phase === "reconciling" && "Unknown → Check"}
            {phase === "reconciled" && "Resumed · 1 Charge"}
          </span>
        </div>

        <div
          role="tablist"
          aria-label="Simulator output view"
          className="inline-flex rounded-lg border border-rule bg-ground p-0.5"
        >
          <button
            id="sim-tab-wal"
            type="button"
            role="tab"
            aria-selected={view === "wal"}
            aria-controls="sim-panel-wal"
            tabIndex={view === "wal" ? 0 : -1}
            onClick={() => setView("wal")}
            onKeyDown={handleTabKeyDown}
            className={`rounded-md px-2.5 py-1 font-mono text-[11px] font-medium transition-colors ${
              view === "wal"
                ? "bg-surface-elevated text-ink"
                : "text-ink-muted hover:text-ink"
            }`}
          >
            WAL Trace
          </button>
          <button
            id="sim-tab-atif"
            type="button"
            role="tab"
            aria-selected={view === "atif"}
            aria-controls="sim-panel-atif"
            tabIndex={view === "atif" ? 0 : -1}
            onClick={() => setView("atif")}
            onKeyDown={handleTabKeyDown}
            className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 font-mono text-[11px] font-medium transition-colors ${
              view === "atif"
                ? "bg-surface-elevated text-ink"
                : "text-ink-muted hover:text-ink"
            }`}
          >
            <FileJson2 className="h-3 w-3" strokeWidth={1.75} aria-hidden="true" />
            <span>ATIF-v2.0</span>
          </button>
        </div>
      </div>

      {/* Clickable 4-Step Phase Stepper */}
      <div className="grid grid-cols-4 border-b border-rule bg-surface-subtle/40 text-center">
        {PHASES.map((step) => {
          const active = step.id === phase;
          return (
            <button
              key={step.id}
              type="button"
              onClick={() => setPhase(step.id)}
              aria-current={active ? "step" : undefined}
              className={`border-r border-rule px-2 py-2 font-mono text-[10.5px] transition-colors last:border-r-0 ${
                active
                  ? "bg-surface-elevated font-semibold text-ink"
                  : "text-ink-muted hover:bg-surface/60 hover:text-ink"
              }`}
            >
              <span className="mr-1 opacity-70">{step.num}</span>
              <span>{step.label}</span>
            </button>
          );
        })}
      </div>

      {/* Main Console Viewport */}
      <div className="p-4 sm:p-5">
        <AnimatePresence mode="wait">
          {view === "wal" ? (
            <motion.div
              key={`wal-${phase}`}
              id="sim-panel-wal"
              role="tabpanel"
              aria-labelledby="sim-tab-wal"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16, ease: "easeOut" }}
              className="space-y-2.5"
            >
              {rows.map((row) => (
                <div
                  key={`${phase}-${row.callId}`}
                  className={`rounded-xl border px-3.5 py-2.5 transition-colors ${
                    row.state === "interrupted"
                      ? "border-danger/50 bg-danger-soft/55"
                      : row.state === "unknown"
                        ? "border-warn/50 bg-warn-soft/45"
                        : row.state === "checking" || row.state === "started"
                          ? "border-accent/50 bg-accent-soft/40"
                          : "border-rule bg-code-bg/85"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex min-w-0 items-center gap-2">
                      {row.state === "completed" && (
                        <CheckCircle2
                          className="h-4 w-4 shrink-0 text-verified"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                      )}
                      {row.state === "started" && (
                        <Zap
                          className="h-4 w-4 shrink-0 text-accent-ink"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                      )}
                      {row.state === "interrupted" && (
                        <ShieldAlert
                          className="h-4 w-4 shrink-0 text-danger-ink"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                      )}
                      {row.state === "unknown" && (
                        <AlertTriangle
                          className="h-4 w-4 shrink-0 text-warn"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                      )}
                      {row.state === "checking" && (
                        <SearchCheck
                          className="h-4 w-4 shrink-0 text-accent-ink"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                      )}
                      {row.state === "queued" && (
                        <span
                          aria-hidden="true"
                          className="mx-1 h-2 w-2 shrink-0 rounded-full bg-ink-muted/50"
                        />
                      )}
                      <code
                        translate="no"
                        className="truncate font-mono text-xs font-medium text-ink"
                      >
                        {row.tool}
                      </code>
                    </div>

                    <span
                      translate="no"
                      className={`rounded-md px-2 py-0.5 font-mono text-[10.5px] font-medium ${
                        row.idempotent
                          ? "bg-surface-subtle text-ink-muted"
                          : "bg-warn-soft text-warn"
                      }`}
                    >
                      {row.idempotent ? "idempotent=true" : "idempotent=false"}
                    </span>
                  </div>

                  <p className="mt-1 pl-6 font-mono text-[11px] text-ink-secondary">
                    {row.note}
                  </p>
                </div>
              ))}
            </motion.div>
          ) : (
            <motion.pre
              key={`atif-${phase}`}
              id="sim-panel-atif"
              role="tabpanel"
              aria-labelledby="sim-tab-atif"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16, ease: "easeOut" }}
              translate="no"
              className="max-h-[390px] overflow-auto rounded-xl border border-rule bg-code-bg p-3.5 font-mono text-[11px] leading-[1.55]"
            >
              <SyntaxJson code={PHASE_ATIF[phase]} />
            </motion.pre>
          )}
        </AnimatePresence>

        {/* Naive vs WAL Outcome Contrast Bar */}
        <div className="mt-3.5 grid grid-cols-2 gap-2 rounded-lg border border-rule bg-surface-subtle/50 px-3 py-2 font-mono text-[11px] tabular-nums">
          <div>
            <span className="text-ink-muted">Blind retry: </span>
            <span className="font-semibold text-danger-ink">$840 (2× charge)</span>
          </div>
          <div className="text-right">
            <span className="text-ink-muted">Model checks first: </span>
            <span className="font-semibold text-verified">$420 (1×)</span>
          </div>
        </div>

        {/* Interactive Footer Controls */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-rule pt-3.5">
          <div className="flex flex-col gap-1">
            <p className="max-w-[34ch] text-xs leading-snug text-ink-secondary" aria-live="polite">
              {phase === "running" &&
                "Step through a crash in the middle of a charge."}
              {phase === "killed" &&
                "The process died mid-charge. A new one reads the WAL before doing anything."}
              {phase === "reconciling" &&
                "The runtime didn't re-run the charge. The model called lookup_charge() and found it."}
              {phase === "reconciled" &&
                "One charge, because the model checked. Without an approval rule or idempotency key, a model that skips the check can still charge twice."}
            </p>
            <a
              href="https://github.com/omnirexflora-labs/omnicoreagent/blob/main/benchmarks/crash_after_approval.py"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-mono text-[11px] text-accent-ink transition-colors hover:underline"
            >
              <span>Run the real crash test</span>
              <ArrowUpRight className="h-3 w-3" strokeWidth={1.75} aria-hidden="true" />
            </a>
          </div>

          <div className="flex items-center gap-2">
            {phase === "running" && (
              <button
                type="button"
                onClick={() => setPhase("killed")}
                className="inline-flex items-center gap-1.5 rounded-lg bg-danger px-3.5 py-2 font-mono text-xs font-semibold text-white transition-[background-color,transform] duration-150 hover:bg-danger-hover active:scale-[0.98]"
              >
                <Zap className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                <span>Send kill -9</span>
              </button>
            )}

            {phase === "killed" && (
              <button
                type="button"
                onClick={() => setPhase("reconciling")}
                className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-3.5 py-2 font-mono text-xs font-semibold text-white transition-[background-color,transform] duration-150 hover:bg-accent-hover active:scale-[0.98]"
              >
                <SearchCheck className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                <span>Reconcile WAL</span>
              </button>
            )}

            {phase === "reconciling" && (
              <button
                type="button"
                onClick={() => setPhase("reconciled")}
                className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-3.5 py-2 font-mono text-xs font-semibold text-white transition-[background-color,transform] duration-150 hover:bg-accent-hover active:scale-[0.98]"
              >
                <Play className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                <span>Complete Run</span>
              </button>
            )}

            {phase === "reconciled" && (
              <button
                type="button"
                onClick={() => setPhase("running")}
                className="inline-flex items-center gap-1.5 rounded-lg border border-rule-strong bg-surface-elevated px-3.5 py-2 font-mono text-xs font-medium text-ink transition-[color,border-color,transform] duration-150 hover:border-accent hover:text-accent-ink active:scale-[0.98]"
              >
                <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                <span>Replay Crash</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

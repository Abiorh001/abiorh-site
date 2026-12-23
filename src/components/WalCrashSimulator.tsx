"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  CheckCircle2,
  FileJson2,
  Play,
  RotateCcw,
  ShieldAlert,
  Terminal,
  Zap,
} from "lucide-react";

type SimPhase = "running" | "killed" | "reconciled";
type ViewTab = "wal" | "atif";

interface WalRow {
  callId: string;
  tool: string;
  idempotent: boolean;
  state: "completed" | "started" | "interrupted" | "unknown_checked" | "queued";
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
      note: "In-flight HTTP call · WAL started row flushed",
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
      note: "SIGKILL mid-flight · external commit uncertain",
    },
    {
      callId: "call_03",
      tool: "emit_receipt(inv_904)",
      idempotent: true,
      state: "queued",
      note: "Never dispatched",
    },
  ],
  reconciled: [
    {
      callId: "call_01",
      tool: "read_invoice(inv_904)",
      idempotent: true,
      state: "completed",
      note: "Replayed from WAL (0 re-execution)",
    },
    {
      callId: "call_02",
      tool: "charge_customer(inv_904, 420)",
      idempotent: false,
      state: "unknown_checked",
      note: "Fail-closed unknown -> verified paid (0 dupes)",
    },
    {
      callId: "call_03",
      tool: "emit_receipt(inv_904)",
      idempotent: true,
      state: "completed",
      note: "Resumed in traj_01j_resume · reward 1.0",
    },
  ],
};

const PHASE_ATIF: Record<SimPhase, string> = {
  running: `{
  "schema_version": "2.0",
  "record_type": "event",
  "trajectory_id": "traj_01j_sigkill",
  "action": {
    "id": "call_02",
    "name": "charge_customer",
    "status": "in_progress",
    "extensions": {
      "com.omnicoreagent.wal": {
        "wal_state": "started",
        "idempotent": false
      }
    }
  }
}`,
  killed: `// Process terminated by SIGKILL (exit code 137)
// Telemetry buffer lost — WAL row survives in PostgreSQL:
{
  "run_id": "run_8f31c",
  "call_id": "call_02",
  "tool": "charge_customer",
  "wal_state": "started",
  "idempotent": false,
  "recovery_policy": "fail_closed_unknown_outcome"
}`,
  reconciled: `{
  "schema_version": "2.0",
  "record_type": "trajectory",
  "trajectory_id": "traj_01j_resume",
  "parent_trajectory_id": "traj_01j_sigkill",
  "parent_reason": "continuation",
  "extensions": {
    "com.omnicoreagent.wal": {
      "wal_reconciled": true,
      "recovered_outcome": "unknown_requires_check",
      "duplicate_side_effects": 0
    }
  }
}
{
  "record_type": "extension",
  "namespace": "com.omnicoreagent.outcome",
  "trajectory_id": "traj_01j_resume",
  "data": { "source": "harbor_verifier", "reward": 1.0 }
}`,
};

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

  const rows = PHASE_ROWS[phase];

  return (
    <div
      id="wal-simulator"
      className="relative overflow-hidden rounded-2xl border border-rule-strong bg-surface shadow-[0_24px_64px_-24px_rgba(0,0,0,0.45)]"
    >
      {/* Top specular highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent"
      />

      {/* Console Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rule bg-surface-subtle/80 px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2">
          <Terminal className="h-4 w-4 text-accent-ink" strokeWidth={1.75} aria-hidden="true" />
          <span className="font-mono text-xs font-medium text-ink" translate="no">
            wal-sim
          </span>
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium ${
              phase === "running"
                ? "bg-accent-soft text-accent-ink"
                : phase === "killed"
                  ? "bg-danger-soft text-danger"
                  : "bg-verified-soft text-verified"
            }`}
          >
            <span
              aria-hidden="true"
              className={`h-1.5 w-1.5 rounded-full ${
                phase === "running"
                  ? "animate-pulse bg-accent"
                  : phase === "killed"
                    ? "bg-danger"
                    : "bg-verified"
              }`}
            />
            {phase === "running" && "PID 48219 · Live"}
            {phase === "killed" && "SIGKILL · 137"}
            {phase === "reconciled" && "Resumed · 0 Dupes"}
          </span>
        </div>

        <div
          role="tablist"
          aria-label="Simulator output view"
          className="inline-flex rounded-lg border border-rule bg-ground p-0.5"
        >
          <button
            type="button"
            role="tab"
            aria-selected={view === "wal"}
            onClick={() => setView("wal")}
            className={`rounded-md px-2.5 py-1 font-mono text-[11px] font-medium transition-colors ${
              view === "wal"
                ? "bg-surface-elevated text-ink shadow-xs"
                : "text-ink-muted hover:text-ink"
            }`}
          >
            WAL Trace
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={view === "atif"}
            onClick={() => setView("atif")}
            className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 font-mono text-[11px] font-medium transition-colors ${
              view === "atif"
                ? "bg-surface-elevated text-ink shadow-xs"
                : "text-ink-muted hover:text-ink"
            }`}
          >
            <FileJson2 className="h-3 w-3" strokeWidth={1.75} aria-hidden="true" />
            <span>ATIF v2.0</span>
          </button>
        </div>
      </div>

      {/* Main Console Viewport */}
      <div className="p-4 sm:p-5">
        <AnimatePresence mode="wait">
          {view === "wal" ? (
            <motion.div
              key={`wal-${phase}`}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              className="space-y-2.5"
            >
              {rows.map((row) => (
                <div
                  key={row.callId}
                  className={`rounded-xl border px-3.5 py-3 transition-colors ${
                    row.state === "interrupted"
                      ? "border-danger/45 bg-danger-soft/50"
                      : row.state === "unknown_checked"
                        ? "border-warn/45 bg-warn-soft/45"
                        : row.state === "started"
                          ? "border-accent/45 bg-accent-soft/40"
                          : "border-rule bg-code-bg/80"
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
                          className="h-4 w-4 shrink-0 text-danger"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                      )}
                      {row.state === "unknown_checked" && (
                        <AlertTriangle
                          className="h-4 w-4 shrink-0 text-warn"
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

                  <p className="mt-1.5 pl-6 font-mono text-[11px] text-ink-secondary">
                    {row.note}
                  </p>
                </div>
              ))}
            </motion.div>
          ) : (
            <motion.pre
              key={`atif-${phase}`}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              translate="no"
              className="max-h-[268px] overflow-auto rounded-xl border border-rule bg-code-bg p-3.5 font-mono text-[11.5px] leading-relaxed text-ink"
            >
              <code>{PHASE_ATIF[phase]}</code>
            </motion.pre>
          )}
        </AnimatePresence>

        {/* Interactive Footer Controls */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-rule pt-4">
          <p className="max-w-[34ch] text-xs leading-snug text-ink-secondary" aria-live="polite">
            {phase === "running" &&
              "Kill the worker mid-charge to test how the per-tool WAL handles uncertainty."}
            {phase === "killed" &&
              "Naive retry would double-charge $420. Restart to reconcile the WAL safely."}
            {phase === "reconciled" &&
              "Recovered cleanly via parent_reason='continuation' with zero duplicate writes."}
          </p>

          <div className="flex items-center gap-2">
            {phase === "running" && (
              <button
                type="button"
                onClick={() => setPhase("killed")}
                className="inline-flex items-center gap-1.5 rounded-lg bg-danger px-3.5 py-2 font-mono text-xs font-semibold text-white transition-colors hover:opacity-90"
              >
                <Zap className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                <span>Send kill -9</span>
              </button>
            )}

            {phase === "killed" && (
              <button
                type="button"
                onClick={() => setPhase("reconciled")}
                className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-3.5 py-2 font-mono text-xs font-semibold text-white transition-colors hover:bg-accent-hover"
              >
                <Play className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                <span>Resume via WAL</span>
              </button>
            )}

            {phase === "reconciled" && (
              <button
                type="button"
                onClick={() => setPhase("running")}
                className="inline-flex items-center gap-1.5 rounded-lg border border-rule-strong bg-surface-elevated px-3.5 py-2 font-mono text-xs font-medium text-ink transition-colors hover:border-accent hover:text-accent-ink"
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

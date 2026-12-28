"use client";

import { useEffect, useReducer, useRef } from "react";
import { BURST } from "@/components/burst";

/**
 * A drawing of what OmniCoreAgent does when its process is killed. It follows
 * the rules in the project's docs (core-concepts/durable-runs):
 *  - a finished call is read from the log and never repeated;
 *  - a cut-off call that is marked safe to repeat may simply run again;
 *  - a cut-off call that isn't marked safe is not repeated by the runtime. The
 *    model is told that the outcome is unknown.
 * Here, as in the real test, the model then asks to pay again. The runtime now
 * puts that to a person. Up to 0.8.0, with no approval rule, it ran.
 */

const CALLS = [
  { name: "read_invoice", at: 1 / 6, until: 0.32, safe: true },
  { name: "charge_card", at: 0.5, until: 0.68, safe: false },
  { name: "save_receipt", at: 5 / 6, until: 0.96, safe: true },
] as const;
const CHARGE = CALLS[1];
const RUN_MS = 7500;
const DEAD_MS = 1500;
const DEMO_KILL = 0.6;

type Version = "now" | "earlier";
type Phase = "running" | "dead" | "resumed" | "asking" | "done";

interface State {
  version: Version;
  phase: Phase;
  /** How far the first process got, 0 to 1. */
  first: number;
  killed: boolean;
  /** Where the second process starts, and how far it got. */
  from: number;
  second: number;
  answer: "yes" | "no" | null;
  /** The first showing kills itself in the middle of the payment. */
  demo: boolean;
}

type Action =
  | { type: "start"; demo: boolean }
  | { type: "version"; version: Version }
  | { type: "tick"; by: number }
  | { type: "kill" }
  | { type: "resume" }
  | { type: "answer"; answer: "yes" | "no" };

// What people see before anything moves, and when motion is turned off.
const STILL: State = {
  version: "now",
  phase: "asking",
  first: DEMO_KILL,
  killed: true,
  from: CHARGE.at,
  second: CHARGE.at,
  answer: null,
  demo: false,
};

const fresh = (version: Version, demo: boolean): State => ({
  version,
  phase: "running",
  first: 0,
  killed: false,
  from: 0,
  second: 0,
  answer: null,
  demo,
});

const cutOff = (s: State) =>
  s.killed ? CALLS.find((c) => s.first >= c.at && s.first < c.until) : undefined;

function reduce(s: State, a: Action): State {
  switch (a.type) {
    case "start":
      return fresh(s.version, a.demo);
    case "version":
      return fresh(a.version, true);
    case "tick": {
      if (s.phase === "running") {
        const first = Math.min(1, s.first + a.by);
        if (s.demo && first >= DEMO_KILL)
          return { ...s, first: DEMO_KILL, killed: true, phase: "dead" };
        return { ...s, first, phase: first === 1 ? "done" : "running" };
      }
      if (s.phase === "resumed") {
        const second = Math.min(1, s.second + a.by);
        return { ...s, second, phase: second === 1 ? "done" : "resumed" };
      }
      return s;
    }
    case "kill":
      return s.phase === "running" ? { ...s, killed: true, phase: "dead" } : s;
    case "resume": {
      if (s.phase !== "dead") return s;
      const lost = cutOff(s);
      const from = lost ? lost.at : s.first;
      const ask = lost === CHARGE && s.version === "now";
      return { ...s, from, second: from, phase: ask ? "asking" : "resumed" };
    }
    case "answer":
      return s.phase === "asking"
        ? { ...s, answer: a.answer, phase: "resumed" }
        : s;
  }
}

function charges(s: State) {
  const paidFirst = s.first >= CHARGE.at ? 1 : 0;
  if (!s.killed) return paidFirst;
  if (cutOff(s) === CHARGE) {
    const again =
      s.answer === "yes" || (s.version === "earlier" && s.phase !== "dead");
    return again ? 2 : 1;
  }
  return paidFirst || (s.second >= CHARGE.at ? 1 : 0);
}

function note(s: State, i: number): string {
  const call = CALLS[i];
  if (cutOff(s) === call) {
    if (s.phase === "dead") return "started, never finished";
    if (call.safe) return s.second >= call.until ? "ran again, saved" : "running again";
    if (s.phase === "asking") return "outcome unknown";
    return s.answer === "no" ? "not repeated" : "ran twice";
  }
  if (s.first >= call.until)
    return s.killed && s.phase !== "dead" ? "saved, not repeated" : "saved";
  if (s.first >= call.at) return "running";
  if (s.killed && s.second >= call.until) return "saved";
  if (s.killed && s.second >= call.at) return "running";
  return "not started";
}

function story(s: State): string {
  const lost = cutOff(s);
  switch (s.phase) {
    case "running":
      return s.demo
        ? "Watch this one. It gets killed during the payment. The next one is yours."
        : "The agent is working. Kill it whenever you like. The middle one hurts most.";
    case "dead":
      return lost === CHARGE
        ? "Killed. The money had already moved, but the answer never came back."
        : "Killed. A second process is picking up the log.";
    case "asking":
      return "A second process took over, and the model wants to pay again. You’re the person it has to ask. The first payment may already have gone through.";
    case "resumed":
      if (lost === CHARGE)
        return s.answer === "no"
          ? "The run carries on without paying again."
          : s.answer === "yes"
            ? "You said yes, so it paid."
            : "The model asked to pay again, and nothing stopped it.";
      return lost
        ? "That call is marked safe to repeat, so it just runs again."
        : "The second process carries on from the log. Nothing that finished is repeated.";
    case "done":
      if (!s.killed) return "Nobody killed it. One payment, the easy way.";
      if (charges(s) === 2)
        return s.answer === "yes"
          ? "Two payments. The runtime can warn a person. It can’t know the answer for them."
          : "Two payments. This is what an earlier release did when no approval rule was set.";
      return lost === CHARGE
        ? "One payment, and the receipt is saved, even though the first process died."
        : "One payment. You killed it at a harmless moment. Try the middle.";
  }
}

export function CrashTest() {
  const [s, send] = useReducer(reduce, STILL);
  const box = useRef<HTMLDivElement>(null);
  const said = useRef<HTMLParagraphElement>(null);
  const moving = s.phase === "running" || s.phase === "resumed";

  // Play once, the first time it is properly on screen.
  useEffect(() => {
    const el = box.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const seen = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        seen.disconnect();
        send({ type: "start", demo: true });
      },
      { threshold: 0.45 },
    );
    seen.observe(el);
    return () => seen.disconnect();
  }, []);

  useEffect(() => {
    if (!moving) return;
    let frame = 0;
    let last = performance.now();
    const step = (now: number) => {
      // A background tab pauses frames. Don't jump ahead when it comes back.
      send({ type: "tick", by: Math.max(0, Math.min(now - last, 100)) / RUN_MS });
      last = now;
      frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [moving]);

  useEffect(() => {
    if (s.phase !== "dead") return;
    const t = setTimeout(() => send({ type: "resume" }), DEAD_MS);
    return () => clearTimeout(t);
  }, [s.phase]);

  const paid = charges(s);

  // Both buttons go away once one is pressed, so the keyboard's place moves to
  // the sentence that says what happened.
  const answer = (a: "yes" | "no") => {
    send({ type: "answer", answer: a });
    said.current?.focus();
  };

  return (
    <div className="crash" ref={box}>
      <fieldset className="versions">
        <legend>OmniCoreAgent</legend>
        {(["now", "earlier"] as const).map((v) => (
          <label key={v}>
            <input
              type="radio"
              name="version"
              checked={s.version === v}
              onChange={() => send({ type: "version", version: v })}
            />
            <span>{v === "now" ? "Current release" : "Earlier release, no approval rule"}</span>
          </label>
        ))}
      </fieldset>

      <div className="track" aria-hidden="true">
        <div className="lanes">
          {CALLS.map((c) => (
            <i key={c.name} className="tick" style={{ left: `${c.at * 100}%` }} />
          ))}
          <b className="lane lane-1" style={{ width: `${s.first * 100}%` }} />
          {s.killed && (
            <span className="burst" style={{ left: `${s.first * 100}%` }}>
              <svg viewBox="0 0 60 60" width="60" height="60">
                <path d={BURST} />
              </svg>
              <em className={s.first > 0.64 ? "before" : undefined}>kill -9</em>
            </span>
          )}
          {s.killed && s.phase !== "dead" && (
            <b
              className="lane lane-2"
              style={{
                left: `${s.from * 100}%`,
                width: `${Math.max(0, s.second - s.from) * 100}%`,
              }}
            />
          )}
        </div>
        <ul className="calls">
          {CALLS.map((c, i) => (
            <li key={c.name}>
              <code>{c.name}</code>
              <span>{note(s, i)}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="crash-foot">
        <div className="say">
          <p ref={said} tabIndex={-1} aria-live="polite">
            {story(s)}
          </p>
          <div className="row">
            {s.phase === "asking" ? (
              <>
                <button
                  type="button"
                  className="button"
                  onClick={() => answer("no")}
                >
                  No, don’t pay again
                </button>
                <button
                  type="button"
                  className="button button-quiet"
                  onClick={() => answer("yes")}
                >
                  Yes, pay again
                </button>
              </>
            ) : s.phase === "done" ? (
              <button
                type="button"
                className="button"
                onClick={() => send({ type: "start", demo: false })}
              >
                Run it again, and kill it yourself
              </button>
            ) : (
              <button
                type="button"
                className="button button-kill"
                aria-disabled={s.phase !== "running"}
                onClick={() => send({ type: "kill" })}
              >
                kill -9
              </button>
            )}
          </div>
        </div>
        <p className={paid > 1 ? "bank bank-wrong" : "bank"}>
          <span>Charged to the test card</span>
          <strong key={paid}>${paid * 42}</strong>
          <span>{paid === 0 ? "nothing yet" : paid === 1 ? "once" : "twice"}</span>
        </p>
      </div>
    </div>
  );
}

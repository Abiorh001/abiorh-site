"use client";

import { useEffect, useRef, useState } from "react";

const STOPS = [
  { name: "Rules", text: ["The project’s rules", "are locked"] },
  { name: "First checks", text: ["Is the package", "whole and safe?"] },
  { name: "Saved", text: ["This exact copy", "is kept for good"] },
  { name: "Tested", text: ["The project’s checks", "run in a microVM"] },
  { name: "Reviewed", text: ["By a person, or by the", "rules if they allow it"] },
  { name: "Recorded", text: ["Who did what,", "permanently"] },
];

interface Layout {
  id: "wide" | "tall";
  box: string;
  stop: (i: number) => [number, number];
  label: (i: number) => [number, number];
  good: string;
  bad: string;
  anchor: "middle" | "start";
}

const WIDE: Layout = {
  id: "wide",
  box: "0 0 1200 290",
  stop: (i) => [100 + i * 200, 50],
  label: (i) => [100 + i * 200, 108],
  good: "M100 50H1100",
  bad: "M100 50H300C410 50 410 230 300 230H130",
  anchor: "middle",
};

const TALL: Layout = {
  id: "tall",
  box: "0 0 360 640",
  stop: (i) => [44, 40 + i * 108],
  label: (i) => [96, 34 + i * 108],
  good: "M44 40V580",
  bad: "M44 40V148H14V44",
  anchor: "start",
};

function Drawing({ l, run }: { l: Layout; run: number }) {
  return (
    <svg
      key={run}
      viewBox={l.box}
      className={`flow flow-${l.id}${run ? " flow-go" : ""}`}
      role="img"
      aria-label="A piece of work goes through six stages: the project’s rules are locked, first checks, an exact copy is saved, the project’s own checks run in a microVM, review, and a permanent record. A broken package is sent back at the first checks and nothing is saved."
    >
      <path className="flow-back" d={l.bad} />
      <path className="flow-line" d={l.good} />
      <path className="flow-done" d={l.good} pathLength={1} />
      {STOPS.map((s, i) => {
        const [x, y] = l.stop(i);
        const [lx, ly] = l.label(i);
        return (
          <g key={s.name} textAnchor={l.anchor}>
            <circle className={`flow-stop flow-stop-${i}`} cx={x} cy={y} r={i === 5 ? 20 : 13} />
            <text className="flow-name" x={lx} y={ly}>
              {s.name}
            </text>
            {s.text.map((line, n) => (
              <text key={line} className="flow-text" x={lx} y={ly + 26 + n * 21}>
                {line}
              </text>
            ))}
          </g>
        );
      })}
      {l.id === "wide" && (
        <text className="flow-text" x={130} y={266}>
          Broken package: sent back with the errors, nothing saved
        </text>
      )}
      <rect
        className="flow-pack flow-pack-bad"
        x={-13}
        y={-13}
        width={26}
        height={26}
        style={{ offsetPath: `path("${l.bad}")` }}
      />
      <rect
        className="flow-pack flow-pack-good"
        x={-13}
        y={-13}
        width={26}
        height={26}
        style={{ offsetPath: `path("${l.good}")` }}
      />
    </svg>
  );
}

export function WorkFlow() {
  const box = useRef<HTMLDivElement>(null);
  const [run, setRun] = useState(0);

  useEffect(() => {
    const el = box.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const seen = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        seen.disconnect();
        setRun(1);
      },
      { threshold: 0.5 },
    );
    seen.observe(el);
    return () => seen.disconnect();
  }, []);

  return (
    <div className="flow-box" ref={box}>
      <Drawing l={WIDE} run={run} />
      <Drawing l={TALL} run={run} />
      <p className="flow-note" aria-hidden="true">
        A broken package is sent back with the errors, and nothing is saved.
      </p>
      <button type="button" className="replay" onClick={() => setRun((n) => n + 1)}>
        Play it again
      </button>
    </div>
  );
}

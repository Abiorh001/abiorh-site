"use client";

import { useEffect, useRef, useState } from "react";

const PLAY_MS = 11600;

const STOPS = [
  { name: "Rules", text: ["The project sets them,", "then they’re locked"] },
  { name: "Claim", text: ["A person takes the task,", "with or without an agent"] },
  { name: "Submit", text: ["It passes a first check,", "then the files are saved"] },
  { name: "Checks", text: ["The work itself is tested", "against the locked rules"] },
  { name: "Decision", text: ["A reviewer accepts it, or", "the project’s policy does"] },
  { name: "Record", text: ["Who did what, under", "which rules, for good"] },
];

interface Layout {
  id: "wide" | "tall";
  box: string;
  stop: (i: number) => [number, number];
  label: (i: number) => [number, number];
  /** The whole path, the way back from Decision to Submit, and Submit to the end. */
  path: string;
  back: string;
  rest: string;
  anchor: "middle" | "start";
}

const WIDE: Layout = {
  id: "wide",
  box: "0 0 1200 230",
  stop: (i) => [100 + i * 200, 116],
  label: (i) => [100 + i * 200, 174],
  path: "M100 116H1100",
  back: "M900 116V60Q900 16 856 16H544Q500 16 500 60V116",
  rest: "M500 116H1100",
  anchor: "middle",
};

const TALL: Layout = {
  id: "tall",
  box: "0 0 360 640",
  stop: (i) => [44, 40 + i * 108],
  label: (i) => [96, 34 + i * 108],
  path: "M44 40V580",
  back: "M44 472H30Q12 472 12 454V274Q12 256 30 256H44",
  rest: "M44 256V580",
  anchor: "start",
};

function Drawing({ l, run }: { l: Layout; run: number }) {
  return (
    <svg
      key={run}
      viewBox={l.box}
      className={`flow flow-${l.id}${run ? " flow-go" : ""}`}
      role="img"
      aria-label="Every piece of work takes the same path. The project sets its rules and they’re locked. A person claims the task, with or without an agent. They submit, and if the work passes a first check, the exact files are saved. The project’s own checks then test those files against the locked rules. A reviewer or the project’s policy accepts the work, and it goes on the permanent record. Work that isn’t right yet goes back for changes and is submitted again."
    >
      <path className="flow-back" d={l.back} />
      <path className="flow-line" d={l.path} />
      <path className="flow-done" d={l.path} pathLength={1} />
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
        <g className="flow-text" textAnchor="middle">
          <text x={700} y={52}>
            Not right yet? It goes back for changes.
          </text>
          <text x={700} y={74}>
            The first version stays on record.
          </text>
        </g>
      )}
      {(["path", "back", "rest"] as const).map((leg) => (
        <rect
          key={leg}
          className={`flow-pack flow-pack-${leg}`}
          x={-13}
          y={-13}
          width={26}
          height={26}
          style={{ offsetPath: `path("${l[leg]}")` }}
        />
      ))}
    </svg>
  );
}

export function WorkFlow() {
  const box = useRef<HTMLDivElement>(null);
  // 0 is the finished drawing. Any other number plays it from the start.
  const [run, setRun] = useState(0);
  const count = useRef(0);
  const play = () => {
    count.current += 1;
    setRun(count.current);
  };

  useEffect(() => {
    if (!run) return;
    const t = setTimeout(() => setRun(0), PLAY_MS);
    return () => clearTimeout(t);
  }, [run]);

  useEffect(() => {
    const el = box.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const seen = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        seen.disconnect();
        play();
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
        Work that isn’t right yet goes back for changes. The first version stays on record.
      </p>
      <button
        type="button"
        className="replay"
        onClick={() => (run ? setRun(0) : play())}
      >
        {run ? "Stop" : "Play it again"}
      </button>
    </div>
  );
}

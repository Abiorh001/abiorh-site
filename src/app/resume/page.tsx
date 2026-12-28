import type { Metadata } from "next";
import Link from "next/link";
import { PrintButton } from "@/components/PrintButton";
import { OMNICOREAGENT, PROFILE, WORKSTREAM } from "@/data/profile";

const description =
  "One-page resume of Abiola Adeshina, AI agent infrastructure engineer: OmniCoreAgent, Workstream at Flow Research, and evaluation work as an independent contractor for Snorkel AI.";

const PREVIEW = {
  url: "/opengraph-image.png",
  width: 1200,
  height: 630,
  alt: "Abiola Adeshina, AI agent infrastructure engineer: I build what AI agents run on, then crash it until it holds.",
};

export const metadata: Metadata = {
  title: "Resume",
  description,
  alternates: { canonical: "/resume" },
  openGraph: {
    title: "Resume, Abiola Adeshina",
    description,
    url: "https://abiorh.com/resume",
    siteName: "Abiola Adeshina",
    locale: "en_US",
    type: "website",
    images: [PREVIEW],
  },
  twitter: {
    card: "summary_large_image",
    images: [PREVIEW],
    title: "Resume, Abiola Adeshina",
    description,
    creator: "@abiorhmangana",
  },
};

const JOBS = [
  {
    title: "Founder",
    org: "OmniRexflora Labs (open source)",
    when: "Mar 2025 – Present",
    what: "Creator of OmniCoreAgent, Python agent infrastructure, 250+ GitHub stars",
    link: "github.com/omnirexflora-labs/omnicoreagent",
    points: [
      "Building blocks for any kind of agent, from vertical AI applications to persistent agents: human approval, budgets, sub-agents, sandboxes, MCP, memory, an HTTP server and tracing. I built most of it, and merge work from other developers.",
      "Crash recovery: every tool call is logged before it runs. In a public kill -9 test, the approved action ran once in 30 of 30 runs.",
      "Persistent agents: they wake on schedules and events and take messages mid-run. One fixed a failing test in this project. Its server was killed after the push: it resumed and opened one pull request, now merged.",
      "Reliability: 1,406 test runs with 11 kinds of injected failure, like killed servers and a killed database. No approved action ran twice and no run got stuck. (Support desk test app, scripted model.)",
      "Concurrency: in a load test with 100 simulated users, 46 runs failed on one shared budget. I replaced each read-then-write with a single guarded update, and the last test finished all 2,669 runs it admitted.",
      "Evaluation: the runtime passed 9 of 10 Terminal-Bench 2.0 tasks (one run each) after I fixed four problems they exposed. Harbor’s Terminus-2 also passed 9 on the same model, at 1.9 cents a task against 3.1.",
    ],
  },
  {
    title: "AI Evaluation Contributor and Technical Reviewer",
    org: "Snorkel AI (independent contractor)",
    when: "Sep 2025 – Present",
    points: [
      "Author and review complete evaluation tasks for AI agents: Terminal-Bench-style terminal tasks, machine learning, STEM and physical engineering. Project-based work through the Snorkel Expert Community.",
      "Build each task end to end: a reproducible Docker environment, a reference solution, and deterministic pytest and Bash verifiers that recalculate the result and check the agent’s own numbers against it.",
      "Attack my own graders for reward hacking, flaky tests and good work failed unfairly, then tune each task’s difficulty.",
    ],
  },
  {
    title: "Engineering Lead (volunteer)",
    org: "Flow Research (open source)",
    when: "Jun 2026 – Present",
    what: "Workstream, governed contribution infrastructure",
    link: "github.com/Flow-Research/workstream",
    points: [
      "Designed it from scratch to coordinate, verify and record work by humans, AI agents, or both: rules lock before work starts, checks run in isolated microVMs, a reviewer or policy accepts, and a permanent record shows who did what. In alpha.",
      "Lead the architecture, code review and merges across a Python API (FastAPI, Celery, PostgreSQL, AWS), a Go CLI, a Rust checker service and an MCP server, working with other contributors and directing coding agents.",
    ],
  },
  {
    title: "AI Engineer (contract)",
    org: "Santry Technologies, Hong Kong",
    when: "Aug 2025 – Mar 2026",
    points: [
      "Built food recognition, inventory APIs and recommendation jobs on OmniCoreAgent, for a kitchen app now on the App Store.",
    ],
  },
  {
    title: "Backend AI Systems Engineer (contract)",
    org: "Contraview, Boston",
    when: "Feb 2024 – Apr 2025",
    points: [
      "Led the backend of a biotech research and claims tool on AWS: multi-model LLM routing, and RAG over SNOMED and ICD-10.",
    ],
  },
  {
    title: "Backend Infrastructure Engineer (full-time)",
    org: "GridFlow, Hong Kong",
    when: "Nov 2023 – Jun 2025",
    points: [
      "Built real-time WebSocket services (OCPP) to control EV chargers, for a product in pre-launch (FastAPI, Django, RabbitMQ, Celery). Rebuilt deployment on Docker Swarm with rolling updates and GitHub Actions: releases 40% faster.",
    ],
  },
];

const SKILLS = [
  [
    "Agents",
    "LLM agents, persistent agents, tool calling, multi-agent orchestration, guardrails, Model Context Protocol (MCP), RAG",
  ],
  [
    "Evaluation and observability",
    "Terminal-Bench, Harbor, evals, pytest, OpenTelemetry, Prometheus, Grafana",
  ],
  [
    "Systems",
    "distributed systems, durable execution, concurrency, FastAPI, PostgreSQL, Redis, MongoDB, Docker, AWS, CI/CD",
  ],
  [
    "Languages",
    "Python (3+ years, professional), Bash on Linux; Go, Rust and TypeScript with coding agents",
  ],
];

const show = (url: string) => url.replace(/^https:\/\/(www\.)?/, "").replace(/\/$/, "");

// Keep hyphenated names on one line. Some software drops a hyphen at the end of
// a line in a PDF, and "Terminal-Bench" would be read as "TerminalBench".
const whole = (text: string) =>
  text.split(/([\w/]+(?:-\w+)+)/).map((part, i) =>
    i % 2 ? (
      <span key={i} className="whole">
        {part}
      </span>
    ) : (
      part
    ),
  );

// "Crash recovery: every tool call..." The words before the colon are the label.
const labelled = (text: string) => {
  const label = text.match(/^[A-Z][a-z]+( [a-z]+)?:/)?.[0];
  // The test that anyone can rerun is one click away.
  const rerun = "kill -9 test";
  const link = (part: string) => {
    const at = part.indexOf(rerun);
    return at < 0 ? (
      whole(part)
    ) : (
      <>
        {whole(part.slice(0, at))}
        <a href={OMNICOREAGENT.crashTest}>{rerun}</a>
        {whole(part.slice(at + rerun.length))}
      </>
    );
  };
  return label ? (
    <>
      <strong>{label}</strong>
      {link(text.slice(label.length))}
    </>
  ) : (
    whole(text)
  );
};

export default function ResumePage() {
  return (
    <div className="resume-page">
      <nav className="resume-bar" aria-label="Resume">
        <Link className="plain" href="/">
          abiorh.com
        </Link>
        <div className="row">
          <PrintButton />
          <a className="button" href={PROFILE.resumePdf} download>
            Download the PDF
          </a>
        </div>
      </nav>

      <main className="resume">
        <header>
          <h1>{PROFILE.fullName}</h1>
          <p className="resume-role">AI Agent Infrastructure Engineer</p>
          <ul className="resume-contact">
            <li>
              <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
            </li>
            <li>
              <a href="https://abiorh.com">abiorh.com</a>
            </li>
            <li>
              <a href={PROFILE.github}>{show(PROFILE.github)}</a>
            </li>
            <li>
              <a href={PROFILE.linkedin}>{show(PROFILE.linkedin)}</a>
            </li>
          </ul>
          <p>
            Nigeria (UTC+1). Open to full-time roles: remote, as a contractor or through
            an employer of record, or with relocation.
          </p>
        </header>

        <section>
          <h2>Summary</h2>
          <p>
            I build the systems that let AI agents do real work reliably, and the
            evaluations that show whether the work is correct. I created OmniCoreAgent,
            open-source agent infrastructure. I designed Workstream,
            governed contribution infrastructure for work done by humans and AI agents. I author
            evaluation tasks for Snorkel AI as an independent contractor.
          </p>
        </section>

        <section>
          <h2>Experience</h2>
          {JOBS.map((job) => (
            <article key={job.org}>
              <div className="resume-job">
                <h3>
                  {job.title}, {job.org}
                </h3>
                <p className="resume-when">{job.when}</p>
              </div>
              {job.link && (
                <p className="resume-what">
                  {job.what}: <a href={`https://${job.link}`}>{job.link}</a>
                </p>
              )}
              <ul>
                {job.points.map((point) => (
                  <li key={point}>{labelled(point)}</li>
                ))}
              </ul>
            </article>
          ))}
        </section>

        <section>
          <h2>Skills</h2>
          {SKILLS.map(([what, items]) => (
            <p key={what}>
              <strong>{what}:</strong> {whole(items)}
            </p>
          ))}
        </section>

        <section>
          <h2>Publications, talks and awards</h2>
          <ul>
            <li>
              Article:{" "}
              <a href="https://abiorhtech.substack.com/p/what-happens-when-you-kill-9-a-persistent">
                What Happens When You kill -9 a Persistent Agent Mid-Action
              </a>{" "}
              (Substack, Dec 2026)
            </li>
            <li>
              Talk: Governed Contribution Infrastructure for Human Agent Work, SysConf
              2026, <a href={WORKSTREAM.talk}>{show(WORKSTREAM.talk)}</a>
            </li>
            <li>
              Preprint: Policy-Constrained Financial Execution for Autonomous Agents,{" "}
              <a href="https://doi.org/10.5281/zenodo.20487323">
                doi.org/10.5281/zenodo.20487323
              </a>
            </li>
            <li>
              Award: first place, Google track, Agentic Commerce on Arc hackathon (Jan
              2026)
            </li>
          </ul>
        </section>

        <section>
          <h2>Education</h2>
          <ul>
            <li>Software Engineering Programme, ALX Africa (Oct 2023)</li>
            <li>
              National Diploma, Mechanical Engineering, Moshood Abiola Polytechnic,
              Abeokuta
            </li>
          </ul>
        </section>
      </main>
    </div>
  );
}

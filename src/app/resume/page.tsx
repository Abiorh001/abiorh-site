import type { Metadata } from "next";
import Link from "next/link";
import { PrintButton } from "@/components/PrintButton";
import { PROFILE, WORKSTREAM } from "@/data/profile";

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
    what: "Creator and maintainer of OmniCoreAgent, a Python runtime for AI agents",
    link: "github.com/omnirexflora-labs/omnicoreagent",
    points: [
      "Reliability: in 1,406 test runs hit by 11 kinds of failure, like killed servers and a killed database, no approved action ran twice and none got stuck. Finished all 2,669 runs it admitted at up to 100 concurrent users. (Support desk test app, scripted model.)",
      "Used in a real product: built the food recognition and inventory APIs for Santry, a kitchen app now on the App Store, with it.",
      "Crash recovery: logs every tool call before it runs, with checkpoints in PostgreSQL, SQLite, Redis or MongoDB. I killed a live server right after an agent pushed a fix to GitHub: it resumed, didn’t push again, and opened one pull request, which I merged.",
      "Evaluation: fixed four problems that 10 Terminal-Bench 2.0 tasks exposed, then passed 9 of them (one run each), level with Harbor’s Terminus-2 on the same model, at about 1.3 cents more a task.",
      "Governance: policies that allow a tool call, block it or ask a person, human approvals that can wait and resume in another process, and dollar and token budgets shared by concurrent runs and checked before every model call.",
      "Designed and built the whole runtime: sub-agents, background agents, sandboxed code execution, tools and MCP, memory, context management, an HTTP server, and traces for OpenTelemetry, LangSmith and ATIF. Keep a public log of 69 findings.",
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
    what: "Workstream, where teams get checked, accepted work from people and their AI agents",
    link: "github.com/Flow-Research/workstream",
    points: [
      "Designed it from scratch: each team’s rules lock before work starts, its checks run in isolated microVMs, a reviewer or policy accepts the result, and a permanent record shows who did what (FastAPI, Celery, PostgreSQL, AWS). In alpha.",
      "Lead the architecture, code review and merges across a Python API, a Go CLI, a Rust checker service and an MCP server, and direct the coding agents that build them.",
    ],
  },
  {
    title: "AI Engineer (contract)",
    org: "Santry Technologies, Hong Kong",
    when: "Aug 2025 – Mar 2026",
    points: [
      "Built food recognition (image, text) and inventory APIs and recommendation jobs on OmniCoreAgent (FastAPI, Django, Celery).",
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
      "Built the real-time WebSocket services that control EV chargers (OCPP), pre-launch at the time (FastAPI, Django, RabbitMQ, Celery). Rebuilt deployment on Docker Swarm with rolling updates and GitHub Actions, making releases 40% faster.",
    ],
  },
];

const SKILLS = [
  [
    "Agents",
    "agent frameworks, multi-agent orchestration, human-in-the-loop, guardrails, Model Context Protocol (MCP), RAG",
  ],
  [
    "Evaluation and observability",
    "Terminal-Bench, Harbor, post-training tasks (RLVR), pytest, OpenTelemetry, Prometheus, Grafana",
  ],
  [
    "Systems and backend",
    "concurrency, FastAPI, asyncio, PostgreSQL, Redis, MongoDB, Celery, RabbitMQ, Docker, AWS, CI/CD",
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
            Nigeria (UTC+1). Remote, as a contractor or through an employer of record.
            Open to relocation.
          </p>
        </header>

        <section>
          <h2>Summary</h2>
          <p>
            I build the systems that let AI agents do real work reliably, and the
            evaluations that show whether the work is correct. I created OmniCoreAgent,
            an open-source agent runtime, designed Workstream, where people and AI agents
            work on the same projects, and author evaluation tasks for Snorkel AI as an
            independent contractor. My field: distributed systems and durable
            execution.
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
                  <li key={point}>{whole(point)}</li>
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

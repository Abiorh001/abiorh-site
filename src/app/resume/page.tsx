import type { Metadata } from "next";
import Link from "next/link";
import { PrintButton } from "@/components/PrintButton";
import { PROFILE, WORKSTREAM } from "@/data/profile";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "One-page resume of Abiola Adeshina, AI agent infrastructure engineer: OmniCoreAgent, Workstream at Flow Research, and evaluation work as an independent contractor for Snorkel AI.",
};

const JOBS = [
  {
    title: "Creator and Maintainer",
    org: "OmniRexflora Labs (open source)",
    when: "Mar 2025 – Present",
    what: "OmniCoreAgent, a Python runtime for AI agents",
    link: "github.com/omnirexflora-labs/omnicoreagent",
    points: [
      "Designed and built the runtime: durable runs, a policy engine, budgets, sandboxed code execution, tools and MCP, sub-agents, background agents, memory, context management, tracing and an HTTP server. Works across LLM providers.",
      "Durable execution: logs every tool call before it runs, with checkpoints in PostgreSQL, SQLite, Redis or MongoDB. I killed a live server right after an agent pushed a fix to GitHub: it resumed, didn’t push again, and opened one pull request, which I merged.",
      "Governance: policies that allow a tool call, block it or ask a person, human approvals that can wait and resume in another process, and dollar and token budgets shared by concurrent runs and checked before every model call.",
      "Evaluation and observability: traces every run, with export to OpenTelemetry, LangSmith and ATIF. Passed 9 of 10 Terminal-Bench 2.0 tasks (one run each), level with Harbor’s Terminus-2 on the same model, at about 1.3 cents more a task.",
      "Reliability: load-tested with up to 100 concurrent users and 11 kinds of injected failure, including killed servers and databases (scripted model). No approved action ran twice. Published 69 findings, most with the fix.",
    ],
  },
  {
    title: "Engineering Lead (volunteer)",
    org: "Flow Research (open source)",
    when: "Jun 2026 – Present",
    what: "Workstream, infrastructure for work that people and their AI agents do together",
    link: "github.com/Flow-Research/workstream",
    points: [
      "Designed the system from scratch: project rules locked before work starts, checks in isolated microVMs, acceptance by a reviewer or by policy, and a permanent record of what was accepted (FastAPI, Celery, PostgreSQL, AWS). In alpha.",
      "Lead the architecture, code review and merges across a Python API, a Go CLI, a Rust checker service and an MCP server, and direct the coding agents that build them.",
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
    title: "AI Engineer (contract)",
    org: "Santry Technologies, Hong Kong",
    when: "Aug 2025 – Mar 2026",
    points: [
      "Built food recognition APIs (image and text) and recommendation jobs for a pre-launch product (FastAPI, Django, Celery).",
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
      "Built the real-time WebSocket services that control EV chargers (OCPP) for a pre-launch product (FastAPI, Django, RabbitMQ, Celery). Rebuilt deployment on Docker Swarm with rolling updates and GitHub Actions, making releases 40% faster.",
    ],
  },
];

const SKILLS = [
  [
    "Agents",
    "multi-agent systems, durable execution, human-in-the-loop, guardrails, tool calling, Model Context Protocol (MCP), RAG",
  ],
  [
    "Evaluation and observability",
    "Terminal-Bench, Harbor, post-training tasks (RLVR), pytest, OpenTelemetry, Prometheus, Grafana",
  ],
  [
    "Backend",
    "FastAPI, asyncio, PostgreSQL, Redis, MongoDB, Celery, RabbitMQ, Docker, AWS, Linux, GitHub Actions (CI/CD)",
  ],
  [
    "Languages",
    "Python (3+ years, professional), Bash; Go, Rust and TypeScript with coding agents",
  ],
];

const show = (url: string) => url.replace(/^https:\/\/(www\.)?/, "").replace(/\/$/, "");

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
            an open source agent runtime, designed Workstream, infrastructure for people
            and AI agents to work on the same projects, and author evaluation tasks for
            Snorkel AI as an independent contractor. 3+ years of professional Python.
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
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </section>

        <section>
          <h2>Skills</h2>
          {SKILLS.map(([what, items]) => (
            <p key={what}>
              <strong>{what}:</strong> {items}
            </p>
          ))}
        </section>

        <section>
          <h2>Writing, talk and award</h2>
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

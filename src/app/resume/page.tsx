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
    what: "OmniCoreAgent, a Python runtime for AI agents, published on PyPI",
    link: "github.com/omnirexflora-labs/omnicoreagent",
    points: [
      "Built durable execution: each tool call is logged before it runs, so an agent with a PostgreSQL, SQLite, Redis or MongoDB store can resume after a crash. In a scripted test that kills it right after a payment, version 0.8.0 with no approval rule paid twice every time. Version 0.8.2 paid once in 30 of 30 runs, and by default asks a person before repeating an interrupted call.",
      "Ran an agent on my own server to fix a failing test, and killed the server process right after the agent pushed its fix to GitHub. The agent resumed, didn’t push again, and opened one pull request, which I merged.",
      "Built guardrails: cost budgets, and rules that allow a tool call, block it or ask a person. When 46 runs on one budget failed in a 100-user load test (scripted model), I made each charge atomic. A test of 200 concurrent runs now adds up exactly.",
      "Built the tool layer: Python functions and MCP servers in one catalog, sub-agents, and agent code run in Docker, E2B or Modal sandboxes or Pydantic’s Monty. Works with OpenAI, Anthropic and others through LiteLLM. Traces export to OpenTelemetry.",
      "Evaluated it on 10 Terminal-Bench 2.0 tasks through a Harbor adapter, and fixed four problems they exposed. It then passed 9, one run each, as many as Harbor’s Terminus-2 agent on the same model, at $0.031 a task against $0.019.",
    ],
  },
  {
    title: "Engineering Lead (volunteer)",
    org: "Flow Research (open source)",
    when: "Jun 2026 – Present",
    what: "Workstream, infrastructure for work that people and their AI agents do together",
    link: "github.com/Flow-Research/workstream",
    points: [
      "Designed the system: rules locked before work starts, checks in an isolated microVM, acceptance by a reviewer or by policy, and a permanent record (FastAPI, Celery, PostgreSQL). In alpha on AWS; a full end-to-end test is planned for January 2027.",
      "Lead the architecture, review and merges, and direct the coding agents that write most of the code. The system includes a Go CLI, a Rust checker service and an MCP server that a teammate started and I extended.",
    ],
  },
  {
    title: "AI Evaluation Contributor and Technical Reviewer",
    org: "Snorkel AI (independent contractor)",
    when: "Sep 2025 – Present",
    points: [
      "Wrote and reviewed LLM evaluation tasks: Terminal-Bench-style terminal tasks, machine learning, STEM and physical engineering. Project-based work through the Snorkel Expert Community.",
      "Designed graders that recalculate the result and check the agent’s own numbers against it, and tested them with fake passes and with correct work done in unusual ways.",
      "Built Docker environments, reference solutions and pytest verifiers, and checked for flaky graders and reward hacking.",
    ],
  },
  {
    title: "AI Engineer (contract)",
    org: "Santry Technologies, Hong Kong",
    when: "Aug 2025 – Mar 2026",
    points: [
      "Built image and text recognition APIs for a pre-launch food product (FastAPI, Django, Celery, Redis, PostgreSQL).",
    ],
  },
  {
    title: "Backend AI Systems Engineer (contract)",
    org: "Contraview, Boston",
    when: "Feb 2024 – Apr 2025",
    points: [
      "Led backend design for a biotech research and claims tool on AWS: LLM routing, and RAG over SNOMED and ICD-10.",
    ],
  },
  {
    title: "Backend Infrastructure Engineer (full-time)",
    org: "GridFlow, Hong Kong",
    when: "Nov 2023 – Jun 2025",
    points: [
      "Built real-time WebSocket services to control EV chargers (OCPP) for a pre-launch product (FastAPI, Django, RabbitMQ, Celery). Moved deployments to Docker Swarm with rolling updates and GitHub Actions, which made releases 40% faster.",
    ],
  },
];

const SKILLS = [
  [
    "Agents",
    "durable execution, human-in-the-loop, guardrails, tool calling, Model Context Protocol (MCP), sandboxes, RAG",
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
            I build the infrastructure AI agents run on: crash recovery, approvals,
            spending limits, sandboxes and evaluation. I test my open source runtime,
            OmniCoreAgent, by killing an agent right after a test payment and restarting
            it. Version 0.8.2 paid once in each of 30 runs. I have 3+ years of
            professional Python. I build and review AI agent tests for Snorkel AI as an
            independent contractor.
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
              2026), for AI agent payment rules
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

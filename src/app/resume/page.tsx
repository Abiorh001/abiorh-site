import type { Metadata } from "next";
import Link from "next/link";
import { PrintButton } from "@/components/PrintButton";
import { PROFILE } from "@/data/profile";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "One-page resume of Abiola Adeshina, AI agent infrastructure and evaluation engineer: OmniCoreAgent, Workstream at Flow Research, and evaluation work for Snorkel AI.",
};

const JOBS = [
  {
    title: "Creator and Maintainer, OmniCoreAgent, OmniRexflora Labs (open source)",
    when: "Mar 2025 – Present",
    where: "Python, PyPI",
    link: "github.com/omnirexflora-labs/omnicoreagent",
    points: [
      "Built crash recovery for agent tool calls with a per-tool write-ahead log (PostgreSQL, SQLite, Redis, MongoDB). In version 0.8.2, if a crash cuts off a call and the model asks for it again, a person decides first. In the crash test (SIGKILL right after a payment) it paid once in 30 of 30 runs, where 0.8.0 with no approval rule paid twice.",
      "Built token and cost budgets checked before each model call (600 charges from two processes on one PostgreSQL budget, every one landed once), allow/ask/deny policies, and sandboxed execution (Monty, Docker, E2B, Modal).",
      "Shipped ATIF v2.0 trajectory export and an adapter for Harbor 0.31+. On a 10-task Terminal-Bench 2.0 subset, one run per task, it passed 9 of 10, the same as Harbor’s Terminus-2 on the same model, at about 1.3¢ more per task.",
      "Tested it under failure with a live repository steward, a support desk load-tested with up to 100 concurrent users and a scripted model, and Harbor trials. Published 69 numbered findings, most with the fix.",
    ],
  },
  {
    title: "Engineering Lead, Workstream, Flow Research (volunteer, open source)",
    when: "Jun 2026 – Present",
    where: "Remote",
    link: "github.com/Flow-Research/workstream",
    points: [
      "Designed and lead a platform that takes work by people and AI agents through locked project rules, checks, review, and a permanent contribution record (FastAPI, SQLAlchemy 2.x async, Celery, PostgreSQL, S3/MinIO). MVP; full end-to-end testing planned for January 2027.",
      "Designed two-stage verification: broken packages are rejected before a submission exists, then project checks run in Smol microVMs, then a person reviews or the policy accepts automatically.",
      "Direct coding agents for the implementation and own the design, review, and merges, including a 164-command Go CLI, a Rust checker service, and a Model Context Protocol (MCP) server with 164 tools.",
    ],
  },
  {
    title: "AI Evaluation Contributor and Technical Reviewer, Snorkel AI (contract)",
    when: "Sep 2025 – Present",
    where: "Remote (Redwood City, CA)",
    points: [
      "Completed 1,000+ technical benchmark reviews, with 70–80% acceptance on 150–200 LLM evaluation tasks of my own: terminal-based software engineering (using the public Terminal-Bench benchmark), ML research reproduction, STEM, and physical engineering.",
      "Built pinned Docker environments, reference solutions, and executable verifiers (pytest, Bash) for post-training (RLVR) tasks in Python, Rust, Go, C, C++, TypeScript, and Bash, with repeated runs to catch flaky graders and reward hacking.",
    ],
  },
  {
    title: "AI Engineer, Santry Technologies (contract)",
    when: "Aug 2025 – Mar 2026",
    where: "Remote (Hong Kong)",
    points: [
      "Built vision and NLP recognition APIs and async recommendation workers for a pre-launch product (FastAPI, Django, Celery, Redis, PostgreSQL, Docker, Prometheus/Grafana).",
    ],
  },
  {
    title: "Backend AI Systems Engineer, Contraview (contract)",
    when: "Feb 2024 – Apr 2025",
    where: "Remote (Boston, MA)",
    points: [
      "Led backend design for a biotech analyst and claims automation platform: routing between several LLMs, RAG over SNOMED/ICD-10, and Dockerized AWS services (VPC, IAM, autoscaling).",
    ],
  },
  {
    title: "Backend Infrastructure Engineer, GridFlow (full-time)",
    when: "Nov 2023 – Jun 2025",
    where: "Remote (Kowloon, Hong Kong)",
    points: [
      "Built the real-time WebSocket (OCPP) services of a pre-launch EV charging product (FastAPI, Django REST, RabbitMQ, Celery). Moved Docker Compose to Docker Swarm with GitHub Actions: rolling updates and 40% faster releases.",
    ],
  },
];

const SKILLS = [
  [
    "Languages",
    "Python (3+ years, professional); Bash (used regularly); Go, Rust, TypeScript, SQL (partial use, with coding agents)",
  ],
  [
    "Agents and evaluation",
    "LLM agents, tool use / function calling, Model Context Protocol (MCP), LLM evaluation harnesses, benchmarks, RL / post-training (RLVR), ATIF v2.0, Harbor 0.31+, sandboxing (Monty, Smol microVM, Docker, E2B, Modal), RAG",
  ],
  [
    "Backend and infrastructure",
    "Durable execution (WAL), crash recovery, FastAPI, SQLAlchemy 2.x, asyncio, Django REST, REST APIs, microservices, WebSockets, PostgreSQL, SQLite, Redis Streams, MongoDB, RabbitMQ, Celery, S3/MinIO, pytest, Linux, Docker Swarm, AWS (VPC/IAM), CI/CD (GitHub Actions), Prometheus, Grafana",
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
          <p className="resume-role">AI Agent Infrastructure &amp; Evaluation Engineer</p>
          <ul className="resume-contact">
            <li>
              <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
            </li>
            <li>
              <a href={`tel:${PROFILE.phone.replaceAll(" ", "")}`}>{PROFILE.phone}</a>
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
            Nigeria (UTC+1). Remote for EMEA and worldwide, as a contractor or through
            an EOR. Open to relocation.
          </p>
        </header>

        <section>
          <h2>Summary</h2>
          <p>
            Backend engineer with 3+ years of professional Python. I build a durable
            runtime for AI agents, isolated checks for submitted work, and executable
            LLM evaluation benchmarks for post-training (RLVR).
          </p>
        </section>

        <section>
          <h2>Experience</h2>
          {JOBS.map((job) => (
            <article key={job.title}>
              <div className="resume-job">
                <h3>{job.title}</h3>
                <p className="resume-when">
                  {job.when} | {job.where}
                  {job.link && (
                    <>
                      {" | "}
                      <a href={`https://${job.link}`}>{job.link}</a>
                    </>
                  )}
                </p>
              </div>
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
          <h2>Talk, writing and award</h2>
          <ul>
            <li>
              Speaker, SysConf 2026 (SysDsgn Institute, Oct 2026): Governed Contribution
              Infrastructure for Human Agent Work,{" "}
              <a href="https://youtu.be/1Y1q_zqmRu4">youtu.be/1Y1q_zqmRu4</a>
            </li>
            <li>
              Preprint: Policy-Constrained Financial Execution for Autonomous Agents,{" "}
              <a href="https://doi.org/10.5281/zenodo.20487323">
                doi.org/10.5281/zenodo.20487323
              </a>
            </li>
            <li>
              Article: What Happens When You kill -9 a Persistent Agent Mid-Action. My X
              post on persistent agents was reposted by Harrison Chase (LangChain).
            </li>
            <li>
              1st place, Google track, Agentic Commerce on Arc hackathon (Jan 2026), with
              OmniAgentPay, now OmniClaw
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

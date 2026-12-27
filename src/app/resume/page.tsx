import type { Metadata } from "next";
import { ResumePrintToolbar } from "@/components/ResumePrintToolbar";
import { PROFILE } from "@/data/profile";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "ATS-optimized 1-page Systems & Evaluation Engineering Resume for Abiola Adeshina: AI Agent Infrastructure, OmniCoreAgent (ATIF v2.0 / WAL / Harbor), Workstream (FastAPI / Celery / MCP), Snorkel AI (1,000+ eval reviews), SysConf 2026 speaker.",
};

export default function ResumePage() {
  return (
    <div className="min-h-screen bg-ground pb-12 print:min-h-0 print:bg-white print:pb-0">
      <ResumePrintToolbar />

      {/* Strict linear single-column flow guarantees deterministic ATS reading order */}
      <main className="resume-sheet mx-auto mt-6 max-w-[8.5in] border border-rule bg-white px-7 py-5 text-[#111827] print:mt-0 print:max-w-none print:border-0 print:px-0 print:py-0">
        {/* Header */}
        <header className="border-b border-[#CBD5E1] pb-2">
          <h1 className="text-[19px] font-bold text-[#111827]">
            {PROFILE.fullName}
          </h1>
          <p className="text-[10.5px] font-semibold text-[#1D4ED8]">
            AI Agent Infrastructure &amp; Evaluation Engineer
          </p>
          <p className="mt-1 font-mono text-[9.2px] text-[#334155]">
            <a href={`mailto:${PROFILE.email}`} className="hover:underline">
              {PROFILE.email}
            </a>{" "}
            | {PROFILE.phone} |{" "}
            <a href="https://abiorh.com" className="hover:underline">
              abiorh.com
            </a>{" "}
            |{" "}
            <a href={PROFILE.social.github} className="hover:underline">
              github.com/Abiorh001
            </a>{" "}
            |{" "}
            <a href={PROFILE.social.linkedin} className="hover:underline">
              linkedin.com/in/abiola-a-06b66a1a4
            </a>
          </p>
          <p className="mt-0.5 text-[9.8px] font-medium text-[#1E293B]">
            Nigeria (UTC+1 · UK/EU/US-ET Overlap) | EMEA &amp; Global Remote (EOR / Contractor) | Open to Relocation
          </p>
        </header>

        {/* Summary */}
        <section className="mt-2">
          <p className="text-[10px] leading-[1.35] text-[#334155]">
            Backend engineer with 3+ years of professional Python, building <strong className="font-semibold text-[#111827]">a durable AI agent runtime</strong>, <strong className="font-semibold text-[#111827]">isolated checks for submitted work</strong>, and <strong className="font-semibold text-[#111827]">executable LLM evaluation benchmarks</strong> for <strong className="font-semibold text-[#111827]">post-training / RLVR</strong>. Creator of <strong className="font-semibold text-[#111827]">OmniCoreAgent</strong> (v0.8.0 on PyPI; native ATIF v2.0 &amp; Harbor 0.31+), volunteer Engineering Lead for <strong className="font-semibold text-[#111827]">Workstream</strong> at Flow Research, and contract evaluation contributor and reviewer at <strong className="font-semibold text-[#111827]">Snorkel AI</strong> (1,000+ reviews; 70–80% acceptance on 150–200 tasks).
          </p>
        </section>

        {/* OPEN-SOURCE SYSTEMS */}
        <section className="mt-2">
          <h2 className="border-b border-[#CBD5E1] pb-0.5 text-[10px] font-bold tracking-wide text-[#1D4ED8] uppercase">
            Open-Source Systems
          </h2>

          <div className="mt-1">
            <h3 className="text-[10.8px] font-bold text-[#111827]">
              Creator &amp; Maintainer, OmniCoreAgent (v0.8.0) — OmniRexflora Labs
            </h3>
            <p className="font-mono text-[9.2px] text-[#475569]">
              Mar 2025 – Present | PyPI · Open Source ·{" "}
              <a href="https://github.com/omnirexflora-labs/omnicoreagent" className="hover:underline">
                github.com/omnirexflora-labs/omnicoreagent
              </a>
            </p>
            <ul className="mt-0.5 list-none space-y-0.5 pl-0 text-[9.8px] leading-[1.32] text-[#334155]">
              <li>
                • Built crash recovery for agent tool calls with a per-tool Write-Ahead Log (PostgreSQL, SQLite, Redis, MongoDB). When it resumes a crashed run, it doesn&apos;t repeat an interrupted payment on its own; with an approval rule, the payment went out once in 20 of 20 forced SIGKILL crashes.
              </li>
              <li>
                • Built token and cost budgets that are checked before each model call (600 charges from two processes on one Postgres budget, each landed once), plus allow/ask/deny policies and sandboxed execution (Monty, Docker, E2B, Modal).
              </li>
              <li>
                • Shipped native ATIF v2.0 trajectory export on the official atif SDK, with crash-resume lineage, delayed outcome scoring, Redis Streams events, and an adapter for Harbor 0.31+. On a 10-task Terminal-Bench 2.0 subset (one run per task) it passed 9 of 10, the same as Harbor&apos;s Terminus-2 on the same model, at about 1.3¢ more per task.
              </li>
              <li>
                • Tested it under failure with a live repository steward, a support desk load-tested with up to 100 concurrent users and a scripted model, and Harbor trials; published 69 numbered findings, most with the fix.
              </li>
            </ul>
          </div>
        </section>

        {/* WORK EXPERIENCE */}
        <section className="mt-2">
          <h2 className="border-b border-[#CBD5E1] pb-0.5 text-[10px] font-bold tracking-wide text-[#1D4ED8] uppercase">
            Work Experience
          </h2>

          <div className="mt-1 space-y-1.5">
            <div>
              <h3 className="text-[10.8px] font-bold text-[#111827]">
                Engineering Lead, Workstream (Volunteer, Open Source) — Flow Research
              </h3>
              <p className="font-mono text-[9.2px] text-[#475569]">
                Jun 2026 – Present | Remote (Global) |{" "}
                <a href="https://github.com/Flow-Research/workstream" className="hover:underline">
                  github.com/Flow-Research/workstream
                </a>
              </p>
              <ul className="mt-0.5 list-none space-y-0.5 pl-0 text-[9.8px] leading-[1.32] text-[#334155]">
                <li>
                  • Designed and lead an open-source platform that takes work by people and AI agents through locked project rules, checks, review, and a permanent contribution record (FastAPI, SQLAlchemy 2.x async, Celery, PostgreSQL, S3/MinIO). MVP; full end-to-end testing planned for January 2027.
                </li>
                <li>
                  • Architected two-stage verification: pre-submission checks reject malformed ZIP packages before a submission exists, then Celery workers have project checks run in Smol microVMs, followed by human review or policy-configured automatic acceptance.
                </li>
                <li>
                  • Direct coding agents for the implementation and own the design, review, and merges, including a 164-command Go CLI, a Rust checker service, and a Model Context Protocol (MCP) server with 164 tools in 17 modules.
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[10.8px] font-bold text-[#111827]">
                AI Evaluation Contributor &amp; Technical Reviewer (Contract — Expert Network) — Snorkel AI
              </h3>
              <p className="font-mono text-[9.2px] text-[#475569]">
                Sep 2025 – Present | Remote (Redwood City, CA)
              </p>
              <ul className="mt-0.5 list-none space-y-0.5 pl-0 text-[9.8px] leading-[1.32] text-[#334155]">
                <li>
                  • Completed 1,000+ technical benchmark reviews and maintained a 70–80% acceptance rate across 150–200 authored LLM evaluation tasks covering terminal-based software engineering (using the public Terminal-Bench benchmark), ML research reproduction, STEM, and physical engineering (manufacturing &amp; structural).
                </li>
                <li>
                  • Built pinned Docker environments, reference solutions, and deterministic executable verifiers (pytest, Bash) for Harbor-compatible reinforcement learning / post-training (RLVR) rollouts across Python, Rust, Go, C/C++, TypeScript, and Bash, with repeated runs to catch flaky graders and reward-hacking shortcuts.
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[10.8px] font-bold text-[#111827]">
                AI Engineer (Contract) — Santry Technologies
              </h3>
              <p className="font-mono text-[9.2px] text-[#475569]">
                Aug 2025 – Mar 2026 | Remote (Hong Kong)
              </p>
              <ul className="mt-0.5 list-none space-y-0.5 pl-0 text-[9.8px] leading-[1.32] text-[#334155]">
                <li>
                  • Built multimodal vision/NLP recognition and inventory REST APIs and async recommendation workers for a pre-launch product, on FastAPI, Django, Celery, Redis, PostgreSQL, Docker, Nginx, and Prometheus/Grafana observability.
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[10.8px] font-bold text-[#111827]">
                Backend Infrastructure Engineer (Full-Time) — GridFlow
              </h3>
              <p className="font-mono text-[9.2px] text-[#475569]">
                Nov 2023 – Jun 2025 | Remote (Kowloon, Hong Kong)
              </p>
              <ul className="mt-0.5 list-none space-y-0.5 pl-0 text-[9.8px] leading-[1.32] text-[#334155]">
                <li>
                  • Architected the real-time microservices and WebSocket control plane of a pre-launch OCPP EV charging product (FastAPI, Django REST, RabbitMQ/Celery, PostgreSQL); migrated Docker Compose to Docker Swarm with GitHub Actions CI/CD, giving rolling updates and 40% faster releases during development.
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[10.8px] font-bold text-[#111827]">
                Backend AI Systems Engineer (Contract) — Contraview
              </h3>
              <p className="font-mono text-[9.2px] text-[#475569]">
                Feb 2024 – Apr 2025 | Remote (Boston, MA)
              </p>
              <ul className="mt-0.5 list-none space-y-0.5 pl-0 text-[9.8px] leading-[1.32] text-[#334155]">
                <li>
                  • Led backend system design for a multi-model LLM biotech analyst and async claims automation platform, shipping model routing and RAG over SNOMED/ICD-10 on Dockerized AWS (VPC, IAM, autoscaling).
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* TECHNICAL SKILLS */}
        <section className="mt-2">
          <h2 className="border-b border-[#CBD5E1] pb-0.5 text-[10px] font-bold tracking-wide text-[#1D4ED8] uppercase">
            Technical Skills
          </h2>
          <div className="mt-1 space-y-0.5 text-[9.6px] leading-[1.3] text-[#334155]">
            <p>
              <strong className="font-semibold text-[#111827]">Languages: </strong>
              Python (3+ years, professional); Bash (used regularly); Go, Rust, TypeScript, SQL (partial use, with coding agents)
            </p>
            <p>
              <strong className="font-semibold text-[#111827]">AI Agents, Evals &amp; Post-Training: </strong>
              LLM Agents, Tool Use / Function Calling, Model Context Protocol (MCP), LLM Evaluation Harnesses, Benchmarks, RL / Post-Training (RLVR), ATIF v2.0 Trajectories, Harbor 0.31+, Sandboxing (Monty, Smol microVM, Docker, E2B, Modal), RAG
            </p>
            <p>
              <strong className="font-semibold text-[#111827]">Backend, Distributed Systems &amp; Observability: </strong>
              Durable Execution (WAL), Crash Recovery, FastAPI, SQLAlchemy 2.x, asyncio, Django REST, REST APIs, Microservices, WebSockets, PostgreSQL, SQLite, Redis Streams, MongoDB, RabbitMQ, Celery, S3/MinIO, pytest, Linux, Docker Swarm, AWS (VPC/IAM), CI/CD (GitHub Actions), Telemetry &amp; Tracing (Prometheus, Grafana)
            </p>
          </div>
        </section>

        {/* TALKS, PUBLICATIONS & AWARDS */}
        <section className="mt-2">
          <h2 className="border-b border-[#CBD5E1] pb-0.5 text-[10px] font-bold tracking-wide text-[#1D4ED8] uppercase">
            Talks, Publications &amp; Award
          </h2>
          <ul className="mt-1 list-none space-y-0.5 pl-0 text-[9.7px] leading-[1.32] text-[#334155]">
            <li>
              • Speaker, SysConf 2026 (SysDsgn Institute, Oct 2026): Governed Contribution Infrastructure for Human Agent Work (
              <a href="https://youtu.be/1Y1q_zqmRu4" className="hover:underline">
                youtu.be/1Y1q_zqmRu4
              </a>
              ).
            </li>
            <li>
              • Research &amp; Writing: Policy-Constrained Financial Execution for Autonomous Agents (
              <a href="https://doi.org/10.5281/zenodo.20487323" className="hover:underline">
                doi.org/10.5281/zenodo.20487323
              </a>
              ), preprint; What Happens When You kill -9 a Persistent Agent Mid-Action (X post on persistent agents reposted by Harrison Chase, LangChain).
            </li>
            <li>
              • Award: 1st Place, Google track, Agentic Commerce on Arc hackathon (Jan 2026, OmniAgentPay, now OmniClaw).
            </li>
          </ul>
        </section>

        {/* EDUCATION */}
        <section className="mt-2">
          <h2 className="border-b border-[#CBD5E1] pb-0.5 text-[10px] font-bold tracking-wide text-[#1D4ED8] uppercase">
            Education
          </h2>
          <p className="mt-1 text-[9.7px] leading-[1.32] text-[#334155]">
            • Software Engineering Programme — ALX Africa (Oct 2023)
          </p>
          <p className="text-[9.7px] leading-[1.32] text-[#334155]">
            • National Diploma, Mechanical Engineering — Moshood Abiola Polytechnic, Abeokuta
          </p>
        </section>
      </main>
    </div>
  );
}

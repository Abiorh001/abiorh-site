import type { Metadata } from "next";
import { ResumePrintToolbar } from "@/components/ResumePrintToolbar";
import { PROFILE, STACK_GROUPS } from "@/data/profile";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "1-page Systems & Evaluation Engineering Resume for Abiola Adeshina: AI Agent Infrastructure, OmniCoreAgent (ATIF v2.0 / WAL / Harbor), Snorkel AI (1,000+ eval reviews), Flow Research.",
};

export default function ResumePage() {
  return (
    <div className="min-h-screen bg-ground pb-12 print:min-h-0 print:bg-white print:pb-0">
      <ResumePrintToolbar />

      <main className="mx-auto mt-6 max-w-[8.5in] border border-rule bg-white px-8 py-6 text-[#111827] shadow-xs print:mt-0 print:max-w-none print:border-0 print:px-0 print:py-0 print:shadow-none">
        {/* Header */}
        <header className="border-b border-[#CBD5E1] pb-2.5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h1 className="text-[21px] font-bold tracking-tight text-[#111827]">
              {PROFILE.fullName}
            </h1>
            <span className="font-mono text-[10.5px] font-medium text-[#1D4ED8]">
              AI Agent Infrastructure &amp; Evaluation Engineer
            </span>
          </div>

          <div className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-0.5 font-mono text-[10px] text-[#475569]">
            <a href={`mailto:${PROFILE.email}`} className="hover:text-[#1D4ED8]">
              {PROFILE.email}
            </a>
            <span aria-hidden="true">|</span>
            <a href="https://abiorh.com" className="hover:text-[#1D4ED8]">
              abiorh.com
            </a>
            <span aria-hidden="true">|</span>
            <a href={PROFILE.social.github} className="hover:text-[#1D4ED8]">
              github.com/Abiorh001
            </a>
            <span aria-hidden="true">|</span>
            <a href={PROFILE.social.linkedin} className="hover:text-[#1D4ED8]">
              linkedin.com/in/abiola-a-06b66a1a4
            </a>
          </div>

          <p className="mt-1 text-[10.5px] font-medium text-[#1E293B]">
            Nigeria (UTC+1, EMEA/UK overlap) | Open to Global / EMEA Remote (EOR) or Relocation / Visa Sponsorship (UK, US, EU)
          </p>
        </header>

        {/* Summary */}
        <section className="mt-2.5">
          <p className="text-[11px] leading-[1.42] text-[#334155]">
            Systems and evaluation engineer building crash-resilient AI agent runtimes, governed execution policies, ATIF v2.0 trajectory pipelines, and verifier-backed coding benchmarks. Creator of{" "}
            <strong className="font-semibold text-[#111827]">OmniCoreAgent</strong>{" "}
            (v0.8.0 on PyPI; native ATIF v2.0 &amp; Harbor 0.31+ adapter), Workstream Lead at{" "}
            <strong className="font-semibold text-[#111827]">Flow Research</strong>, and Expert Contributor &amp; Reviewer at{" "}
            <strong className="font-semibold text-[#111827]">Snorkel AI</strong> with 1,000+ task reviews and a 70–80% acceptance rate across 150–200 authored evaluations.
          </p>
        </section>

        {/* Flagship Open-Source Systems */}
        <section className="mt-2.5">
          <h2 className="border-b border-[#E2E8F0] pb-0.5 text-[11px] font-bold tracking-wide text-[#1D4ED8] uppercase">
            Open-Source Infrastructure
          </h2>

          <div className="mt-1.5 space-y-2">
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-[12px] font-semibold text-[#111827]">
                  OmniCoreAgent (v0.8.0) | Creator &amp; Maintainer
                </h3>
                <span className="font-mono text-[10px] text-[#475569]">
                  github.com/omnirexflora-labs/omnicoreagent · PyPI
                </span>
              </div>
              <ul className="mt-0.5 list-disc space-y-0.5 pl-4 text-[10.8px] leading-[1.38] text-[#334155]">
                <li>
                  Architected a per-tool Write-Ahead Log (PostgreSQL, SQLite, Redis, MongoDB) preventing duplicate non-idempotent side effects under mid-action <code className="font-mono text-[10px]">SIGKILL</code> crashes (<strong className="font-semibold text-[#111827]">0/3</strong> replay duplicates), paired with atomic dollar/token budgets and policy approvals (<strong className="font-semibold text-[#111827]">10/10 vs. 2/10</strong> ungoverned on Governed Ops).
                </li>
                <li>
                  Shipped pure <strong className="font-semibold text-[#111827]">ATIF v2.0</strong> trajectory export on the official <code className="font-mono text-[10px]">atif</code> SDK with WAL continuation lineage, appendable delayed <code className="font-mono text-[10px]">record_outcome()</code> extension rows, Redis Streams publishing, and registered <code className="font-mono text-[10px]">atif.adapters</code> plugin discovery for Harbor 0.31+ and Google Agent Command Center (<strong className="font-semibold text-[#111827]">90%</strong> parity on 20-task Terminal-Bench 2.0 suite; <strong className="font-semibold text-[#111827]">20x</strong> lower sandbox cost via Monty code mode).
                </li>
              </ul>
            </div>

            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-[12px] font-semibold text-[#111827]">
                  OmniDaemon &amp; OmniMemory | Founder, OmniRexflora Labs
                </h3>
                <span className="font-mono text-[10px] text-[#475569]">
                  github.com/omnirexflora-labs
                </span>
              </div>
              <ul className="mt-0.5 list-disc space-y-0.5 pl-4 text-[10.8px] leading-[1.38] text-[#334155]">
                <li>
                  Built <strong className="font-semibold text-[#111827]">OmniDaemon</strong> (Redis Streams event-driven agent supervisor with consumer groups, retries, and dead-letter queues) and <strong className="font-semibold text-[#111827]">OmniMemory</strong> (3-tier app/user/session isolated memory with conflict resolution and scored retrieval).
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Experience */}
        <section className="mt-2.5">
          <h2 className="border-b border-[#E2E8F0] pb-0.5 text-[11px] font-bold tracking-wide text-[#1D4ED8] uppercase">
            Engineering Experience
          </h2>

          <div className="mt-1.5 space-y-2">
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-[12px] font-semibold text-[#111827]">
                  Workstream Lead | Flow Research
                </h3>
                <span className="font-mono text-[10px] text-[#475569]">
                  2026 – Present
                </span>
              </div>
              <ul className="mt-0.5 list-disc space-y-0.5 pl-4 text-[10.8px] leading-[1.38] text-[#334155]">
                <li>
                  Lead design and backend implementation of <strong className="font-semibold text-[#111827]">Workstream</strong> (github.com/Flow-Research/workstream), governed work infrastructure for human and agent contributions with versioned policy gates, role-scoped authorization, and server-computed SHA-256 immutable submissions.
                </li>
                <li>
                  Defined domain separation between submission, automated verification, and authorized acceptance so every contribution record traces back to exact artifact bytes and policy revisions.
                </li>
              </ul>
            </div>

            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-[12px] font-semibold text-[#111827]">
                  AI Expert Contributor &amp; Technical Reviewer | Snorkel AI
                </h3>
                <span className="font-mono text-[10px] text-[#475569]">
                  Sep 2025 – Present
                </span>
              </div>
              <ul className="mt-0.5 list-disc space-y-0.5 pl-4 text-[10.8px] leading-[1.38] text-[#334155]">
                <li>
                  Completed <strong className="font-semibold text-[#111827]">1,000+ technical task reviews</strong> and maintained a <strong className="font-semibold text-[#111827]">70–80% acceptance rate across 150–200 authored coding and engineering tasks</strong> spanning Terminal-Bench (2.0, 2.1, 3.0), PaperBench+, and Physical Engineering.
                </li>
                <li>
                  Built and hardened pinned Docker environments, reference solutions, and deterministic executable verifiers for Harbor-compatible RLVR workflows across Python, Rust, Go, C/C++, TypeScript, and Bash; eliminated grader flakiness and reward-hacking shortcuts.
                </li>
                <li>
                  Executed multi-turn pairwise trajectory evaluation comparing frontier models on agency, tool-use discipline, and specification fidelity across repeated rollouts.
                </li>
              </ul>
            </div>

            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-[12px] font-semibold text-[#111827]">
                  Backend Infrastructure Engineer | GridFlow
                </h3>
                <span className="font-mono text-[10px] text-[#475569]">
                  Nov 2023 – Jun 2025
                </span>
              </div>
              <ul className="mt-0.5 list-disc space-y-0.5 pl-4 text-[10.8px] leading-[1.38] text-[#334155]">
                <li>
                  Built Python backend control-plane services (FastAPI, Django REST) managing connected OCPP EV charging stations over persistent WebSockets with RabbitMQ/Celery event-driven workers.
                </li>
                <li>
                  Optimized relational schemas and high-throughput transaction queries; migrated production deployments from Docker Compose to Docker Swarm with automated GitHub Actions CI/CD rolling updates.
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Publications, Recognition & Ecosystem */}
        <section className="mt-2.5">
          <h2 className="border-b border-[#E2E8F0] pb-0.5 text-[11px] font-bold tracking-wide text-[#1D4ED8] uppercase">
            Research, Writing &amp; Recognition
          </h2>
          <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[10.8px] leading-[1.38] text-[#334155]">
            <li>
              <strong className="font-semibold text-[#111827]">1st Place, Google Gemini Challenge</strong> (Agentic Commerce on Arc Hackathon, Jan 2026): Built OmniAgentPay / OmniClaw Core + hosted x402 facilitator for policy-controlled, idempotent agent payments.
            </li>
            <li>
              <strong className="font-semibold text-[#111827]">Paper (2026):</strong>{" "}
              <em>Policy-Constrained Financial Execution for Autonomous Agents</em> (Zenodo DOI: <code className="font-mono text-[10px]">10.5281/zenodo.20487323</code>).
            </li>
            <li>
              <strong className="font-semibold text-[#111827]">Technical Writing &amp; Upstream PRs:</strong>{" "}
              Published <em>What happens when you kill -9 a persistent AI agent mid-action</em> (reposted by Harrison Chase, LangChain); opened native ATIF v2.0 ecosystem PRs to <code className="font-mono text-[10px]">harbor-framework/atif</code> (#49) and <code className="font-mono text-[10px]">awesome-harbor</code> (#17).
            </li>
          </ul>
        </section>

        {/* Technical Stack */}
        <section className="mt-2.5">
          <h2 className="border-b border-[#E2E8F0] pb-0.5 text-[11px] font-bold tracking-wide text-[#1D4ED8] uppercase">
            Technical Stack
          </h2>
          <div className="mt-1 grid grid-cols-1 gap-y-0.5 text-[10.6px] leading-[1.36] text-[#334155]">
            {STACK_GROUPS.map((group) => (
              <div key={group.category}>
                <strong className="font-semibold text-[#111827]">{group.category}: </strong>
                <span>{group.items}</span>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

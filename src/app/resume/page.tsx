import type { Metadata } from "next";
import { ResumePrintToolbar } from "@/components/ResumePrintToolbar";
import { PROFILE, STACK_GROUPS } from "@/data/profile";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "1-page Systems & Evaluation Engineering Resume for Abiola Adeshina: AI Agent Infrastructure, OmniCoreAgent (ATIF v2.0 / WAL / Harbor), Workstream (Rust Smol microVM / Go CLI / MCP), Snorkel AI (1,000+ eval reviews), SysConf 2026 speaker.",
};

export default function ResumePage() {
  return (
    <div className="min-h-screen bg-ground pb-12 print:min-h-0 print:bg-white print:pb-0">
      <ResumePrintToolbar />

      <main className="mx-auto mt-6 max-w-[8.5in] border border-rule bg-white px-7 py-5 text-[#111827] shadow-xs print:mt-0 print:max-w-none print:border-0 print:px-0 print:py-0 print:shadow-none">
        {/* Header */}
        <header className="border-b border-[#CBD5E1] pb-2">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h1 className="text-[20px] font-bold tracking-tight text-[#111827]">
              {PROFILE.fullName}
            </h1>
            <span className="font-mono text-[10px] font-medium text-[#1D4ED8]">
              AI Agent Infrastructure &amp; Evaluation Engineer
            </span>
          </div>

          <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono text-[9.5px] text-[#475569]">
            <a href={`mailto:${PROFILE.email}`} className="hover:text-[#1D4ED8]">
              {PROFILE.email}
            </a>
            <span aria-hidden="true">|</span>
            <span>{PROFILE.phone}</span>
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

          <p className="mt-0.5 text-[10px] font-medium text-[#1E293B]">
            Lagos, Nigeria (UTC+1, EMEA/UK overlap) | Open to Global / EMEA Remote (EOR) or Relocation / Visa Sponsorship (UK, US, EU)
          </p>
        </header>

        {/* Summary */}
        <section className="mt-2">
          <p className="text-[10.4px] leading-[1.38] text-[#334155]">
            Software engineer with 3+ years of production Python across distributed backend systems, AI agent runtimes, and frontier coding-agent evaluation. Creator of{" "}
            <strong className="font-semibold text-[#111827]">OmniCoreAgent</strong>{" "}
            (v0.8.0 on PyPI; native ATIF v2.0 &amp; Harbor 0.31+; 800+ lab GitHub stars), Engineering Lead for{" "}
            <strong className="font-semibold text-[#111827]">Workstream</strong> at Flow Research, and Expert Contributor at{" "}
            <strong className="font-semibold text-[#111827]">Snorkel AI</strong> (1,000+ technical task reviews; 70–80% acceptance across 150–200 authored tasks).
          </p>
        </section>

        {/* Experience */}
        <section className="mt-2.5">
          <h2 className="border-b border-[#E2E8F0] pb-0.5 text-[10.5px] font-bold tracking-wide text-[#1D4ED8] uppercase">
            Engineering Experience
          </h2>

          <div className="mt-1.5 space-y-2">
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-[11.3px] font-semibold text-[#111827]">
                  Engineering Lead, Workstream | Flow Research
                </h3>
                <span className="font-mono text-[9.5px] text-[#475569]">
                  Feb 2026 – Present · Remote · github.com/Flow-Research/workstream
                </span>
              </div>
              <ul className="mt-0.5 list-disc space-y-0.5 pl-4 text-[10.2px] leading-[1.34] text-[#334155]">
                <li>
                  Lead multi-language protocol and platform architecture (FastAPI, SQLAlchemy 2.x async, Celery, S3/MinIO immutable <code className="font-mono text-[9.5px]">ArtifactStore</code>, Finance module) turning locked project rules and verified submissions into permanent <code className="font-mono text-[9.5px]">ContributionRecord</code> facts.
                </li>
                <li>
                  Architected two-stage PRE/POST verification: pinned PRE intake gates block malformed ZIPs before commit, while Celery workers execute POST checker images in an isolated <strong className="font-semibold text-[#111827]">Rust Smol microVM</strong> runner feeding review leases or automatic <code className="font-mono text-[9.5px]">FinalAcceptance</code>.
                </li>
                <li>
                  Shipped a <strong className="font-semibold text-[#111827]">164-command cross-platform Go CLI/TUI</strong> and an authenticated <strong className="font-semibold text-[#111827]">164-tool MCP server</strong> (17 modules, 500 MiB single-use upload grants) for unified human and AI-agent contribution workflows.
                </li>
              </ul>
            </div>

            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-[11.3px] font-semibold text-[#111827]">
                  AI Expert Contributor &amp; Technical Reviewer | Snorkel AI
                </h3>
                <span className="font-mono text-[9.5px] text-[#475569]">
                  Sep 2025 – Present · Redwood City, CA / Remote
                </span>
              </div>
              <ul className="mt-0.5 list-disc space-y-0.5 pl-4 text-[10.2px] leading-[1.34] text-[#334155]">
                <li>
                  Completed <strong className="font-semibold text-[#111827]">1,000+ technical task reviews</strong> and maintained a <strong className="font-semibold text-[#111827]">70–80% acceptance rate across 150–200 authored tasks</strong> spanning Terminal-Bench (2.0, 2.1, 3.0), PaperBench+, and Physical Engineering.
                </li>
                <li>
                  Built pinned Docker environments, reference solutions, and deterministic executable verifiers for Harbor-compatible RLVR workflows across Python, Rust, Go, C/C++, TypeScript, and Bash; eliminated grader flakiness and reward-hacking shortcuts across repeated runs.
                </li>
              </ul>
            </div>

            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-[11.3px] font-semibold text-[#111827]">
                  Founder &amp; Infrastructure Engineer | OmniRexflora Labs (OmniCoreAgent v0.8.0)
                </h3>
                <span className="font-mono text-[9.5px] text-[#475569]">
                  2025 – Present · 800+ GitHub Stars · PyPI
                </span>
              </div>
              <ul className="mt-0.5 list-disc space-y-0.5 pl-4 text-[10.2px] leading-[1.34] text-[#334155]">
                <li>
                  Built per-tool Write-Ahead Log (PostgreSQL, SQLite, Redis, MongoDB) preventing duplicate non-idempotent side effects under mid-action <code className="font-mono text-[9.5px]">SIGKILL</code> (<strong className="font-semibold text-[#111827]">0/3 dupes</strong>), with atomic cost/token budgets and policy approvals (<strong className="font-semibold text-[#111827]">10/10 vs. 2/10</strong> ungoverned on Governed Ops).
                </li>
                <li>
                  Shipped pure <strong className="font-semibold text-[#111827]">ATIF v2.0</strong> export on the official <code className="font-mono text-[9.5px]">atif</code> SDK with WAL continuation lineage, appendable delayed <code className="font-mono text-[9.5px]">record_outcome()</code> rows, Redis Streams publishing, and registered <code className="font-mono text-[9.5px]">atif.adapters</code> discovery for Harbor 0.31+ &amp; Google Agent Command Center (<strong className="font-semibold text-[#111827]">90%</strong> Terminal-Bench 2.0 parity; <strong className="font-semibold text-[#111827]">20x</strong> lower Monty sandbox cost).
                </li>
              </ul>
            </div>

            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-[11.3px] font-semibold text-[#111827]">
                  AI Engineer (Contract) | Santry Technologies
                </h3>
                <span className="font-mono text-[9.5px] text-[#475569]">
                  Aug 2025 – Mar 2026 · Hong Kong / Remote
                </span>
              </div>
              <ul className="mt-0.5 list-disc space-y-0.5 pl-4 text-[10.2px] leading-[1.34] text-[#334155]">
                <li>
                  Engineered multimodal vision/NLP recognition and inventory pipelines (<strong className="font-semibold text-[#111827]">90%</strong> accuracy) and async recommendation workers (+<strong className="font-semibold text-[#111827]">20%</strong> engagement) on Django, FastAPI, Celery, Redis, PostgreSQL, Docker, Nginx, and Prometheus/Grafana.
                </li>
              </ul>
            </div>

            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-[11.3px] font-semibold text-[#111827]">
                  Backend AI Systems Engineer | Contraview
                </h3>
                <span className="font-mono text-[9.5px] text-[#475569]">
                  Feb 2024 – Apr 2025 · Boston, MA / Remote
                </span>
              </div>
              <ul className="mt-0.5 list-disc space-y-0.5 pl-4 text-[10.2px] leading-[1.34] text-[#334155]">
                <li>
                  Led backend engineering for a multi-model biotech analyst and async claims automation platform (<strong className="font-semibold text-[#111827]">30%</strong> lower manual review time), building routing and RAG over SNOMED/ICD-10 on Dockerized AWS (VPC, IAM, autoscaling).
                </li>
              </ul>
            </div>

            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-[11.3px] font-semibold text-[#111827]">
                  Backend Developer | GridFlow (EV Infrastructure)
                </h3>
                <span className="font-mono text-[9.5px] text-[#475569]">
                  Nov 2023 – Jun 2025 · Kowloon, Hong Kong / Remote
                </span>
              </div>
              <ul className="mt-0.5 list-disc space-y-0.5 pl-4 text-[10.2px] leading-[1.34] text-[#334155]">
                <li>
                  Built real-time OCPP charging-station services (FastAPI, DRF, WebSockets, RabbitMQ/Celery); migrated Docker Compose to Docker Swarm with GitHub Actions CI/CD for zero-downtime rolling updates and <strong className="font-semibold text-[#111827]">40%</strong> faster releases.
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Talks, Research, Awards & Education */}
        <section className="mt-2.5">
          <h2 className="border-b border-[#E2E8F0] pb-0.5 text-[10.5px] font-bold tracking-wide text-[#1D4ED8] uppercase">
            Talks, Research, Awards &amp; Education
          </h2>
          <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[10.1px] leading-[1.34] text-[#334155]">
            <li>
              <strong className="font-semibold text-[#111827]">Speaker, SysConf 2026</strong> (SysDsgn Institute, Oct 2026): <em>Governed Contribution Infrastructure for Human Agent Work</em> (youtu.be/1Y1q_zqmRu4).
            </li>
            <li>
              <strong className="font-semibold text-[#111827]">Research &amp; Writing:</strong>{" "}
              <em>Policy-Constrained Financial Execution for Autonomous Agents</em> (Zenodo DOI: <code className="font-mono text-[9.5px]">10.5281/zenodo.20487323</code>); <em>What happens when you kill -9 a persistent AI agent mid-action</em> (reposted by Harrison Chase); upstream PRs to <code className="font-mono text-[9.5px]">harbor-framework/atif</code> (#49) &amp; <code className="font-mono text-[9.5px]">awesome-harbor</code> (#17).
            </li>
            <li>
              <strong className="font-semibold text-[#111827]">Awards:</strong>{" "}
              1st Place, Google Gemini Challenge at Agentic Commerce on Arc (Jan 2026, OmniAgentPay / OmniClaw); Idea Award, Deep Ideation CRISP Challenge (Dec 2025).
            </li>
            <li>
              <strong className="font-semibold text-[#111827]">Education:</strong>{" "}
              Software Engineering Programme, ALX (Oct 2023) | National Diploma, Mechanical Engineering, Moshood Abiola Polytechnic, Abeokuta.
            </li>
          </ul>
        </section>

        {/* Technical Stack */}
        <section className="mt-2">
          <h2 className="border-b border-[#E2E8F0] pb-0.5 text-[10.5px] font-bold tracking-wide text-[#1D4ED8] uppercase">
            Technical Stack
          </h2>
          <div className="mt-1 grid grid-cols-1 gap-y-0.5 text-[10px] leading-[1.32] text-[#334155]">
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

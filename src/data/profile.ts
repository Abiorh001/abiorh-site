export interface SystemMetric {
  label: string;
  value: string;
  detail: string;
  verified?: boolean;
}

export interface SystemLink {
  label: string;
  href: string;
}

export interface LifecycleStage {
  step: number;
  name: string;
  detail: string;
}

export interface SystemSpec {
  id: string;
  name: string;
  category: string;
  status: string;
  summary: string;
  invariants: string[];
  metrics: SystemMetric[];
  installCommand?: string;
  artifactTitle: string;
  artifactCaption: string;
  artifactCode?: string;
  lifecycleStages?: LifecycleStage[];
  links: SystemLink[];
}

export interface ExperienceItem {
  org: string;
  role: string;
  period: string;
  domain: string;
  headline: string;
  summary: string;
  highlights: string[];
  stack: string[];
  href?: string;
  hrefLabel?: string;
}

export interface EvaluationPrinciple {
  title: string;
  question: string;
  detail: string;
}

export interface WritingItem {
  year: string;
  kind: string;
  title: string;
  summary: string;
  meta: string;
  links: SystemLink[];
}

export const PROFILE = {
  name: "Abiola Adeshina",
  fullName: "Abiola Adedayo Adeshina",
  role: "AI Agent Infrastructure & Evaluation Engineer",
  location: "Nigeria (UTC+1)",
  availability:
    "Open to Staff / Senior AI Infrastructure or Evaluation Engineering roles: Global / EMEA remote (EOR) or relocation with visa sponsorship (UK, US, EU).",
  email: "abiolaadeshinaadedayo@gmail.com",
  website: "https://abiorh.com",
  resumePdfPath: "/Abiola-Adeshina-Resume.pdf",
  social: {
    github: "https://github.com/Abiorh001",
    orgGithub: "https://github.com/omnirexflora-labs",
    linkedin: "https://www.linkedin.com/in/abiola-a-06b66a1a4/",
    x: "https://x.com/abiorhmangana",
    substack:
      "https://abiorhtech.substack.com/p/what-happens-when-you-kill-9-a-persistent",
    medium:
      "https://medium.com/@abiolaadedayo1993/what-happens-when-you-kill-9-a-persistent-agent-mid-action-bbde497a2ae4",
  },
  heroHeadline: "I build the systems AI agents run on.",
  heroSubheadline:
    "Crash-resilient agent runtimes, governed execution policies, ATIF v2.0 trajectory pipelines, and verifier-backed benchmarks. My focus is what survives a failure, what authority bounds an action, and what evidence proves the result.",
  snapshot: [
    {
      org: "OmniRexflora Labs",
      role: "Creator, OmniCoreAgent v0.8.0",
      proof: "Per-tool WAL · Native ATIF v2.0 · Harbor 0.31+",
      href: "#systems",
    },
    {
      org: "Snorkel AI",
      role: "Expert Contributor & Reviewer",
      proof: "1,000+ reviews · 70–80% acceptance (150–200 tasks)",
      href: "#experience",
    },
    {
      org: "Flow Research",
      role: "Workstream Lead",
      proof: "Governed contributions · Policy & immutable evidence",
      href: "#experience",
    },
  ],
} as const;

export const SYSTEMS: SystemSpec[] = [
  {
    id: "omnicoreagent",
    name: "OmniCoreAgent",
    category: "Governed Agent Runtime",
    status: "v0.8.0 · PyPI",
    summary:
      "An open-source Python agent runtime built for long-running production execution and RL trajectory capture. It combines a per-tool Write-Ahead Log (WAL) for SIGKILL crash recovery, atomic cost/token budgets, policy approvals, sandboxed code execution (Monty), Redis Streams telemetry, and native ATIF v2.0 / Harbor 0.31+ output.",
    invariants: [
      "Per-tool WAL records started and completed transitions across PostgreSQL, SQLite, Redis, or MongoDB; interrupted non-idempotent tools fail closed as unknown instead of double-executing.",
      "Native ATIF v2.0 exporter reconciles WAL side effects into crash-resumed continuation trajectories (parent_reason='continuation') and appends delayed ground-truth outcomes without mutating the immutable log.",
      "Registered under atif.adapters entry points so Harbor 0.31+ and Google Agent Command Center discover and inspect trajectories automatically.",
    ],
    metrics: [
      {
        label: "Governed Ops",
        value: "10 / 10",
        detail: "vs. 2 / 10 ungoverned baseline, 0 policy violations",
        verified: true,
      },
      {
        label: "SIGKILL Replay",
        value: "0 / 3 dupes",
        detail: "0 duplicate side effects under mid-action kill -9",
        verified: true,
      },
      {
        label: "Harbor ATIF v2.0",
        value: "1.000",
        detail: "0 schema errors via atif validate + JSON Schema 2020-12",
        verified: true,
      },
      {
        label: "Terminal-Bench 2.0",
        value: "90%",
        detail: "Parity across 20-task deterministic suite; 20x lower Monty cost",
        verified: true,
      },
    ],
    installCommand: 'pip install "omnicoreagent[harbor]==0.8.0"',
    artifactTitle: "trajectory.atif.jsonl — WAL continuation + delayed outcome",
    artifactCaption:
      "Real ATIF v2.0 record shape emitted by OmniCoreAgent v0.8.0 and validated in Google Agent Command Center.",
    artifactCode: `{
  "schema_version": "2.0",
  "record_type": "trajectory",
  "trajectory_id": "traj_01j_resume",
  "parent_trajectory_id": "traj_01j_sigkill",
  "parent_reason": "continuation",
  "extensions": {
    "com.omnicoreagent.wal": {
      "run_id": "run_8f31c",
      "wal_reconciled": true,
      "recovered_outcome": "unknown_requires_check"
    }
  }
}
{
  "record_type": "extension",
  "namespace": "com.omnicoreagent.outcome",
  "trajectory_id": "traj_01j_resume",
  "data": { "source": "harbor_verifier", "reward": 1.0, "label": "pass" }
}`,
    links: [
      {
        label: "GitHub Repository",
        href: "https://github.com/omnirexflora-labs/omnicoreagent",
      },
      {
        label: "PyPI Package (v0.8.0)",
        href: "https://pypi.org/project/omnicoreagent/0.8.0/",
      },
      {
        label: "Harbor ATIF PR #49",
        href: "https://github.com/harbor-framework/atif/pull/49",
      },
    ],
  },
  {
    id: "workstream",
    name: "Workstream",
    category: "Governed Work & Contribution Ledger",
    status: "v0.1 · Active Build",
    summary:
      "Infrastructure built at Flow Research for coordinating, verifying, and recognizing work performed by humans, AI agents, or both. Versioned project policy defines acceptance requirements; immutable submissions, check runs, and authorized decisions remain permanently bound to the exact artifact version.",
    invariants: [
      "A submission, a passing automated check, and an accepted contribution are separate domain facts; the ledger never collapses them.",
      "Every submission receives server-computed SHA-256 content identity and byte count so reviews and approvals bind to exact bytes.",
      "Role-scoped authorization separates who can submit artifacts, who can execute verifiers, and who holds merge/acceptance authority.",
    ],
    metrics: [
      {
        label: "Content Identity",
        value: "SHA-256",
        detail: "Server-computed immutable digest per submission version",
        verified: true,
      },
      {
        label: "Policy Model",
        value: "Versioned",
        detail: "Acceptance checks bound to exact policy revision",
      },
      {
        label: "Actors",
        value: "Human + Agent",
        detail: "Unified attribution and review lifecycle",
      },
    ],
    artifactTitle: "Acceptance lifecycle — policy-governed evidence chain",
    artifactCaption:
      "Sequential state transitions enforced by project policy before a contribution record is minted.",
    lifecycleStages: [
      {
        step: 1,
        name: "Submitted",
        detail: "Exact artifact bytes persisted with server-computed SHA-256 identity.",
      },
      {
        step: 2,
        name: "Checked",
        detail: "Required automated verifiers execute and attach signed check records.",
      },
      {
        step: 3,
        name: "Reviewed",
        detail: "Authorized reviewer decision bound strictly to the immutable version.",
      },
      {
        step: 4,
        name: "Accepted",
        detail: "Contribution record created with full provenance to policy and checks.",
      },
    ],
    links: [
      {
        label: "Workstream Repository",
        href: "https://github.com/Flow-Research/workstream",
      },
      {
        label: "Jarvis Protocol",
        href: "https://github.com/Flow-Research/jarvis",
      },
    ],
  },
  {
    id: "omnidaemon",
    name: "OmniDaemon",
    category: "Event-Driven Agent Supervisor",
    status: "Open Source",
    summary:
      "A framework-agnostic runtime that executes AI agents as supervised background services. It isolates process supervision, Redis Streams event routing, health checks, retry backoff, and dead-letter queues from the agent framework itself.",
    invariants: [
      "Agents run as isolated workers consuming typed event envelopes through consumer groups rather than fragile request-scoped threads.",
      "Automatic crash supervision, bounded exponential retries, and dead-letter queues preserve failed payloads for deterministic replay.",
      "Framework-independent adapter interface works with OmniCoreAgent or custom Python agent runtimes.",
    ],
    metrics: [
      {
        label: "Transport",
        value: "Redis Streams",
        detail: "Consumer groups with explicit acknowledgment semantics",
      },
      {
        label: "Failure Path",
        value: "Retry + DLQ",
        detail: "Bounded backoff with dead-letter inspection and replay",
      },
      {
        label: "Coupling",
        value: "Zero lock-in",
        detail: "Decoupled process supervision for any Python agent loop",
      },
    ],
    artifactTitle: "Supervision topology — decoupled worker execution",
    artifactCaption:
      "Event ingress, consumer-group dispatch, bounded retries, and dead-letter isolation.",
    artifactCode: `event.ingress (Redis Stream)
  └─> consumer-group worker (OmniDaemon supervisor)
        ├─ heartbeat & health probe (active)
        ├─ success ──> XACK + emit outcome event
        └─ failure ──> exponential retry (attempt <= max_retries)
                         └─ exhausted ──> dead-letter stream (DLQ) for replay`,
    links: [
      {
        label: "GitHub Repository",
        href: "https://github.com/omnirexflora-labs/OmniDaemon",
      },
    ],
  },
  {
    id: "omnimemory",
    name: "OmniMemory",
    category: "Scoped Agent Memory Engine",
    status: "Open Source",
    summary:
      "A dedicated memory framework for retaining, reconciling, and retrieving context across long-lived agent sessions. Designed around strict multi-tenant boundaries so user-level and session-level memory never bleed across contexts.",
    invariants: [
      "Hierarchical tenant isolation across application, user, and session scopes enforced at storage and retrieval boundaries.",
      "Memory synthesis and conflict resolution reconcile contradictory facts instead of appending unbounded duplicate text.",
      "Composite retrieval scoring weights semantic relevance, recency, and confidence before injecting context into prompts.",
    ],
    metrics: [
      {
        label: "Isolation",
        value: "3-Tier Scope",
        detail: "Application, user, and session namespace boundaries",
      },
      {
        label: "Reconciliation",
        value: "Conflict-aware",
        detail: "Synthesizes updates rather than naive append-only bloat",
      },
      {
        label: "Retrieval",
        value: "Scored",
        detail: "Weighted semantic similarity, recency, and decay",
      },
    ],
    artifactTitle: "Namespace boundary — multi-tenant retrieval contract",
    artifactCaption:
      "Explicit scoping prevents cross-user leakage while keeping synthesis deterministic.",
    artifactCode: `scope = MemoryScope(
    app_id="billing-ops",
    user_id="usr_4921",
    session_id="sess_2026_12",
)
# Synthesis reconciles conflicting facts inside (app_id, user_id)
results = await memory.retrieve(query, scope=scope, top_k=6)`,
    links: [
      {
        label: "GitHub Repository",
        href: "https://github.com/omnirexflora-labs/omnimemory",
      },
    ],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    org: "Flow Research",
    role: "Workstream Lead",
    period: "2026 – Present",
    domain: "Governed Work & Evaluation Infrastructure",
    headline: "Leading the architecture of verifiable human and agent contribution systems.",
    summary:
      "Own the end-to-end engineering design of Workstream: versioned project policy, identity and authorization boundaries, immutable content-addressed submissions, review and revision lifecycles, and auditable contribution records.",
    highlights: [
      "Designed content-addressed submission records (server-computed SHA-256 + byte count) binding automated check results and human/agent reviews to exact artifact versions.",
      "Architected role-scoped authorization and versioned policy evaluation separating submission, verification, and acceptance authority.",
      "Authored Jarvis Protocol specifications for durable multi-party work sessions and attributable contributions.",
    ],
    stack: ["Python", "FastAPI", "PostgreSQL", "Policy Engines", "SHA-256 Provenance"],
    href: "https://github.com/Flow-Research/workstream",
    hrefLabel: "View Workstream repository",
  },
  {
    org: "Snorkel AI",
    role: "AI Expert Contributor & Reviewer",
    period: "Sep 2025 – Present",
    domain: "Frontier Agent Evaluation & RLVR Benchmarks",
    headline: "Designing and reviewing executable evaluations for frontier coding and engineering agents.",
    summary:
      "Author and audit multi-step, containerized evaluation tasks spanning Terminal-Bench (2.0, 2.1, 3.0), PaperBench+, and Physical Engineering. Focused on solvability, pinned environment reproducibility, grader robustness, and resistance to reward hacking.",
    highlights: [
      "Completed 1,000+ technical task reviews across polyglot codebases (Python, Rust, Go, C/C++, TypeScript, Bash), auditing specifications, reference solutions, and test suites for benchmark validity.",
      "Maintained a 70–80% acceptance rate across 150–200 authored coding and engineering tasks requiring containerized Docker environments and deterministic executable verifiers.",
      "Conducted multi-turn pairwise trajectory evaluation and Harbor-based RLVR task validation, diagnosing flaky graders, shortcut exploits, and failure modes across repeated runs.",
    ],
    stack: [
      "Harbor",
      "Terminal-Bench",
      "Docker",
      "Executable Verifiers",
      "Rubric Design",
      "Trajectory Analysis",
    ],
  },
  {
    org: "GridFlow",
    role: "Backend Infrastructure Engineer",
    period: "Nov 2023 – Jun 2025",
    domain: "Real-Time EV Charging Control Plane",
    headline: "Built the backend control plane for connected OCPP electric-vehicle charging stations.",
    summary:
      "Owned backend architecture and production operations for transaction-heavy, real-time charging infrastructure balancing concurrent WebSocket protocol traffic, durable state transitions, and zero-downtime deployments.",
    highlights: [
      "Built Python control-plane services in FastAPI and Django REST Framework using persistent WebSockets for OCPP hardware communication and RabbitMQ/Celery for asynchronous workloads.",
      "Optimized relational schemas and query plans for high-throughput metering and billing transactions under concurrent station load.",
      "Migrated deployment topology from Docker Compose to Docker Swarm with automated GitHub Actions CI/CD pipelines, enabling rolling updates across environments.",
    ],
    stack: [
      "Python",
      "FastAPI",
      "Django REST",
      "OCPP",
      "WebSockets",
      "RabbitMQ",
      "Celery",
      "Docker Swarm",
    ],
  },
];

export const EVALUATION_PRINCIPLES: EvaluationPrinciple[] = [
  {
    title: "Task validity",
    question: "Can the task be solved strictly from the supplied contract and pinned environment?",
    detail:
      "Hidden dependencies, network drift, or underspecified requirements turn benchmark failures into noise rather than signal.",
  },
  {
    title: "Evaluator integrity",
    question: "Does the verifier check real system state or only surface output an agent can fake?",
    detail:
      "Grader hardening requires testing behavioral side effects, edge cases, and failure paths so shortcutting models cannot pass.",
  },
  {
    title: "Long-horizon evidence",
    question: "Can every tool call, crash recovery, and policy decision be traced across the full run?",
    detail:
      "A final text answer hides partial failures and duplicate mutations. Structured trajectories (ATIF v2.0 + WAL) preserve what actually happened.",
  },
  {
    title: "Reproducible acceptance",
    question: "Will the exact same artifact bytes, policy version, and container justify the same verdict later?",
    detail:
      "Verifiable work separates recording an execution trace from asserting a pass verdict, tying delayed outcomes back to immutable runs.",
  },
];

export const WRITING_AND_RESEARCH: WritingItem[] = [
  {
    year: "2026",
    kind: "Technical Deep Dive",
    title: "What happens when you kill -9 a persistent AI agent mid-action",
    summary:
      "An engineering audit of sibling tool crashes, per-tool Write-Ahead Logging (WAL), why no runtime can fake distributed 2PC across third-party APIs, and live crash testing against PostgreSQL, Redis, and external MCP servers.",
    meta: "Substack & Medium · Reposted by Harrison Chase (LangChain)",
    links: [
      {
        label: "Read on Substack",
        href: "https://abiorhtech.substack.com/p/what-happens-when-you-kill-9-a-persistent",
      },
      {
        label: "Read on Medium",
        href: "https://medium.com/@abiolaadedayo1993/what-happens-when-you-kill-9-a-persistent-agent-mid-action-bbde497a2ae4",
      },
    ],
  },
  {
    year: "2026",
    kind: "Research Paper",
    title: "Policy-Constrained Financial Execution for Autonomous Agents",
    summary:
      "A formal architecture for separating an autonomous agent's ability to request payment from the authority to move money, enforced through deterministic policy checks, simulation, idempotent execution, and immutable evidence.",
    meta: "Zenodo Preprint · DOI 10.5281/zenodo.20487323",
    links: [
      {
        label: "Read Paper (DOI)",
        href: "https://doi.org/10.5281/zenodo.20487323",
      },
    ],
  },
  {
    year: "2026",
    kind: "1st Place · Google Gemini Challenge",
    title: "OmniAgentPay -> OmniClaw (Policy-Controlled Agent Payments)",
    summary:
      "Won 1st place in the Google Gemini Challenge at the Agentic Commerce on Arc Hackathon. Evolved into OmniClaw Core (buyer-side payment intents, policy gates, idempotent execution) and a hosted x402 seller settlement facilitator.",
    meta: "Agentic Commerce on Arc Hackathon · Jan 2026",
    links: [
      {
        label: "OmniClaw Core",
        href: "https://github.com/omnuron/omniclaw",
      },
      {
        label: "Hosted Facilitator",
        href: "https://github.com/omnuron/omniclaw-hosted-facilitator",
      },
    ],
  },
  {
    year: "2026",
    kind: "Open-Source Ecosystem",
    title: "Native ATIF v2.0 & Harbor 0.31+ Integration for OmniCoreAgent",
    summary:
      "Pure ATIF v2.0 cutover built directly on the official atif SDK, reconciling WAL durability facts into continuation trajectories and appendable delayed outcome rows compatible with Google Agent Command Center.",
    meta: "PRs opened to harbor-framework/atif (#49) and awesome-harbor (#17)",
    links: [
      {
        label: "ATIF Ecosystem PR",
        href: "https://github.com/harbor-framework/atif/pull/49",
      },
      {
        label: "Awesome Harbor PR",
        href: "https://github.com/harbor-framework/awesome-harbor/pull/17",
      },
    ],
  },
];

export const STACK_GROUPS = [
  {
    category: "Languages",
    items: "Python, Rust, Go, TypeScript, C, C++, C#, Bash, SQL",
  },
  {
    category: "Agent & Eval Systems",
    items: "ATIF v2.0, Harbor 0.31+, MCP (Streamable HTTP/SSE), Monty Sandbox, RLVR Verifiers",
  },
  {
    category: "Backend & Data",
    items: "FastAPI, asyncio, AnyIO, Django REST, PostgreSQL, SQLite, Redis Streams, MongoDB, RabbitMQ, Celery",
  },
  {
    category: "Infrastructure",
    items: "Docker, Docker Swarm, Linux, Modal, GitHub Actions, REST / SSE, WebSockets, OCPP",
  },
] as const;

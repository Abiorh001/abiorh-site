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
  location: string;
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
  location: "Lagos, Nigeria (UTC+1)",
  phone: "+234 902 447 1634",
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
    sysconfTalk: "https://youtu.be/1Y1q_zqmRu4",
    substack:
      "https://abiorhtech.substack.com/p/what-happens-when-you-kill-9-a-persistent",
    medium:
      "https://medium.com/@abiolaadedayo1993/what-happens-when-you-kill-9-a-persistent-agent-mid-action-bbde497a2ae4",
  },
  heroHeadline: "I build the systems AI agents run on.",
  heroSubheadline:
    "Crash-resilient agent runtimes, isolated microVM verification, ATIF v2.0 trajectory pipelines, and verifier-backed benchmarks. My focus is what survives a failure, what authority bounds an action, and what evidence proves the result.",
  snapshot: [
    {
      org: "OmniRexflora Labs",
      role: "Creator, OmniCoreAgent v0.8.0",
      proof: "800+ GitHub stars · WAL · Native ATIF v2.0 · Harbor 0.31+",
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
      role: "Engineering Lead, Workstream",
      proof: "Rust Smol microVM · 164-cmd Go CLI · 164-tool MCP",
      href: "#systems",
    },
  ],
} as const;

export const SYSTEMS: SystemSpec[] = [
  {
    id: "omnicoreagent",
    name: "OmniCoreAgent",
    category: "Governed Agent Runtime · OmniRexflora Labs (800+ GitHub stars)",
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
    category: "Governed Work Protocol & Platform",
    status: "Flow Research · AGPLv3",
    summary:
      "A shared protocol and multi-language platform enforcing governed work for humans, AI agents, or both. Workstream turns locked project rules, immutable ZIP submissions in S3/MinIO, isolated Rust Smol microVM checks, and policy-governed review into permanent ContributionRecord facts consumed by downstream finance and reputation systems.",
    invariants: [
      "Pinned PRE-submission intake checks gate safety and structure before any Submission is committed; failing PRE gives actionable feedback without polluting immutable history.",
      "Durable Celery workers dispatch project-owned POST checker images into an isolated Rust Smol microVM runner against locked policy versions that cannot drift mid-task.",
      "Both humans and AI agents operate through the same protocol via a 164-command Go CLI/TUI and an authenticated 164-tool MCP server with 500 MiB single-use upload authorizations.",
    ],
    metrics: [
      {
        label: "Go CLI + TUI",
        value: "164 cmds",
        detail: "Cross-platform binaries + interactive workstream tui",
        verified: true,
      },
      {
        label: "MCP Server",
        value: "164 tools",
        detail: "17 modules + 500 MiB single-use ZIP upload grants",
        verified: true,
      },
      {
        label: "Checker Engine",
        value: "Smol microVM",
        detail: "Isolated Rust runner executing pinned PRE/POST images",
        verified: true,
      },
      {
        label: "Artifact Store",
        value: "S3 / MinIO",
        detail: "Immutable ZIP + permanent ContributionRecord facts",
      },
    ],
    artifactTitle: "Governed lifecycle — locked policy to ContributionRecord",
    artifactCaption:
      "Enforced end-to-end across FastAPI backend, Celery workers, Rust Smol microVM runner, Go CLI, and MCP server.",
    lifecycleStages: [
      {
        step: 1,
        name: "PRE Intake Gate",
        detail: "Pinned PRE image checks ZIP safety and bounds; failed packages never create a Submission.",
      },
      {
        step: 2,
        name: "Immutable Submission",
        detail: "Validated ZIP artifact and lineage committed permanently to ArtifactStore (S3 / MinIO).",
      },
      {
        step: 3,
        name: "Smol microVM POST",
        detail: "Celery workers run project POST checker images inside an isolated Rust Smol microVM.",
      },
      {
        step: 4,
        name: "Accepted Record",
        detail: "Human review lease or FinalAcceptance mints a permanent ContributionRecord.",
      },
    ],
    links: [
      {
        label: "Workstream Repository",
        href: "https://github.com/Flow-Research/workstream",
      },
      {
        label: "SysConf 2026 Talk",
        href: "https://youtu.be/1Y1q_zqmRu4",
      },
      {
        label: "CLI & MCP Docs",
        href: "https://github.com/Flow-Research/workstream/blob/main/docs/cli_command_reference.md",
      },
    ],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    org: "Flow Research",
    role: "Engineering Lead, Workstream",
    period: "Feb 2026 – Present",
    location: "Lagos, Nigeria / Remote",
    domain: "Governed Work Protocol · Distributed Systems",
    headline: "Leading the protocol and platform behind verifiable human and agent contributions.",
    summary:
      "Lead engineering across Workstream's multi-language stack: FastAPI + SQLAlchemy 2.x async API, durable Celery workers, isolated Rust Smol microVM checker runner, Finance fulfillment module, 164-command Go CLI/TUI, and 164-tool authenticated MCP server.",
    highlights: [
      "Architected locked project-policy phases and two-stage PRE/POST checking: pinned PRE intake blocks invalid ZIP packages before commit, while Celery workers execute POST checker images inside isolated Rust Smol microVMs.",
      "Designed immutable S3/MinIO ArtifactStore submissions and unified FinalAcceptance flows (human review lease or policy-configured auto-accept) emitting permanent ContributionRecord facts without letting Finance mutate lifecycle truth.",
      "Shipped full agent and operator ergonomics: a 164-command cross-platform Go CLI (`workstream tui` + device login) and an authenticated MCP server exposing 164 tools across 17 modules with 500 MiB single-use upload authorizations.",
    ],
    stack: [
      "Python",
      "FastAPI",
      "Rust",
      "Smol microVM",
      "Go CLI",
      "MCP Server",
      "Celery",
      "PostgreSQL",
      "S3 / MinIO",
    ],
    href: "https://github.com/Flow-Research/workstream",
    hrefLabel: "Explore Workstream on GitHub",
  },
  {
    org: "Snorkel AI",
    role: "AI Expert Contributor & Technical Reviewer",
    period: "Sep 2025 – Present",
    location: "Redwood City, CA / Remote",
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
    org: "Santry Technologies",
    role: "AI Engineer (Contract)",
    period: "Aug 2025 – Mar 2026",
    location: "Hong Kong / Remote",
    domain: "Multimodal AI & Production Backend Services",
    headline: "Built multimodal vision/NLP pipelines and monitored production backend services.",
    summary:
      "Engineered end-to-end food recognition, inventory extraction, and recommendation backends running on Django, FastAPI, Celery, Redis, PostgreSQL, Docker, Nginx, and Prometheus/Grafana.",
    highlights: [
      "Built multimodal vision and NLP pipelines for food recognition and inventory extraction achieving 90% recognition accuracy in production.",
      "Shipped asynchronous background-processing and recommendation workflows that lifted user engagement by 20%.",
    ],
    stack: [
      "Python",
      "FastAPI",
      "Django",
      "Celery",
      "Redis",
      "PostgreSQL",
      "Prometheus",
      "Grafana",
    ],
  },
  {
    org: "Contraview",
    role: "Backend AI Systems Engineer",
    period: "Feb 2024 – Apr 2025",
    location: "Boston, MA / Remote",
    domain: "Healthcare & Biotech AI Infrastructure",
    headline: "Led backend development for a multi-model biotech analyst and claims automation platform.",
    summary:
      "Architected model routing, curated biomedical RAG workflows, and containerized AWS infrastructure supporting high-precision clinical and biotech analyst pipelines.",
    highlights: [
      "Led backend engineering for multi-model biotech analysis and asynchronous claims automation, cutting manual review time by 30%.",
      "Built retrieval and routing pipelines over SNOMED, ICD-10, and curated biomedical corpora; managed Dockerized AWS infrastructure (VPC, IAM, autoscaling) with GitHub Actions CI/CD.",
    ],
    stack: ["Python", "AWS (VPC / IAM)", "RAG", "SNOMED / ICD-10", "Docker", "GitHub Actions"],
  },
  {
    org: "GridFlow",
    role: "Backend Infrastructure Engineer",
    period: "Nov 2023 – Jun 2025",
    location: "Kowloon, Hong Kong / Remote",
    domain: "Real-Time EV Charging Control Plane",
    headline: "Built the backend control plane for connected OCPP electric-vehicle charging stations.",
    summary:
      "Owned backend architecture and production operations for transaction-heavy, real-time charging infrastructure balancing concurrent WebSocket protocol traffic, durable state transitions, and zero-downtime deployments.",
    highlights: [
      "Built Python control-plane services in FastAPI and Django REST Framework using persistent WebSockets for OCPP hardware communication and RabbitMQ/Celery for asynchronous workloads.",
      "Migrated deployments from Docker Compose to Docker Swarm with automated GitHub Actions CI/CD pipelines, enabling zero-downtime rolling updates and 40% faster releases.",
      "Optimized relational schemas and query plans for high-throughput metering and billing transactions under concurrent station load.",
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
    year: "Oct 2026",
    kind: "Conference Talk · SysConf 2026",
    title: "Governed Contribution Infrastructure for Human Agent Work",
    summary:
      "Walked through Workstream's end-to-end architecture by tracing a single task from locked project rules and claim through PRE/POST checks, reviewer revision cycles, and final acceptance into permanent ContributionRecord facts.",
    meta: "SysDsgn Institute · SysConf 2026",
    links: [
      {
        label: "Watch Talk on YouTube",
        href: "https://youtu.be/1Y1q_zqmRu4",
      },
    ],
  },
  {
    year: "Dec 2026",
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
    year: "Jan 2026",
    kind: "1st Place · Google Gemini Challenge",
    title: "OmniAgentPay -> OmniClaw (Policy-Controlled Agent Payments)",
    summary:
      "Won 1st place in the Google Gemini Challenge at the Agentic Commerce on Arc Hackathon. Evolved into OmniClaw Core (buyer-side payment intents, policy gates, idempotent execution) and a hosted x402 seller settlement facilitator.",
    meta: "Agentic Commerce on Arc Hackathon · Also Idea Award, CRISP Challenge (Dec 2025)",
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
    year: "Dec 2026",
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
    items: "ATIF v2.0, Harbor 0.31+, MCP (Streamable HTTP/SSE), Monty Sandbox, Smol microVM, RLVR Verifiers",
  },
  {
    category: "Backend & Data",
    items: "FastAPI, SQLAlchemy 2.x, asyncio, Django REST, PostgreSQL, SQLite, Redis Streams, MongoDB, RabbitMQ, Celery, S3 / MinIO",
  },
  {
    category: "Infrastructure",
    items: "Docker, Docker Swarm, Kubernetes, AWS (VPC / IAM), Terraform, Linux, Modal, Prometheus, Grafana, GitHub Actions, OCPP",
  },
] as const;

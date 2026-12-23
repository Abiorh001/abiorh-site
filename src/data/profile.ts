export interface SystemMetric {
  label: string;
  value: string;
  detail: string;
  href?: string;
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

export interface ProvingHighlight {
  incident: string;
  fix: string;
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
  provingHighlights?: ProvingHighlight[];
  lifecycleStages?: LifecycleStage[];
  links: SystemLink[];
}

export interface ExperienceItem {
  org: string;
  role: string;
  engagement: string;
  period: string;
  location: string;
  domain: string;
  headline: string;
  summary: string;
  highlights: { lead: string; text: string }[];
  stack: string[];
  featured: boolean;
  compactOutcome: string;
  href?: string;
  hrefLabel?: string;
}

export interface EvaluationPrinciple {
  index: string;
  title: string;
  question: string;
  detail: string;
  caughtInPractice: string;
}

export interface WritingItem {
  date: string;
  kind: string;
  badge?: string;
  title: string;
  summary: string;
  meta: string;
  primaryHref: string;
  primaryLabel: string;
  secondaryLinks?: SystemLink[];
}

export const PROFILE = {
  name: "Abiola Adeshina",
  fullName: "Abiola Adedayo Adeshina",
  role: "AI Agent Infrastructure & Evaluation Engineer",
  location: "Lagos, Nigeria (UTC+1)",
  timezoneLabel: "EMEA, UK & Global Remote (UTC+1)",
  phone: "+234 902 447 1634",
  availability:
    "Open to Senior / Founding AI Infrastructure, Agent Platform, and Evaluation Engineering roles: EMEA, UK & Global Remote (UTC+1 · EOR / Contractor) or Relocation.",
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
    "Durable execution runtimes, isolated microVM sandboxes, ATIF v2.0 trajectory pipelines, and verifier-backed LLM evaluation harnesses. Focused on what survives a crash, what authority bounds a tool call, and what evidence proves the outcome.",
} as const;

export const SYSTEMS: SystemSpec[] = [
  {
    id: "omnicoreagent",
    name: "OmniCoreAgent",
    category: "Durable AI Agent Runtime · PyPI · Open Source",
    status: "v0.8.0 · PyPI",
    summary:
      "An open-source Python agent runtime engineered for long-running production execution and RLVR trajectory capture. Combines a per-tool Write-Ahead Log (WAL) for mid-action SIGKILL recovery, atomic cost/token budgets, policy approvals, sandboxed code execution (Monty, Docker, E2B, Modal), Redis Streams tracing, and native ATIF v2.0 / Harbor 0.31+ output.",
    invariants: [
      "Per-tool WAL writes started and completed transitions across PostgreSQL, SQLite, Redis, or MongoDB; interrupted non-idempotent tools fail closed as unknown so the agent checks external state instead of double-executing.",
      "Native ATIF v2.0 exporter built directly on the official atif SDK reconciles WAL side effects into continuation trajectories (parent_reason='continuation') and appends delayed record_outcome() rows without mutating the log.",
      "Static mediation guard (test_complete_mediation.py) audits every subprocess spawn and socket open in CI, backed by a live unattended Hetzner repo steward that uncovered and fixed 40+ chaos defects.",
    ],
    metrics: [
      {
        label: "Chaos Proving",
        value: "40+ bugs fixed",
        detail: "Live Hetzner steward; 600 concurrent Postgres CAS charges, 0 dupes",
        href: "https://github.com/omnirexflora-labs/omnicoreagent/blob/main/engineering/validation/production-proving.md",
        verified: true,
      },
      {
        label: "Postgres CAS Stress",
        value: "600 charges",
        detail: "Concurrent 2-process budget holds: 0 lost or double charges",
        href: "https://github.com/omnirexflora-labs/omnicoreagent/blob/main/engineering/validation/production-proving.md",
        verified: true,
      },
      {
        label: "Governed Ops",
        value: "10 / 10 pass",
        detail: "vs. 2 / 10 ungoverned (0 violations, 2.9× lower spend, 0 SIGKILL dupes)",
        href: "https://github.com/omnirexflora-labs/omnicoreagent/tree/main/benchmarks/governed_ops",
        verified: true,
      },
      {
        label: "Monty & Harbor",
        value: "20x cheaper",
        detail: "$0.0064 vs $0.1283 on 300 KB JSON; 9/10 vs 9/10 Terminus-2 parity (+1.2¢/task)",
        href: "https://github.com/omnirexflora-labs/omnicoreagent/blob/main/docs/benchmarks.mdx",
        verified: true,
      },
    ],
    installCommand: 'pip install "omnicoreagent[harbor]==0.8.0"',
    artifactTitle: "Production proving ledger — Hetzner steward chaos audit",
    artifactCaption:
      "Real defects exposed against live Postgres, Redis, E2B, and GitHub MCP (apps/steward/).",
    provingHighlights: [
      {
        incident: "Stale lease fencing under event-loop stall",
        fix: "Added heartbeat lease cancellation so an unfenced worker halts before issuing side effects.",
      },
      {
        incident: "Dead-process Redis lock bricking container restarts",
        fix: "Replaced 5-min orphan lock stall with owner-fenced lease recovery and clean restart reclamation.",
      },
      {
        incident: "Concurrent Postgres budget CAS contention",
        fix: "Hardened atomic pre-call holds; stress-verified 600 concurrent charges across 2 processes (0 double-charges).",
      },
      {
        incident: "Killed E2B sandbox misreported as slow command",
        fix: "Live liveness probe opens fresh sandbox, tells the model, and marks lost: true in ATIF v2.0 trace.",
      },
    ],
    links: [
      {
        label: "GitHub Repository",
        href: "https://github.com/omnirexflora-labs/omnicoreagent",
      },
      {
        label: "Production Proving Log",
        href: "https://github.com/omnirexflora-labs/omnicoreagent/blob/main/engineering/validation/production-proving.md",
      },
      {
        label: "PyPI v0.8.0",
        href: "https://pypi.org/project/omnicoreagent/0.8.0/",
      },
    ],
  },
  {
    id: "workstream",
    name: "Workstream",
    category: "Governed Work Protocol & Multi-Language Platform",
    status: "Flow Research · AGPLv3",
    summary:
      "A shared protocol and multi-language platform enforcing governed work for humans, AI agents, or both. Workstream turns locked project policies, immutable ZIP submissions in S3/MinIO, isolated Rust Smol microVM checks, and authorized review into permanent ContributionRecord facts consumed by downstream finance and reputation systems.",
    invariants: [
      "Two-stage PRE/POST checking: pinned PRE intake gates validate ZIP safety and bounds before commit; failed packages return actionable errors without creating an immutable Submission.",
      "Durable Celery workers dispatch project-owned POST checker images inside an isolated Rust Smol microVM runner bound to locked policy phases that cannot drift mid-task.",
      "Unified human + agent interface: a 164-command Go CLI/TUI and an authenticated MCP server partitioned across 17 domain-scoped modules (164 tools total, scoped per role to prevent LLM context rot) with 500 MiB single-use upload grants.",
    ],
    metrics: [
      {
        label: "Checker Engine",
        value: "Smol microVM",
        detail: "Isolated Rust runner executing digest-pinned PRE/POST images",
        href: "https://github.com/Flow-Research/workstream/tree/main/external_checkers",
        verified: true,
      },
      {
        label: "Go CLI + TUI",
        value: "164 cmds",
        detail: "Cross-platform native binaries + interactive workstream tui",
        href: "https://github.com/Flow-Research/workstream/tree/main/cli",
        verified: true,
      },
      {
        label: "Scoped MCP",
        value: "17 modules",
        detail: "164 role-partitioned tools + 500 MiB single-use upload grants",
        href: "https://github.com/Flow-Research/workstream/tree/main/mcp_server",
        verified: true,
      },
      {
        label: "Artifact Ledger",
        value: "S3 / MinIO",
        detail: "Immutable ZIP + locked policy → permanent ContributionRecord",
        href: "https://github.com/Flow-Research/workstream/tree/main/backend",
      },
    ],
    artifactTitle: "Governed lifecycle — locked policy to ContributionRecord",
    artifactCaption:
      "Enforced across FastAPI, Celery workers, Rust Smol microVM runner, Go CLI, and MCP server.",
    lifecycleStages: [
      {
        step: 1,
        name: "PRE Intake Gate",
        detail: "Pinned PRE image validates ZIP safety and size bounds; failed packages never create a Submission.",
      },
      {
        step: 2,
        name: "Immutable Submission",
        detail: "Validated ZIP bytes and SHA-256 lineage persist permanently in ArtifactStore (S3 / MinIO).",
      },
      {
        step: 3,
        name: "Smol microVM POST",
        detail: "Celery workers run project POST checker images inside an isolated Rust Smol microVM.",
      },
      {
        step: 4,
        name: "Accepted Record",
        detail: "Human review lease or FinalAcceptance mints a permanent ContributionRecord for Finance & apps.",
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
        label: "CLI Reference",
        href: "https://github.com/Flow-Research/workstream/blob/main/docs/cli_command_reference.md",
      },
    ],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    org: "Flow Research",
    role: "Engineering Lead, Workstream",
    engagement: "Open-Source Lead · Remote",
    period: "Feb 2026 – Present",
    location: "Remote (Global)",
    domain: "Governed Work Protocol · Distributed Systems",
    headline: "Leading the protocol and platform behind verifiable human and agent contributions.",
    summary:
      "Lead architecture and backend delivery across Workstream's FastAPI + SQLAlchemy 2.x async API, durable Celery workers, isolated Rust Smol microVM checker runner, Finance fulfillment module, 164-command Go CLI/TUI, and 17-module authenticated MCP server.",
    highlights: [
      {
        lead: "Two-stage PRE/POST microVM verification:",
        text: "Pinned PRE intake blocks malformed ZIP artifacts before commit, while Celery workers execute project POST checker images inside isolated Rust Smol microVMs bound to locked policy phases.",
      },
      {
        lead: "Immutable artifact and verdict separation:",
        text: "Built S3/MinIO content-addressed submissions and unified FinalAcceptance flows (human review lease or policy-configured auto-accept) emitting permanent ContributionRecord facts without letting Finance mutate lifecycle truth.",
      },
      {
        lead: "Agent + operator ergonomics:",
        text: "Shipped cross-platform Go CLI binaries (interactive workstream tui + device login) and a role-scoped MCP server (164 tools across 17 domain modules with 500 MiB single-use upload grants).",
      },
    ],
    stack: ["Python", "FastAPI", "Rust / Smol microVM", "Go CLI", "MCP", "Celery", "PostgreSQL"],
    featured: true,
    compactOutcome: "Led multi-language governed contribution platform (FastAPI, Rust Smol microVM, Go CLI, MCP).",
    href: "https://github.com/Flow-Research/workstream",
    hrefLabel: "Explore Workstream on GitHub",
  },
  {
    org: "Snorkel AI",
    role: "AI Evaluation Contributor & Technical Reviewer",
    engagement: "Contract — Expert Network",
    period: "Sep 2025 – Present",
    location: "Remote (Redwood City, CA)",
    domain: "Frontier LLM Evaluation & Post-Training (RLVR)",
    headline: "Authoring and hardening executable benchmarks for frontier coding and engineering agents.",
    summary:
      "Design and audit multi-step, containerized evaluation tasks spanning terminal-based software engineering (including Terminal-Bench), long-horizon coding, ML research reproduction, STEM, and physical engineering (manufacturing and structural analysis) for post-training RLVR pipelines. Focused on solvability, pinned environment reproducibility, grader robustness, and eliminating reward hacking.",
    highlights: [
      {
        lead: "1,000+ technical benchmark reviews:",
        text: "Audited polyglot specifications, reference solutions, and pytest/Bash verifiers across Python, Rust, Go, C/C++, TypeScript, and Bash, catching flaky timing dependencies and shortcut exploits.",
      },
      {
        lead: "70–80% acceptance across 150–200 authored tasks:",
        text: "Delivered reproducible Docker environments and deterministic executable verifiers for Harbor-compatible RLVR rollouts.",
      },
      {
        lead: "Multi-turn trajectory analysis:",
        text: "Conducted pairwise frontier-model evaluations tracing failure modes across repeated execution runs back to contract gaps, grader leaks, or tool-use collapse.",
      },
    ],
    stack: ["Harbor", "Terminal-Bench", "Docker", "pytest", "RLVR Verifiers", "Trajectory Analysis"],
    featured: true,
    compactOutcome: "1,000+ technical benchmark reviews; 70–80% acceptance on 150–200 authored RLVR tasks.",
  },
  {
    org: "Santry Technologies",
    role: "AI Engineer",
    engagement: "Contract",
    period: "Aug 2025 – Mar 2026",
    location: "Remote (Hong Kong)",
    domain: "Multimodal AI & Production Backend",
    headline: "Built multimodal vision/NLP recognition APIs and monitored production workers.",
    summary:
      "Engineered food recognition, inventory extraction, and asynchronous recommendation REST APIs running on Django, FastAPI, Celery, Redis, PostgreSQL, Docker, Nginx, and Prometheus/Grafana observability.",
    highlights: [
      {
        lead: "Multimodal recognition pipelines:",
        text: "Shipped production vision + NLP pipelines for food recognition and inventory extraction at 90% recognition accuracy.",
      },
      {
        lead: "Async recommendation workers:",
        text: "Built Celery/Redis background pipelines that lifted user engagement by 20% with Prometheus/Grafana monitoring.",
      },
    ],
    stack: ["FastAPI", "Django", "Celery", "Redis", "PostgreSQL", "Prometheus", "Grafana"],
    featured: false,
    compactOutcome: "Multimodal vision/NLP REST APIs (90% accuracy) and Celery/Redis workers (+20% engagement).",
  },
  {
    org: "GridFlow",
    role: "Backend Infrastructure Engineer",
    engagement: "Full-Time · Remote",
    period: "Nov 2023 – Jun 2025",
    location: "Remote (Kowloon, Hong Kong)",
    domain: "Real-Time EV Charging Control Plane",
    headline: "Built the real-time OCPP backend control plane for connected EV charging stations.",
    summary:
      "Owned backend microservices, persistent WebSocket protocol handling, transaction-heavy metering schemas, and containerized production releases for EV charging infrastructure.",
    highlights: [
      {
        lead: "Real-time OCPP microservices:",
        text: "Built FastAPI and Django REST services managing concurrent hardware WebSockets with RabbitMQ/Celery event-driven workers.",
      },
      {
        lead: "Zero-downtime deployment migration:",
        text: "Migrated Docker Compose deployments to Docker Swarm with GitHub Actions CI/CD, enabling rolling updates and 40% faster releases.",
      },
    ],
    stack: ["Python", "FastAPI", "Django REST", "OCPP", "WebSockets", "RabbitMQ", "Docker Swarm"],
    featured: false,
    compactOutcome: "Real-time OCPP WebSocket control plane; Docker Swarm + CI/CD migration (40% faster releases).",
  },
  {
    org: "Contraview",
    role: "Backend AI Systems Engineer",
    engagement: "Contract",
    period: "Feb 2024 – Apr 2025",
    location: "Remote (Boston, MA)",
    domain: "Healthcare & Biotech AI Systems",
    headline: "Led backend development for a multi-model LLM biotech analyst and claims platform.",
    summary:
      "Architected LLM routing, curated biomedical RAG workflows over SNOMED/ICD-10, and Dockerized AWS infrastructure supporting automated clinical claims review.",
    highlights: [
      {
        lead: "Multi-model LLM routing & RAG:",
        text: "Built async claims automation and retrieval pipelines over SNOMED, ICD-10, and biomedical corpora, cutting manual review time by 30%.",
      },
      {
        lead: "AWS containerized infrastructure:",
        text: "Managed Dockerized AWS services (VPC, IAM, autoscaling) with automated GitHub Actions CI/CD.",
      },
    ],
    stack: ["Python", "LLM Routing", "RAG", "SNOMED / ICD-10", "AWS (VPC / IAM)", "Docker"],
    featured: false,
    compactOutcome: "Multi-model LLM biotech analyst & SNOMED/ICD-10 RAG on AWS (-30% manual review time).",
  },
];

export const EVALUATION_PRINCIPLES: EvaluationPrinciple[] = [
  {
    index: "01",
    title: "Task validity",
    question: "Can the task be solved strictly from the supplied contract and pinned environment?",
    detail:
      "Hidden dependencies, unpinned network fetches, or underspecified requirements turn benchmark runs into noise rather than model signal.",
    caughtInPractice: "unpinned apt/pip drift · implicit host assumptions",
  },
  {
    index: "02",
    title: "Evaluator integrity",
    question: "Does the verifier assert real system state or only surface output an agent can fake?",
    detail:
      "Grader hardening tests behavioral side effects, boundary conditions, and negative cases so reward-hacking models cannot pass.",
    caughtInPractice: "stdout-only grader bypass · timing-dependent flaky tests",
  },
  {
    index: "03",
    title: "Long-horizon evidence",
    question: "Can every tool call, crash recovery, and policy decision be traced across the run?",
    detail:
      "A final text answer hides partial failures and duplicate mutations. ATIF v2.0 trajectories paired with WAL state preserve ground truth.",
    caughtInPractice: "silent double-writes after exit 137 · lost tool-call context",
  },
  {
    index: "04",
    title: "Reproducible acceptance",
    question: "Will the exact same artifact bytes, policy revision, and sandbox justify the verdict later?",
    detail:
      "Verifiable work separates recording an execution trace from asserting acceptance, linking delayed rewards back to immutable runs.",
    caughtInPractice: "mutable policy drift mid-task · unversioned grader specs",
  },
];

export const WRITING_AND_RESEARCH: WritingItem[] = [
  {
    date: "Dec 2026",
    kind: "Technical Deep Dive",
    badge: "Reposted by Harrison Chase",
    title: "What happens when you kill -9 a persistent AI agent mid-action",
    summary:
      "An engineering audit of sibling tool crashes, per-tool Write-Ahead Logging (WAL), why no runtime can fake distributed 2PC across third-party APIs, and live crash testing against PostgreSQL, Redis, and external MCP servers.",
    meta: "Substack & Medium · Reposted by Harrison Chase (LangChain)",
    primaryHref:
      "https://abiorhtech.substack.com/p/what-happens-when-you-kill-9-a-persistent",
    primaryLabel: "Read on Substack",
    secondaryLinks: [
      {
        label: "Medium mirror",
        href: "https://medium.com/@abiolaadedayo1993/what-happens-when-you-kill-9-a-persistent-agent-mid-action-bbde497a2ae4",
      },
      {
        label: "ATIF v2.0 Ecosystem PR #49 (open)",
        href: "https://github.com/harbor-framework/atif/pull/49",
      },
    ],
  },
  {
    date: "Oct 2026",
    kind: "Conference Talk",
    badge: "SysConf 2026",
    title: "Governed Contribution Infrastructure for Human Agent Work",
    summary:
      "Walked through Workstream's end-to-end architecture by tracing a single task from locked project rules and claim through PRE/POST microVM checks, reviewer revision cycles, and acceptance into permanent ContributionRecord facts.",
    meta: "SysDsgn Institute · SysConf 2026",
    primaryHref: "https://youtu.be/1Y1q_zqmRu4",
    primaryLabel: "Watch talk",
  },
  {
    date: "2026",
    kind: "Research Paper",
    badge: "Zenodo DOI",
    title: "Policy-Constrained Financial Execution for Autonomous Agents",
    summary:
      "A formal architecture for separating an autonomous agent's ability to request payment from the authority to move money, enforced through deterministic policy checks, simulation, idempotent execution, and immutable evidence.",
    meta: "DOI 10.5281/zenodo.20487323",
    primaryHref: "https://doi.org/10.5281/zenodo.20487323",
    primaryLabel: "Read paper",
  },
  {
    date: "Jan 2026",
    kind: "Hackathon Win",
    badge: "1st Place · Google Gemini Challenge",
    title: "OmniAgentPay → OmniClaw (Policy-Controlled Agent Payments)",
    summary:
      "Won 1st place in the Google Gemini Challenge at the Agentic Commerce on Arc Hackathon with OmniAgentPay, later evolved into OmniClaw Core (buyer-side payment intents, policy gates, idempotent execution) and a hosted x402 seller settlement facilitator.",
    meta: "Agentic Commerce on Arc · Also Idea Award, CRISP Challenge (Dec 2025)",
    primaryHref: "https://github.com/omnuron/omniclaw",
    primaryLabel: "OmniClaw Core",
    secondaryLinks: [
      {
        label: "Hosted Facilitator",
        href: "https://github.com/omnuron/omniclaw-hosted-facilitator",
      },
    ],
  },
];

export const STACK_GROUPS = [
  {
    category: "Primary (Production)",
    items: "Python, Go, Rust, SQL, Bash",
  },
  {
    category: "Evaluation & Auditing",
    items: "TypeScript, C, C++, pytest, Harbor 0.31+, RLVR Executable Verifiers",
  },
  {
    category: "AI Agents & Sandboxing",
    items: "LLM Agents, Tool Use / Function Calling, Model Context Protocol (MCP), ATIF v2.0 Trajectories, Monty, Smol microVM, E2B, Modal, RAG",
  },
  {
    category: "Backend, Data & Observability",
    items: "Durable Execution (WAL), FastAPI, SQLAlchemy 2.x, asyncio, Django REST, REST APIs, WebSockets, PostgreSQL, SQLite, Redis Streams, MongoDB, RabbitMQ, Celery, S3 / MinIO, Docker, Docker Swarm, Linux, AWS (VPC / IAM), Prometheus, Grafana, CI/CD",
  },
] as const;

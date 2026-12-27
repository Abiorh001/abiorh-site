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
  location: "Nigeria (UTC+1)",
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
    "A Python runtime that keeps agent runs recoverable, microVM-isolated checks for submitted work, ATIF v2.0 trajectories, and executable LLM evaluations. Focused on what survives a crash, what authority bounds a tool call, and what evidence proves the outcome.",
} as const;

export const SYSTEMS: SystemSpec[] = [
  {
    id: "omnicoreagent",
    name: "OmniCoreAgent",
    category: "Durable AI Agent Runtime · PyPI · Open Source",
    status: "v0.8.0 · PyPI",
    summary:
      "An open-source Python agent runtime for long-running work and trajectory capture. It combines a per-tool Write-Ahead Log (WAL) for recovery after a mid-action SIGKILL, cost and token budgets checked before each model call, policy approvals, sandboxed code execution (Monty, Docker, E2B, Modal), Redis Streams events, and native ATIF v2.0 output for Harbor 0.31+.",
    invariants: [
      "With a durable store (PostgreSQL, SQLite, Redis, or MongoDB), each tool call is logged before it runs. When the runtime resumes a crashed run, it doesn't repeat an interrupted non-idempotent call on its own: it tells the model the outcome is unknown and to check first. If the model asks again, an approval rule puts that second attempt in front of a person.",
      "The ATIF v2.0 exporter is built on the official atif SDK. It links a resumed run to the crashed one (parent_reason='continuation'), adds tool calls that only the WAL recorded, and appends delayed record_outcome() rows without changing the original trajectory.",
      "A test that runs in CI (test_complete_mediation.py) fails if the library starts a process or opens a raw socket anywhere outside a reviewed list.",
    ],
    metrics: [
      {
        label: "Failure Testing",
        value: "69 findings",
        detail: "A numbered public log of what broke, most with the fix, mainly from a live repo steward, a load-tested support desk, and Harbor trials",
        href: "https://github.com/omnirexflora-labs/omnicoreagent/blob/main/engineering/validation/production-proving.md",
        verified: true,
      },
      {
        label: "Budget Under Contention",
        value: "600 charges",
        detail: "From two processes on one Postgres budget; every one landed once",
        href: "https://github.com/omnirexflora-labs/omnicoreagent/blob/main/engineering/validation/production-proving.md",
        verified: true,
      },
      {
        label: "Crash After Approved Payment",
        value: "Paid once, 20 / 20",
        detail: "With an approval rule. With no rule, a model that asks again pays twice (10 / 10)",
        href: "https://github.com/omnirexflora-labs/omnicoreagent/blob/main/benchmarks/crash_after_approval.py",
        verified: true,
      },
      {
        label: "Terminal-Bench 2.0",
        value: "9 / 10 tasks",
        detail: "One run per task on a 10-task subset: same score as Harbor's Terminus-2 with the same model, at about 1.3¢ more per task",
        href: "https://github.com/omnirexflora-labs/omnicoreagent/tree/main/benchmarks/terminal-bench",
        verified: true,
      },
    ],
    installCommand: 'pip install "omnicoreagent[harbor]==0.8.0"',
    artifactTitle: "Proving log: what the Hetzner steward broke",
    artifactCaption:
      "Real defects exposed against live Postgres, Redis, E2B, and GitHub MCP (apps/steward/).",
    provingHighlights: [
      {
        incident: "Stale lease fencing under event-loop stall",
        fix: "The heartbeat that finds the lease gone now stops the agent, so a worker that lost its lease no longer runs on to completion.",
      },
      {
        incident: "Dead-process Redis lock bricking container restarts",
        fix: "Cut the lock lease from 5 minutes to 30 seconds, then rewrote the task store so that it needs no store-wide lock.",
      },
      {
        incident: "Budget charges lost when two processes raced",
        fix: "A charge that loses the race now waits its turn; 600 charges from 2 processes on one Postgres budget each landed once.",
      },
      {
        incident: "Killed E2B sandbox misreported as slow command",
        fix: "The runtime now asks whether the sandbox is alive, opens a fresh one, tells the model, and records lost: true in the trace.",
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
    status: "MVP · AGPLv3",
    summary:
      "A shared protocol for governed work by humans, AI agents, or both, and the software that enforces it, built at Flow Research. Workstream turns locked project policies, immutable ZIP submissions in S3/MinIO, checks run in Smol microVMs, and authorized review into permanent ContributionRecord facts. It is an MVP: full end-to-end testing is planned for January 2027.",
    invariants: [
      "Two-stage PRE/POST checking: pinned PRE intake gates validate ZIP safety and bounds before commit; failed packages return actionable errors without creating an immutable Submission.",
      "Durable Celery workers send project-owned POST checker images to a Rust service that runs them in Smol microVMs. Policies are locked, so later changes don't alter work in progress; a task can pick up the current policy only when it goes back for revision.",
      "One interface for people and agents: a 164-command Go CLI with a TUI, and an authenticated MCP server with 164 tools in 17 modules and single-use upload authorizations of up to 500 MiB.",
    ],
    metrics: [
      {
        label: "Checker Engine",
        value: "Smol microVM",
        detail: "Rust service that runs digest-pinned PRE and POST images in microVMs",
        href: "https://github.com/Flow-Research/workstream/tree/main/external_checkers",
        verified: true,
      },
      {
        label: "Go CLI + TUI",
        value: "164 cmds",
        detail: "Released for Linux, macOS, and Windows, with an interactive TUI",
        href: "https://github.com/Flow-Research/workstream/tree/main/cli",
        verified: true,
      },
      {
        label: "MCP Server",
        value: "17 modules",
        detail: "164 tools + single-use upload authorizations of up to 500 MiB",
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
      "Enforced by the FastAPI backend, Celery workers, and Rust checker service; used through the API, Go CLI, or MCP server.",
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
        detail: "Celery workers send project POST checker images to the Rust service, which runs them in Smol microVMs.",
      },
      {
        step: 4,
        name: "Accepted Record",
        detail: "Reviewer acceptance, or automatic acceptance where the policy allows it, writes a permanent ContributionRecord.",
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
    engagement: "Volunteer Open-Source Lead",
    period: "Jun 2026 – Present",
    location: "Remote (Global)",
    domain: "Governed Work Protocol · Distributed Systems",
    headline: "Designed and lead the protocol and platform for governed human and agent contributions.",
    summary:
      "I own the architecture, review, and merges, and direct coding agents for the implementation, including the Go and Rust parts. The system covers a FastAPI + SQLAlchemy 2.x async API, Celery workers, a Rust checker service, a Finance module (payouts in test mode), a Go CLI, and an MCP server. It is an MVP, with full end-to-end testing planned for January 2027.",
    highlights: [
      {
        lead: "Two-stage verification:",
        text: "Pinned PRE checks reject malformed ZIP packages before a submission exists, then Celery workers have project POST checker images run in Smol microVMs under the locked policy.",
      },
      {
        lead: "Immutable artifact and verdict separation:",
        text: "Designed content-addressed submissions in S3/MinIO and one FinalAcceptance step (human review or policy-configured automatic acceptance) that writes permanent ContributionRecord facts, which Finance can read but not change.",
      },
      {
        lead: "One interface for people and agents:",
        text: "A 164-command Go CLI released for Linux, macOS, and Windows, and an MCP server with 164 tools in 17 modules, both built with coding agents.",
      },
    ],
    stack: ["Python", "FastAPI", "Celery", "PostgreSQL", "MCP", "Go and Rust (with coding agents)"],
    featured: true,
    compactOutcome: "Designed and lead a governed contribution platform (FastAPI, Celery, MCP; Go and Rust parts built with coding agents).",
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
      "Design and audit multi-step, containerized evaluation tasks spanning terminal-based software engineering (using the public Terminal-Bench benchmark), long-horizon coding, ML research reproduction, STEM, and physical engineering (manufacturing and structural analysis) for post-training RLVR pipelines. Focused on solvability, pinned environments, grader robustness, and resistance to reward hacking.",
    highlights: [
      {
        lead: "1,000+ technical benchmark reviews:",
        text: "Audited polyglot specifications, reference solutions, and pytest/Bash verifiers across Python, Rust, Go, C/C++, TypeScript, and Bash, catching flaky timing dependencies and shortcut exploits.",
      },
      {
        lead: "70–80% acceptance across 150–200 authored tasks:",
        text: "Built pinned Docker environments and deterministic executable verifiers for Harbor-compatible RLVR rollouts.",
      },
      {
        lead: "Multi-turn trajectory analysis:",
        text: "Conducted pairwise frontier-model evaluations tracing failure modes across repeated execution runs back to contract gaps, grader leaks, or tool-use collapse.",
      },
    ],
    stack: ["Harbor", "Docker", "pytest", "RLVR Verifiers", "Trajectory Analysis"],
    featured: true,
    compactOutcome: "1,000+ technical benchmark reviews; 70–80% acceptance on 150–200 authored RLVR tasks.",
  },
  {
    org: "Santry Technologies",
    role: "AI Engineer",
    engagement: "Contract",
    period: "Aug 2025 – Mar 2026",
    location: "Remote (Hong Kong)",
    domain: "Multimodal AI & Backend",
    headline: "Built multimodal vision/NLP recognition APIs and background workers for a product in development.",
    summary:
      "Engineered food recognition, inventory extraction, and asynchronous recommendation REST APIs running on Django, FastAPI, Celery, Redis, PostgreSQL, Docker, Nginx, and Prometheus/Grafana observability.",
    highlights: [
      {
        lead: "Multimodal recognition pipelines:",
        text: "Built vision + NLP pipelines for food recognition and inventory extraction.",
      },
      {
        lead: "Async recommendation workers:",
        text: "Built Celery/Redis background pipelines for recommendations, with Prometheus/Grafana monitoring.",
      },
    ],
    stack: ["FastAPI", "Django", "Celery", "Redis", "PostgreSQL", "Prometheus", "Grafana"],
    featured: false,
    compactOutcome: "Multimodal vision/NLP REST APIs and Celery/Redis recommendation workers (pre-launch).",
  },
  {
    org: "GridFlow",
    role: "Backend Infrastructure Engineer",
    engagement: "Full-Time · Remote",
    period: "Nov 2023 – Jun 2025",
    location: "Remote (Kowloon, Hong Kong)",
    domain: "Real-Time EV Charging Control Plane",
    headline: "Built the real-time OCPP backend control plane for an EV charging product, before launch.",
    summary:
      "Owned backend microservices, persistent WebSocket protocol handling, transaction-heavy metering schemas, and containerized releases for an EV charging platform during its pre-launch development.",
    highlights: [
      {
        lead: "Real-time OCPP microservices:",
        text: "Built FastAPI and Django REST services handling charger WebSocket connections with RabbitMQ/Celery event-driven workers.",
      },
      {
        lead: "Deployment migration:",
        text: "Migrated Docker Compose deployments to Docker Swarm with GitHub Actions CI/CD, which gave the team rolling updates and 40% faster releases before launch.",
      },
    ],
    stack: ["Python", "FastAPI", "Django REST", "OCPP", "WebSockets", "RabbitMQ", "Docker Swarm"],
    featured: false,
    compactOutcome: "Pre-launch OCPP WebSocket control plane; Docker Swarm + CI/CD migration (40% faster releases).",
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
        text: "Built async claims automation and retrieval pipelines over SNOMED, ICD-10, and biomedical corpora.",
      },
      {
        lead: "AWS containerized infrastructure:",
        text: "Managed Dockerized AWS services (VPC, IAM, autoscaling) with automated GitHub Actions CI/CD.",
      },
    ],
    stack: ["Python", "LLM Routing", "RAG", "SNOMED / ICD-10", "AWS (VPC / IAM)", "Docker"],
    featured: false,
    compactOutcome: "Multi-model LLM biotech analyst & SNOMED/ICD-10 RAG on AWS.",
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
      "Hardened graders test real side effects, boundary conditions, and negative cases, so faking the output is not enough to pass.",
    caughtInPractice: "stdout-only grader bypass · timing-dependent flaky tests",
  },
  {
    index: "03",
    title: "Long-horizon evidence",
    question: "Can every tool call, crash recovery, and policy decision be traced across the run?",
    detail:
      "A final text answer hides partial failures and duplicate mutations. ATIF v2.0 trajectories paired with WAL state show what ran and what is still unknown.",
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
    badge: "X post reposted by Harrison Chase",
    title: "What Happens When You kill -9 a Persistent Agent Mid-Action",
    summary:
      "How a crash in the middle of a batch of tool calls charged a test card twice, how per-tool Write-Ahead Logging (WAL) stopped the runtime from repeating it on resume, and why no agent runtime can do a distributed two-phase commit across third-party APIs.",
    meta: "Substack & Medium · My X post on persistent agents was reposted by Harrison Chase (LangChain)",
    primaryHref:
      "https://abiorhtech.substack.com/p/what-happens-when-you-kill-9-a-persistent",
    primaryLabel: "Read on Substack",
    secondaryLinks: [
      {
        label: "Medium mirror",
        href: "https://medium.com/@abiolaadedayo1993/what-happens-when-you-kill-9-a-persistent-agent-mid-action-bbde497a2ae4",
      },
      {
        label: "ATIF docs PR #49 (open)",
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
      "Walked through Workstream's end-to-end architecture by tracing a single task from locked project rules and claim through pre- and post-submission checks, review and revision, and acceptance into permanent ContributionRecord facts.",
    meta: "SysDsgn Institute · SysConf 2026",
    primaryHref: "https://youtu.be/1Y1q_zqmRu4",
    primaryLabel: "Watch talk",
  },
  {
    date: "Jun 2026",
    kind: "Preprint",
    badge: "Zenodo DOI",
    title: "Policy-Constrained Financial Execution for Autonomous Agents",
    summary:
      "A buyer-side control model that separates an agent's ability to request a payment from the authority to make it, using operator-defined policy checks, budget reservation, deterministic retry identity, and local audit reconstruction. OmniClaw is the implementation.",
    meta: "DOI 10.5281/zenodo.20487323",
    primaryHref: "https://doi.org/10.5281/zenodo.20487323",
    primaryLabel: "Read paper",
  },
  {
    date: "Jan 2026",
    kind: "Hackathon Win",
    badge: "1st Place · Google Track",
    title: "OmniAgentPay → OmniClaw (Policy-Controlled Agent Payments)",
    summary:
      "OmniAgentPay took 1st place in the Google track of the Agentic Commerce on Arc hackathon. It later became OmniClaw Core (buyer-side payment intents, policy checks, idempotency) and a hosted x402 settlement service for sellers, now in private alpha.",
    meta: "Agentic Commerce on Arc hackathon",
    primaryHref: "https://github.com/omnuron/omniclaw",
    primaryLabel: "OmniClaw Core",
    secondaryLinks: [
      {
        label: "Winners recap",
        href: "https://community.arc.io/public/clubs/arc-studio-dofua/blogs/the-new-era-of-agentic-commerce-highlights-from-the-arc-hackathon",
      },
      {
        label: "Hosted Facilitator",
        href: "https://github.com/omnuron/omniclaw-hosted-facilitator",
      },
    ],
  },
];

export const STACK_GROUPS = [
  {
    category: "Professional",
    items: "Python (3+ years)",
  },
  {
    category: "Used regularly",
    items: "Bash",
  },
  {
    category: "Also used, with coding agents",
    items: "Go, Rust, TypeScript, SQL",
  },
  {
    category: "Evaluation & Auditing",
    items: "pytest, Harbor 0.31+, RLVR Executable Verifiers; task reviews that include C and C++",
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

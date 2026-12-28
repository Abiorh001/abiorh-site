// Every fact on the site and the resume lives in this file or in
// src/app/resume/page.tsx. Each number here has a public source, a run on
// Abiola's own machine, or Abiola's own word for it. Don't add one without.

export const PROFILE = {
  name: "Abiola Adeshina",
  fullName: "Abiola Adedayo Adeshina",
  email: "abiolaadeshinaadedayo@gmail.com",
  resumePdf: "/Abiola-Adeshina-Resume.pdf",
  github: "https://github.com/Abiorh001",
  linkedin: "https://www.linkedin.com/in/abiola-a-06b66a1a4/",
  x: "https://x.com/abiorhmangana",
} as const;

export const OMNICOREAGENT = {
  repo: "https://github.com/omnirexflora-labs/omnicoreagent",
  pypi: "https://pypi.org/project/omnicoreagent/",
  crashTest:
    "https://github.com/omnirexflora-labs/omnicoreagent/blob/main/benchmarks/crash_after_approval.py",
  provingLog:
    "https://github.com/omnirexflora-labs/omnicoreagent/blob/main/engineering/validation/production-proving.md",
  terminalBench:
    "https://github.com/omnirexflora-labs/omnicoreagent/tree/main/benchmarks/terminal-bench",
  does: [
    {
      what: "Durable runs.",
      how: "Every tool call is written down before it runs. With that log in PostgreSQL, SQLite, Redis or MongoDB, a run can pause, resume, or carry on in another process after a crash.",
    },
    {
      what: "Policies.",
      how: "You set the rules, and each tool call is allowed, blocked, or put to a person first.",
    },
    {
      what: "Budgets.",
      how: "Limits in dollars, tokens, calls and sandbox time, checked before every model call.",
    },
    {
      what: "Sandboxes.",
      how: "Commands run in Docker, E2B, Modal, Daytona or Vercel, with the network off by default, and code the model writes runs in Monty.",
    },
    {
      what: "Tools and MCP.",
      how: "Python functions and MCP servers sit in one catalog.",
    },
    {
      what: "Teams of agents.",
      how: "A run can hand work to sub-agents, and background agents start on a schedule or an event.",
    },
    {
      what: "Memory and context.",
      how: "Agents keep session memory, and large tool results are moved out of the prompt.",
    },
    {
      what: "A full record.",
      how: "Every run is traced, and exports to OpenTelemetry, LangSmith or ATIF for debugging, evaluation and training.",
    },
  ],
  findings: [
    {
      broke: "A worker lost its claim on a job and kept working anyway.",
      fix: "Its heartbeat had stalled, so the claim ran out. Now the heartbeat that finds the claim gone stops the agent.",
    },
    {
      broke: "A dead process left its lock behind, and the server couldn’t restart.",
      fix: "I cut the lock from five minutes to 30 seconds. Later the task store was rewritten so that it needs no store-wide lock at all.",
    },
    {
      broke: "At 100 users, 46 runs failed on one shared budget.",
      fix: "Their changes to it were colliding. I made each change a single guarded step in the database, and the last test finished every run it let in.",
    },
    {
      broke: "A sandbox was killed, and it looked like a slow command.",
      fix: "With Docker and E2B, the runtime now asks whether the sandbox is still alive. If it isn’t, it opens a new one and tells the model.",
    },
  ],
} as const;

// The kitchen app Abiola built on OmniCoreAgent. They may have changed it since.
export const SANTRY = "https://apps.apple.com/app/id6754903453";

export const WORKSTREAM = {
  repo: "https://github.com/Flow-Research/workstream",
  cli: "https://github.com/Flow-Research/workstream/blob/main/docs/cli_command_reference.md",
  talk: "https://youtu.be/1Y1q_zqmRu4",
  talkId: "1Y1q_zqmRu4",
  talkTitle: "Governed Contribution Infrastructure for Human Agent Work",
} as const;

export const TASK_CRAFT = [
  {
    what: "I make the grader redo the work.",
    how: "It recalculates the result from what the agent actually made, then checks the agent’s own numbers against that. Nothing is taken on trust.",
  },
  {
    what: "I try to cheat my own tests.",
    how: "The right keywords alone shouldn’t pass, and honest work done in an unusual way shouldn’t fail. If a list of random words can get through, I rebuild the check around numbers the grader can recalculate.",
  },
  {
    what: "I tune for real difficulty.",
    how: "I read the model’s steps to see whether it failed at the problem or at my wording. If it was my wording, I fix the task.",
  },
  {
    what: "I check that it holds up.",
    how: "Everything the task needs is in it, versions are pinned, and the same work should get the same verdict later.",
  },
] as const;

export const WRITING = [
  {
    date: "Dec 2026",
    kind: "Article",
    title: "What Happens When You kill -9 a Persistent Agent Mid-Action",
    href: "https://abiorhtech.substack.com/p/what-happens-when-you-kill-9-a-persistent",
    text: "How a crash made an agent do the same thing twice, how logging each tool call stopped the runtime from repeating it on resume, and why no agent runtime can promise a clean commit across somebody else’s API. My X post on persistent agents was reposted by Harrison Chase of LangChain.",
    more: [
      {
        label: "The same article on Medium",
        href: "https://medium.com/@abiolaadedayo1993/what-happens-when-you-kill-9-a-persistent-agent-mid-action-bbde497a2ae4",
      },
      {
        label: "My open docs pull request on ATIF",
        href: "https://github.com/harbor-framework/atif/pull/49",
      },
    ],
  },
  {
    date: "Jun 2026",
    kind: "Preprint",
    title: "Policy-Constrained Financial Execution for Autonomous Agents",
    href: "https://doi.org/10.5281/zenodo.20487323",
    text: "An agent may ask to pay. That shouldn’t mean it’s allowed to. The paper keeps the two apart with rules set by the operator, a reserved budget, safe retries and a local audit trail. OmniClaw, from Omnuron AI, is the implementation.",
    more: [],
  },
  {
    date: "Jan 2026",
    kind: "Hackathon",
    title: "First place, Google track, Agentic Commerce on Arc",
    href: "https://community.arc.io/public/clubs/arc-studio-dofua/blogs/the-new-era-of-agentic-commerce-highlights-from-the-arc-hackathon",
    text: "Won with OmniAgentPay, which later became OmniClaw at Omnuron AI: payment rules for agents that buy, and a hosted x402 settlement service for sellers, now in private alpha. The event brought together more than 1,200 developers.",
    more: [
      { label: "OmniClaw on GitHub", href: "https://github.com/omnuron/omniclaw" },
      {
        label: "The hosted service",
        href: "https://github.com/omnuron/omniclaw-hosted-facilitator",
      },
    ],
  },
] as const;

export const JOBS = [
  {
    when: "Mar 2025 to now",
    org: "OmniRexflora Labs",
    role: "Founder. Creator and maintainer of OmniCoreAgent (open source)",
    text: "I designed the runtime, I maintain it, and I test it by breaking it, then publish what I find and how I fixed it.",
  },
  {
    when: "Sep 2025 to now",
    org: "Snorkel AI",
    role: "AI evaluation contributor and technical reviewer (independent contractor)",
    text: "Project-based work through the Snorkel Expert Community. I author and review complete evaluation tasks for AI agents, from the Docker environment and the reference solution to the verifiers that score the work: Terminal-Bench-style terminal tasks, machine learning, STEM and physical engineering.",
  },
  {
    when: "Jun 2026 to now",
    org: "Flow Research",
    role: "Engineering lead, Workstream (volunteer)",
    text: "I designed Workstream from scratch, and I lead the architecture, the reviews and the merges.",
  },
  {
    when: "Aug 2025 to Mar 2026",
    org: "Santry Technologies",
    role: "AI engineer (contract)",
    text: "Built the APIs that recognise food from pictures and text and track the inventory, with recommendation jobs running in the background. I built them on OmniCoreAgent, my open-source runtime. The app is now on the App Store. FastAPI, Django, Celery, Redis, PostgreSQL.",
    link: { label: "Santry on the App Store", href: SANTRY },
  },
  {
    when: "Feb 2024 to Apr 2025",
    org: "Contraview",
    role: "Backend AI systems engineer (contract)",
    text: "Led the backend of a biotech research and claims tool on AWS: routing between several language models, and retrieval (RAG) over SNOMED, ICD-10 and biomedical texts.",
  },
  {
    when: "Nov 2023 to Jun 2025",
    org: "GridFlow",
    role: "Backend infrastructure engineer (full-time)",
    text: "Built the real-time services that control EV chargers over WebSockets (OCPP). The product was still pre-launch at the time. Rebuilt deployment on Docker Swarm with rolling updates and GitHub Actions, and made releases 40% faster.",
  },
] as const;

export const TOOLS = [
  {
    what: "What I use most",
    items:
      "Python, professionally for 3+ years, and Bash. FastAPI, SQLAlchemy, asyncio, Django REST, Celery, pytest, PostgreSQL, SQLite, Redis Streams, MongoDB, RabbitMQ, Docker, Docker Swarm, Linux, AWS, GitHub Actions, Prometheus and Grafana.",
  },
  {
    what: "For agents",
    items:
      "Model Context Protocol, tool calling, durable runs, policies and approvals, Harbor, ATIF, OpenTelemetry, retrieval, and sandboxes: Docker, E2B, Modal, Monty and Smol microVM.",
  },
  {
    what: "Directing coding agents",
    items:
      "Go, Rust and TypeScript. I own the design and the review.",
  },
] as const;

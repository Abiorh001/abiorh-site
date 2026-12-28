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

// The kitchen app Abiola built on OmniCoreAgent. They may have changed it since.
export const SANTRY = "https://apps.apple.com/app/id6754903453";

export const OMNICOREAGENT = {
  repo: "https://github.com/omnirexflora-labs/omnicoreagent",
  pypi: "https://pypi.org/project/omnicoreagent/",
  crashTest:
    "https://github.com/omnirexflora-labs/omnicoreagent/blob/main/benchmarks/crash_after_approval.py",
  provingLog:
    "https://github.com/omnirexflora-labs/omnicoreagent/blob/main/engineering/validation/production-proving.md",
  results:
    "https://github.com/omnirexflora-labs/omnicoreagent/blob/main/engineering/architecture/production-readiness-plan.md#p7-the-final-measurement-2026-10-08",
  realRun: "https://github.com/omnirexflora-labs/omnicoreagent/pull/252",
  terminalBench:
    "https://github.com/omnirexflora-labs/omnicoreagent/tree/main/benchmarks/terminal-bench",
  steward: "https://github.com/omnirexflora-labs/omnicoreagent/tree/main/apps/steward",
  // What a persistent agent needs. Sources: docs/core-concepts/background-agents,
  // durable-runs, workspace-memory and docs/how-to-guides/outcomes-and-training.
  stays: [
    {
      what: "It wakes up by itself.",
      how: "On a schedule, at a set time, or when an event arrives. If it was down when a job was due, it runs the job when it’s back.",
    },
    {
      what: "It survives a restart.",
      how: "Connect a database, and its progress is saved there step by step. If the server dies, another worker carries on from the last saved step.",
    },
    {
      what: "You can talk to it while it works.",
      how: "Send it a message and it reads it at its next step. Or stop it there, and resume it later.",
    },
    {
      what: "It can wait for you.",
      how: "When it needs a person’s approval or more budget, it pauses and lets go of its worker. The answer can come hours later.",
    },
    {
      what: "It can learn, and you approve what it learns.",
      how: "Turn this on and it goes over its own runs at night, starting with what failed and what you corrected. It suggests changes to its memory, and by default a person approves them first.",
    },
    {
      what: "Its results can come in later.",
      how: "A pull request may be merged days after the run ended. You can add that result to the run that earned it, and use it for evaluation or training.",
    },
  ],
  builds: [
    {
      what: "A vertical AI application.",
      how: "A product for one field, with its own tools and rules. During a contract, I built the food recognition and inventory APIs of a kitchen app this way.",
      link: { label: "See Santry on the App Store", href: SANTRY },
    },
    {
      what: "An assistant people talk to.",
      how: "The repo has a support desk as an example, where every refund waits for a person’s yes. It’s the app I run my failure tests on.",
      link: {
        label: "See the support desk",
        href: "https://github.com/omnirexflora-labs/omnicoreagent/tree/main/apps/support_desk",
      },
    },
    {
      what: "An agent for one job in a terminal.",
      how: "Give it an instruction from the command line or in CI. It does the job, saves the record of every step and exits. That’s how it ran on Terminal-Bench.",
    },
    {
      what: "A persistent agent.",
      how: "One that keeps a standing job and wakes up by itself to do it. More on that below.",
    },
  ],
  does: [
    {
      what: "Durable runs.",
      how: "Connect a database and every step is saved there. A run can pause, resume, or carry on in another process after a crash.",
    },
    {
      what: "Memory.",
      how: "Conversations can be kept in PostgreSQL, SQLite, Redis or MongoDB. Large results are moved out of the prompt, so long jobs still fit.",
    },
    {
      what: "Policies.",
      how: "You set the rules, and each tool call is allowed, blocked, or sent to a person first. The person can also correct the call before it runs.",
    },
    {
      what: "Budgets.",
      how: "Limits in dollars, tokens, calls and sandbox time. Spending is checked before the agent calls the model.",
    },
    {
      what: "Sandboxes.",
      how: "Commands run in Docker, E2B, Modal, Daytona or Vercel, with the network off by default. A hosted sandbox is tested from inside, and refused if it can still reach the internet.",
    },
    {
      what: "Code mode.",
      how: "The model can write one short program that calls your tools, instead of calling them one at a time. Each call inside it is still checked against your policy.",
    },
    {
      what: "Teams of agents.",
      how: "A run can hand parts of the job to sub-agents. They share its budget, and each can have its own model, tools and tighter rules.",
    },
    {
      what: "A full record.",
      how: "Every run is traced, and you can export the trace to OpenTelemetry, LangSmith or ATIF for debugging, evaluation and training.",
    },
  ],
  findings: [
    {
      broke: "A worker lost its claim on a job and kept working anyway.",
      fix: "Its heartbeat had stalled, so the claim ran out. Now, when the heartbeat finds that the claim is gone, it stops the agent.",
    },
    {
      broke: "An agent came back from a pause and pushed a damaged file.",
      fix: "My privacy filter had blanked out an email address in the agent’s own memory, and the blank went into the file. Now memory is kept as written, unless you ask for it to be filtered.",
    },
    {
      broke: "At 100 users, 46 runs failed on one shared budget.",
      fix: "Their changes to it were colliding. I made each change a single guarded step in the database. The last test finished every run it let in.",
    },
    {
      broke: "A sandbox was killed, and it looked like a slow command.",
      fix: "With Docker and E2B, the runtime now asks whether the sandbox is still alive. If it isn’t, it opens a new one and tells the model.",
    },
  ],
} as const;

export const WORKSTREAM = {
  repo: "https://github.com/Flow-Research/workstream",
  cli: "https://github.com/Flow-Research/workstream/blob/main/docs/cli_command_reference.md",
  example: "https://github.com/Flow-Research/garden/pull/287",
  // Sources: README, docs/workstream_reference.md, docs/roadmap_status.md, and the
  // hosted drills of 6 November, 5 December and 15 December 2026 in the repo.
  trust: [
    {
      what: "The rules can’t move under you.",
      how: "Each project’s rules are locked before the work starts, and every version handed in is judged by the rules it was made under. A later change to the rules never reaches back.",
    },
    {
      what: "Broken work is stopped early.",
      how: "A first round of checks runs before anything counts as submitted. If it fails, the contributor gets the reasons and can fix it, and no reviewer’s time is spent.",
    },
    {
      what: "Checks don’t accept the work.",
      how: "A second round runs on the saved files, in isolated microVMs. The checks are plain code, and a project can use a model as a judge too. Accepting the work is a separate step: a reviewer does it, or a policy the project approved.",
    },
    {
      what: "A person answers for the work.",
      how: "Agents can do as much of it as you like. But a person claims the task and is accountable for what’s handed in, and nobody reviews their own work.",
    },
    {
      what: "Work can be sent back.",
      how: "It goes back with specific findings. The next version can’t be accepted until the blocking ones are settled, and every version stays on record.",
    },
    {
      what: "Agents can use it too.",
      how: "There’s an API, a command line tool with its own terminal screen, and an MCP server. Working through a person’s login, an agent can read the rules, claim a task and hand in the work.",
    },
  ],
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
    text: "A crash made an agent do the same thing twice. Logging each tool call stopped the runtime from repeating it on resume. I also explain what no agent runtime can promise.",
    note: "Harrison Chase of LangChain reposted my X post on persistent agents.",
    more: [
      {
        label: "The same article on Medium",
        href: "https://medium.com/@abiolaadedayo1993/what-happens-when-you-kill-9-a-persistent-agent-mid-action-bbde497a2ae4",
      },
    ],
  },
  {
    date: "Jun 2026",
    kind: "Preprint",
    title: "Policy-Constrained Financial Execution for Autonomous Agents",
    href: "https://doi.org/10.5281/zenodo.20487323",
    text: "Asking to spend money and being allowed to spend it should be two separate things. The paper keeps them apart with rules set by the operator, a reserved budget, safe retries and a local audit trail. The implementation is OmniClaw, which I built at Omnuron AI.",
    more: [],
  },
  {
    date: "Jan 2026",
    kind: "Hackathon",
    title: "First place, Google track, Agentic Commerce on Arc",
    href: "https://community.arc.io/public/clubs/arc-studio-dofua/blogs/the-new-era-of-agentic-commerce-highlights-from-the-arc-hackathon",
    text: "Won with OmniAgentPay, a set of spending rules for AI agents that later became OmniClaw. The prize was $20,000 in Google Cloud credits. More than 1,200 developers took part, with over 100 entries.",
    more: [{ label: "OmniClaw on GitHub", href: "https://github.com/omnuron/omniclaw" }],
  },
] as const;

export const JOBS = [
  {
    when: "Mar 2025 to now",
    org: "OmniRexflora Labs",
    role: "Founder. Creator and maintainer of OmniCoreAgent (open source)",
    text: "Agent infrastructure for building any kind of agent. I designed it, built most of it and maintain it.",
  },
  {
    when: "Sep 2025 to now",
    org: "Snorkel AI",
    role: "AI evaluation contributor and technical reviewer (independent contractor)",
    text: "Project-based work through the Snorkel Expert Community. I author and review complete evaluation tasks for AI agents, from the environment to the verifiers that score the work.",
  },
  {
    when: "Jun 2026 to now",
    org: "Flow Research",
    role: "Engineering lead, Workstream (volunteer)",
    text: "Governed contribution infrastructure. I designed it from scratch, and I lead the architecture, the reviews and the merges.",
  },
  {
    when: "Aug 2025 to Mar 2026",
    org: "Santry Technologies",
    role: "AI engineer (contract)",
    text: "Built the APIs that recognize food from pictures and text and track the inventory, plus recommendation jobs that run in the background, all on OmniCoreAgent. FastAPI, Django, Celery, Redis, PostgreSQL.",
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
    what: "What I use",
    items:
      "Python, professionally for 3+ years, and Bash. FastAPI, SQLAlchemy, asyncio, Django REST, Celery, pytest, PostgreSQL, SQLite, Redis Streams, MongoDB, RabbitMQ, Docker, Docker Swarm, Linux, AWS, GitHub Actions, Prometheus and Grafana.",
  },
  {
    what: "For agents",
    items:
      "Model Context Protocol, tool calling, persistent agents, durable runs, policies and approvals, Harbor, ATIF, OpenTelemetry, retrieval, and sandboxes: Docker, E2B, Modal, Monty and Smol microVM.",
  },
  {
    what: "Coding agents",
    items:
      "I direct them on OmniCoreAgent and Workstream, in Python as well as Go, Rust and TypeScript. I own the design, the review and the tests.",
  },
] as const;

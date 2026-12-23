import Image from "next/image";
import Link from "next/link";
import {
  ArrowDownRight,
  ArrowUpRight,
  Download,
  FileText,
  Mail,
} from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { CommandPalette } from "@/components/CommandPalette";
import { WalCrashSimulator } from "@/components/WalCrashSimulator";
import { SystemsInspector } from "@/components/SystemsInspector";
import { PriorExperienceAccordion } from "@/components/PriorExperienceAccordion";
import { CopyCommandButton } from "@/components/CopyCommandButton";
import {
  EVALUATION_PRINCIPLES,
  EXPERIENCE,
  PROFILE,
  STACK_GROUPS,
  WRITING_AND_RESEARCH,
} from "@/data/profile";

export default function HomePage() {
  const featuredExperience = EXPERIENCE.filter((item) => item.featured);
  const priorExperience = EXPERIENCE.filter((item) => !item.featured);

  return (
    <div id="top" className="min-h-screen bg-ground text-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to main content
      </a>

      <SiteHeader />
      <CommandPalette />

      <div className="hero-atmosphere">
        <main id="main-content" className="mx-auto max-w-6xl px-5 sm:px-8">
          {/* Hero — Confident Builder Framing + Live Interactive WAL Simulator */}
          <section className="py-10 sm:py-16 lg:py-22">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-6">
                <a
                  href="https://pypi.org/project/omnicoreagent/0.8.0/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-rule-strong bg-surface px-3 py-1 text-xs font-medium text-ink-secondary transition-colors hover:border-accent hover:text-ink"
                >
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-verified"
                  />
                  <span className="font-mono text-verified" translate="no">
                    v0.8.0
                  </span>
                  <span>OmniCoreAgent · ATIF v2.0 &amp; Harbor 0.31+</span>
                  <ArrowUpRight className="h-3 w-3 text-ink-muted" strokeWidth={1.75} aria-hidden="true" />
                </a>

                <h1 className="mt-5 text-4xl font-bold tracking-tight text-ink sm:text-5xl lg:text-[3.55rem] lg:leading-[1.04]">
                  {PROFILE.heroHeadline}
                </h1>

                <p className="mt-4 max-w-[54ch] text-base leading-relaxed text-ink-secondary sm:text-lg">
                  {PROFILE.heroSubheadline}
                </p>

                <p className="mt-3 font-mono text-xs text-ink-muted">
                  AI Agent Infrastructure &amp; Evaluation · EMEA / Global Remote (UTC+1)
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-2.5">
                  <a
                    href="#systems"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-white transition-[background-color,transform] duration-150 hover:bg-accent-hover active:scale-[0.98] sm:px-5"
                  >
                    <span>Inspect Stack</span>
                    <ArrowDownRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                  </a>
                  <Link
                    href="/resume"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-rule-strong bg-surface px-3.5 py-2.5 text-sm font-medium text-ink transition-[color,border-color,transform] duration-150 hover:border-accent hover:text-accent-ink active:scale-[0.98] sm:px-4"
                  >
                    <FileText className="h-4 w-4 text-ink-secondary" strokeWidth={1.75} aria-hidden="true" />
                    <span>Resume</span>
                  </Link>
                  <a
                    href={PROFILE.social.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-xl border border-rule bg-surface px-3.5 py-2.5 text-sm font-medium text-ink-secondary transition-colors hover:border-rule-strong hover:text-ink sm:px-4"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  </a>
                </div>

                {/* High-Signal Engineering Proof Strip (Valid HTML5 <dl>) */}
                <dl className="mt-7 grid grid-cols-3 gap-3 border-t border-rule pt-5 sm:gap-4 sm:pt-6">
                  <div>
                    <dt className="font-mono text-[11px] text-ink-muted sm:text-xs">OmniCoreAgent</dt>
                    <dd className="mt-1 font-display text-base font-bold text-ink tabular-nums sm:text-lg">
                      40+ chaos fixes
                    </dd>
                    <dd className="mt-0.5 text-[11px] text-ink-secondary tabular-nums sm:text-xs">
                      WAL · ATIF v2.0 · PyPI
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[11px] text-ink-muted sm:text-xs">Snorkel AI</dt>
                    <dd className="mt-1 font-display text-base font-bold text-ink tabular-nums sm:text-lg">
                      1,000+ reviews
                    </dd>
                    <dd className="mt-0.5 text-[11px] text-ink-secondary tabular-nums sm:text-xs">
                      70–80% · RLVR
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[11px] text-ink-muted sm:text-xs">Flow Research</dt>
                    <dd className="mt-1 font-display text-base font-bold text-ink sm:text-lg">
                      Workstream
                    </dd>
                    <dd className="mt-0.5 text-[11px] text-ink-secondary sm:text-xs">
                      Smol microVM
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Interactive Crash-Recovery Simulator */}
              <div className="lg:col-span-6">
                <WalCrashSimulator />
              </div>
            </div>
          </section>

          {/* Systems & Proof Inspector */}
          <section id="systems" className="border-t border-rule py-14 sm:py-20">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                  Open-source systems
                </h2>
                <p className="mt-2.5 max-w-[64ch] text-base leading-relaxed text-ink-secondary">
                  Two active production-grade systems spanning durable agent execution and policy-governed microVM verification. Every metric links directly to its repository proof.
                </p>
              </div>
              <a
                href={PROFILE.social.orgGithub}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-accent-ink transition-colors hover:underline underline-offset-4"
              >
                <span>OmniRexflora Labs</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </a>
            </div>

            <div className="mt-7">
              <SystemsInspector />
            </div>
          </section>

          {/* Selected Experience — Tiered Focus (Core AI Infra/Evals Expanded + Prior Accordion) */}
          <section id="experience" className="border-t border-rule py-14 sm:py-20">
            <div className="max-w-[64ch]">
              <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                Selected experience
              </h2>
              <p className="mt-2.5 text-base leading-relaxed text-ink-secondary">
                Current leadership across governed agent infrastructure and frontier LLM evaluation, built on 3+ years of remote distributed backend systems.
              </p>
            </div>

            <div className="mt-8 divide-y divide-rule border-t border-b border-rule">
              {featuredExperience.map((item) => (
                <article
                  key={item.org}
                  className="grid grid-cols-1 gap-6 py-8 lg:grid-cols-12 lg:gap-10"
                >
                  <div className="lg:col-span-4">
                    <p className="font-mono text-xs font-medium text-ink-muted tabular-nums">
                      {item.period}
                    </p>
                    <h3 className="mt-1.5 text-2xl font-bold text-ink">{item.org}</h3>
                    <p className="mt-0.5 text-sm font-semibold text-accent-ink">{item.role}</p>
                    <p className="mt-1 font-mono text-[11px] text-ink-muted">
                      {item.engagement} · {item.location}
                    </p>
                    {item.href && item.hrefLabel && (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3.5 inline-flex items-center gap-1 text-sm font-medium text-ink transition-colors hover:text-accent-ink"
                      >
                        <span>{item.hrefLabel}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                      </a>
                    )}
                  </div>

                  <div className="lg:col-span-8">
                    <p className="font-display text-xl font-semibold leading-snug text-ink">
                      {item.headline}
                    </p>
                    <p className="mt-2.5 max-w-[68ch] text-[15px] leading-relaxed text-ink-secondary">
                      {item.summary}
                    </p>

                    <ul className="mt-4 space-y-2.5">
                      {item.highlights.map((bullet) => (
                        <li
                          key={bullet.lead}
                          className="flex items-start gap-3 text-sm leading-relaxed text-ink-secondary"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                          />
                          <span>
                            <strong className="font-semibold text-ink">{bullet.lead} </strong>
                            {bullet.text}
                          </span>
                        </li>
                      ))}
                    </ul>

                    <p className="mt-4 font-mono text-xs text-ink-muted" translate="no">
                      {item.stack.join(" · ")}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            <PriorExperienceAccordion items={priorExperience} />
          </section>

          {/* Evaluation Principles — Editorial Failure-Mode Ledger */}
          <section id="evaluation" className="border-t border-rule py-14 sm:py-20">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                  Evaluation standards
                </h2>
                <p className="mt-2.5 max-w-[64ch] text-base leading-relaxed text-ink-secondary">
                  Long-horizon agents fail in ways a single final answer cannot expose. Across 1,000+ benchmark reviews and live crash audits, these four invariants decide whether a reward signal can be trusted.
                </p>
              </div>
              <div className="lg:col-span-5 lg:text-right">
                <p className="font-mono text-xs text-ink-muted">
                  A trace is evidence, not an experiment.
                </p>
              </div>
            </div>

            <ol className="mt-9 divide-y divide-rule border-t border-b border-rule">
              {EVALUATION_PRINCIPLES.map((principle) => (
                <li
                  key={principle.title}
                  className="grid grid-cols-1 gap-4 py-6 lg:grid-cols-12 lg:items-baseline lg:gap-8"
                >
                  <div className="flex items-baseline gap-3 lg:col-span-4">
                    <span className="font-mono text-xs font-medium text-accent-ink tabular-nums">
                      {principle.index}
                    </span>
                    <h3 className="text-lg font-bold text-ink">{principle.title}</h3>
                  </div>

                  <div className="lg:col-span-5">
                    <p className="font-display text-base font-semibold leading-snug text-ink">
                      {principle.question}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                      {principle.detail}
                    </p>
                  </div>

                  <div className="lg:col-span-3 lg:text-right">
                    <span className="block font-mono text-[10.5px] tracking-wider text-ink-muted uppercase">
                      Caught in practice
                    </span>
                    <span className="mt-1 block font-mono text-xs text-warn">
                      {principle.caughtInPractice}
                    </span>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          {/* Talks, Writing & Research — Reverse-Chronological, Row-Clickable */}
          <section id="writing" className="border-t border-rule py-14 sm:py-20">
            <div className="max-w-[64ch]">
              <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                Talks, writing, and research
              </h2>
              <p className="mt-2.5 text-base leading-relaxed text-ink-secondary">
                Conference talks, production crash audits, formal papers, and hackathon wins.
              </p>
            </div>

            <div className="mt-8 divide-y divide-rule border-t border-b border-rule">
              {WRITING_AND_RESEARCH.map((item) => (
                <article
                  key={item.title}
                  className="grid grid-cols-1 gap-3 py-6 lg:grid-cols-12 lg:items-start lg:gap-8"
                >
                  <div className="flex flex-wrap items-center gap-2 lg:col-span-3 lg:flex-col lg:items-start lg:gap-1.5">
                    <span className="font-mono text-xs text-ink-muted tabular-nums">
                      {item.date} · {item.kind}
                    </span>
                    {item.badge && (
                      <span className="inline-flex rounded-md bg-verified-soft px-2 py-0.5 font-mono text-[11px] font-medium text-verified">
                        {item.badge}
                      </span>
                    )}
                  </div>

                  <div className="lg:col-span-9">
                    <a
                      href={item.primaryHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-baseline gap-2 font-display text-lg font-bold text-ink transition-colors hover:text-accent-ink"
                    >
                      <span>{item.title}</span>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 translate-y-0.5 text-ink-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-ink"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    </a>
                    <p className="mt-2 max-w-[70ch] text-sm leading-relaxed text-ink-secondary">
                      {item.summary}
                    </p>
                    <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-ink-muted">
                      <span>{item.meta}</span>
                      {item.secondaryLinks?.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-0.5 text-accent-ink hover:underline underline-offset-4"
                        >
                          <span>{link.label}</span>
                          <ArrowUpRight className="h-3 w-3" strokeWidth={1.75} aria-hidden="true" />
                        </a>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* About & Portrait */}
          <section id="about" className="border-t border-rule py-14 sm:py-20">
            <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-4">
                <figure>
                  <div className="overflow-hidden rounded-2xl ring-1 ring-inset ring-rule-strong">
                    <Image
                      src="/images/abiola-portrait.jpg"
                      alt="Portrait of Abiola Adeshina"
                      width={800}
                      height={1000}
                      loading="lazy"
                      className="aspect-[4/5] w-full object-cover object-top"
                    />
                  </div>
                  <figcaption className="mt-3 flex items-center justify-between font-mono text-xs text-ink-muted">
                    <span>{PROFILE.fullName}</span>
                    <span className="whitespace-nowrap">Lagos · UTC+1</span>
                  </figcaption>
                </figure>
              </div>

              <div className="lg:col-span-8">
                <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                  About my engineering work
                </h2>

                <div className="mt-5 max-w-[66ch] space-y-4 text-base leading-relaxed text-ink-secondary">
                  <p>
                    I build the infrastructure around AI agents: crash-resilient execution loops, write-ahead recovery logs, isolated microVM checkers, policy boundaries, and executable evaluation harnesses. My foundation comes from real-time backend and distributed systems engineering across remote teams in the US and Hong Kong.
                  </p>
                  <p>
                    At Snorkel AI, I author and audit containerized benchmarks across terminal-based software engineering, ML research reproduction, STEM, and physical engineering. Completing more than 1,000 technical task reviews taught me how quickly weak verifiers and messy environments corrupt post-training RL signals.
                  </p>
                  <p>
                    That discipline shapes OmniCoreAgent and Workstream. Every system I ship treats crash recovery, explicit authority, and inspectable evidence as core runtime invariants rather than afterthoughts.
                  </p>
                </div>

                {/* Curated Technical Skills Table */}
                <div className="mt-8 border-t border-b border-rule">
                  <dl className="divide-y divide-rule">
                    {STACK_GROUPS.map((group) => (
                      <div
                        key={group.category}
                        className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-12 sm:items-baseline sm:gap-4"
                      >
                        <dt className="text-xs font-semibold text-ink sm:col-span-4">
                          {group.category}
                        </dt>
                        <dd
                          translate="no"
                          className="font-mono text-xs leading-relaxed text-ink-secondary sm:col-span-8"
                        >
                          {group.items}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>
          </section>

          {/* Contact & Availability */}
          <section className="border-t border-rule py-14 sm:py-18">
            <div className="rounded-2xl border border-rule-strong bg-surface p-7 sm:p-10">
              <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
                <div className="max-w-[60ch]">
                  <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                    Building agent runtimes, eval harnesses, or RL rollout infrastructure?
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-ink-secondary">
                    {PROFILE.availability}
                  </p>
                  <div className="mt-5 flex flex-wrap items-center gap-2.5">
                    <code
                      translate="no"
                      className="rounded-lg border border-rule bg-code-bg px-3 py-1.5 font-mono text-xs text-ink"
                    >
                      {PROFILE.email}
                    </code>
                    <CopyCommandButton
                      value={PROFILE.email}
                      label="Copy email address"
                    />
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-white transition-[background-color,transform] duration-150 hover:bg-accent-hover active:scale-[0.98]"
                  >
                    <Mail className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                    <span>Start a Conversation</span>
                  </a>
                  <a
                    href={PROFILE.resumePdfPath}
                    download="Abiola-Adeshina-Resume.pdf"
                    className="inline-flex items-center gap-2 rounded-xl border border-rule-strong bg-surface-elevated px-4 py-2.5 text-sm font-medium text-ink transition-[color,border-color,transform] duration-150 hover:border-accent hover:text-accent-ink active:scale-[0.98]"
                  >
                    <Download className="h-4 w-4 text-ink-secondary" strokeWidth={1.75} aria-hidden="true" />
                    <span>Resume PDF</span>
                  </a>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>

      <footer className="border-t border-rule bg-surface">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-5 py-8 text-sm text-ink-muted sm:flex-row sm:items-center sm:px-8">
          <div className="flex flex-col gap-0.5 sm:flex-row sm:items-center sm:gap-3">
            <span className="font-display font-semibold text-ink">{PROFILE.name}</span>
            <span className="hidden sm:inline" aria-hidden="true">/</span>
            <span>AI Agent Infrastructure &amp; Evaluation</span>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href={PROFILE.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-ink"
            >
              GitHub
            </a>
            <a
              href={PROFILE.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-ink"
            >
              LinkedIn
            </a>
            <a
              href={PROFILE.social.x}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-ink"
            >
              X
            </a>
            <Link href="/resume" className="transition-colors hover:text-ink">
              Resume
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

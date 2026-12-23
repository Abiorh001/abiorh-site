import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Download,
  FileText,
  Mail,
  MapPin,
} from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SystemsInspector } from "@/components/SystemsInspector";
import { CopyCommandButton } from "@/components/CopyCommandButton";
import {
  EVALUATION_PRINCIPLES,
  EXPERIENCE,
  PROFILE,
  STACK_GROUPS,
  WRITING_AND_RESEARCH,
} from "@/data/profile";

export default function HomePage() {
  return (
    <div id="top" className="min-h-screen bg-ground text-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to main content
      </a>

      <SiteHeader />

      <main id="main-content" className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Hero */}
        <section className="py-14 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <p className="inline-flex items-center gap-2 text-sm font-medium text-ink-secondary">
                <MapPin className="h-4 w-4 text-accent" strokeWidth={1.75} aria-hidden="true" />
                <span>{PROFILE.role} · {PROFILE.location}</span>
              </p>

              <h1 className="mt-5 text-4xl font-semibold tracking-tight text-ink sm:text-5xl lg:text-[3.5rem] lg:leading-[1.06]">
                {PROFILE.heroHeadline}
              </h1>

              <p className="mt-6 max-w-[62ch] text-base leading-relaxed text-ink-secondary sm:text-lg">
                {PROFILE.heroSubheadline}
              </p>

              <p className="mt-5 max-w-[62ch] rounded-lg border border-rule bg-surface px-4 py-3 text-sm leading-relaxed text-ink-secondary">
                <span className="font-semibold text-ink">Availability: </span>
                {PROFILE.availability}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={PROFILE.resumePdfPath}
                  download="Abiola-Adeshina-Resume.pdf"
                  className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
                >
                  <Download className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  <span>Download 1-Page Resume</span>
                </a>
                <Link
                  href="/resume"
                  className="inline-flex items-center gap-2 rounded-lg border border-rule bg-surface px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-rule-strong hover:bg-surface-subtle"
                >
                  <FileText className="h-4 w-4 text-ink-secondary" strokeWidth={1.75} aria-hidden="true" />
                  <span>Read Resume Online</span>
                </Link>
                <a
                  href={PROFILE.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-rule bg-surface px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-rule-strong hover:bg-surface-subtle"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-4 w-4 text-ink-muted" strokeWidth={1.75} aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Right Current Ledger */}
            <aside
              aria-label="Current engineering snapshot"
              className="rounded-xl border border-rule bg-surface lg:col-span-5"
            >
              <div className="flex items-center justify-between border-b border-rule px-5 py-3.5">
                <span className="text-sm font-semibold text-ink">Current engineering record</span>
                <span className="font-mono text-xs text-verified">Active · 2026</span>
              </div>
              <ul className="divide-y divide-rule">
                {PROFILE.snapshot.map((item) => (
                  <li key={item.org}>
                    <a
                      href={item.href}
                      className="block px-5 py-4 transition-colors hover:bg-surface-subtle/70"
                    >
                      <div className="flex items-baseline justify-between gap-3">
                        <span className="text-sm font-semibold text-ink">{item.org}</span>
                        <span className="text-xs text-ink-muted">{item.role}</span>
                      </div>
                      <p className="mt-1.5 font-mono text-xs text-ink-secondary tabular-nums">
                        {item.proof}
                      </p>
                    </a>
                  </li>
                ))}
              </ul>
              <div className="border-t border-rule bg-ground/60 px-5 py-3.5 text-xs leading-relaxed text-ink-secondary">
                Core standard: separate what a tool did, what the model saw, and what verifier evidence proved the outcome.
              </div>
            </aside>
          </div>
        </section>

        {/* Systems & Proof Inspector */}
        <section id="systems" className="border-t border-rule py-16 sm:py-24">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                Open-source systems
              </h2>
              <p className="mt-3 max-w-[64ch] text-base leading-relaxed text-ink-secondary">
                Four infrastructure layers covering crash-safe execution, governed work records, process supervision, and isolated memory. Select a system below to inspect its invariants, benchmark numbers, and emitted artifacts.
              </p>
            </div>
            <a
              href={PROFILE.social.orgGithub}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-accent transition-colors hover:text-accent-hover"
            >
              <span>All OmniRexflora Labs repos</span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            </a>
          </div>

          <div className="mt-8">
            <SystemsInspector />
          </div>
        </section>

        {/* Selected Experience */}
        <section id="experience" className="border-t border-rule py-16 sm:py-24">
          <div className="max-w-[64ch]">
            <h2 className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Selected experience
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink-secondary">
              Backend protocol systems, frontier coding-agent evaluation, and governed contribution infrastructure.
            </p>
          </div>

          <div className="mt-10 divide-y divide-rule border-t border-b border-rule">
            {EXPERIENCE.map((item) => (
              <article
                key={item.org}
                className="grid grid-cols-1 gap-6 py-9 lg:grid-cols-12 lg:gap-10"
              >
                <div className="lg:col-span-4">
                  <p className="font-mono text-xs font-medium text-ink-muted tabular-nums">
                    {item.period}
                  </p>
                  <h3 className="mt-1.5 text-xl font-semibold text-ink">{item.org}</h3>
                  <p className="mt-0.5 text-sm font-medium text-accent">{item.role}</p>
                  <p className="mt-2 text-xs text-ink-muted">{item.domain}</p>
                  {item.href && item.hrefLabel && (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-ink transition-colors hover:text-accent"
                    >
                      <span>{item.hrefLabel}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                    </a>
                  )}
                </div>

                <div className="lg:col-span-8">
                  <p className="text-lg font-medium leading-snug text-ink">
                    {item.headline}
                  </p>
                  <p className="mt-3 max-w-[68ch] text-[15px] leading-relaxed text-ink-secondary">
                    {item.summary}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {item.highlights.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-3 text-sm leading-relaxed text-ink-secondary"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {item.stack.map((tech) => (
                      <span
                        key={tech}
                        translate="no"
                        className="rounded-md border border-rule bg-surface px-2.5 py-1 font-mono text-xs text-ink-secondary"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Evaluation Standards */}
        <section id="evaluation" className="border-t border-rule py-16 sm:py-24">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <h2 className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                Evaluation principles
              </h2>
              <p className="mt-3 max-w-[64ch] text-base leading-relaxed text-ink-secondary">
                Long-horizon agents fail in ways a single final answer cannot reveal. Across 1,000+ benchmark reviews and runtime audits, these four questions govern whether an evaluation signal can be trusted.
              </p>
            </div>
            <div className="lg:col-span-5 lg:text-right">
              <p className="font-mono text-xs text-ink-muted">
                A trace is evidence, not an experiment.
              </p>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-rule bg-rule md:grid-cols-2">
            {EVALUATION_PRINCIPLES.map((principle) => (
              <div key={principle.title} className="bg-surface p-6 sm:p-8">
                <h3 className="text-lg font-semibold text-ink">{principle.title}</h3>
                <p className="mt-2 text-sm font-medium leading-relaxed text-accent">
                  {principle.question}
                </p>
                <p className="mt-3 max-w-[54ch] text-sm leading-relaxed text-ink-secondary">
                  {principle.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Writing, Research & Earlier Work */}
        <section id="writing" className="border-t border-rule py-16 sm:py-24">
          <div className="max-w-[64ch]">
            <h2 className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Writing, research, and ecosystem work
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink-secondary">
              Engineering audits, formal architecture papers, hackathon wins, and upstream open-source contributions.
            </p>
          </div>

          <div className="mt-10 divide-y divide-rule border-t border-b border-rule">
            {WRITING_AND_RESEARCH.map((item) => (
              <article
                key={item.title}
                className="grid grid-cols-1 gap-4 py-7 lg:grid-cols-12 lg:items-start lg:gap-8"
              >
                <div className="flex items-baseline gap-3 lg:col-span-3 lg:flex-col lg:gap-1">
                  <span className="font-mono text-xs text-ink-muted tabular-nums">
                    {item.year}
                  </span>
                  <span className="text-sm font-medium text-accent">{item.kind}</span>
                </div>

                <div className="lg:col-span-6">
                  <h3 className="text-lg font-semibold text-ink">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                    {item.summary}
                  </p>
                  <p className="mt-2.5 font-mono text-xs text-ink-muted">{item.meta}</p>
                </div>

                <div className="flex flex-wrap items-center gap-2 lg:col-span-3 lg:justify-end">
                  {item.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg border border-rule bg-surface px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:border-accent hover:text-accent"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* About & Portrait */}
        <section id="about" className="border-t border-rule py-16 sm:py-24">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <div className="overflow-hidden rounded-xl border border-rule bg-surface">
                <Image
                  src="/images/abiola-portrait.jpg"
                  alt="Portrait of Abiola Adeshina"
                  width={800}
                  height={1000}
                  loading="eager"
                  className="aspect-[4/5] w-full object-cover object-top"
                />
                <div className="flex items-center justify-between border-t border-rule px-4 py-3 text-xs">
                  <span className="font-semibold text-ink">{PROFILE.fullName}</span>
                  <span className="font-mono text-ink-muted">WAT · UTC+1</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-8">
              <h2 className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                About my engineering work
              </h2>

              <div className="mt-5 max-w-[66ch] space-y-4 text-base leading-relaxed text-ink-secondary">
                <p>
                  I build the infrastructure around AI agents: execution loops, write-ahead recovery logs, scoped memory, policy boundaries, and executable evaluation harnesses. My foundation comes from real-time backend and distributed systems engineering.
                </p>
                <p>
                  At Snorkel AI, I author and audit containerized coding and engineering benchmarks across Terminal-Bench (2.0, 2.1, 3.0), PaperBench+, and Physical Engineering. Completing more than 1,000 technical task reviews taught me how quickly weak verifiers and messy environments corrupt model training signals.
                </p>
                <p>
                  That discipline shapes OmniCoreAgent and Workstream. Every system I ship treats crash recovery, explicit authority, and inspectable evidence as core runtime invariants rather than afterthoughts.
                </p>
              </div>

              {/* Technical Stack Table */}
              <div className="mt-8 overflow-hidden rounded-xl border border-rule bg-surface">
                <dl className="divide-y divide-rule">
                  {STACK_GROUPS.map((group) => (
                    <div
                      key={group.category}
                      className="grid grid-cols-1 gap-1 px-5 py-3.5 sm:grid-cols-12 sm:items-baseline sm:gap-4"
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

        {/* Contact CTA */}
        <section className="border-t border-rule py-16 sm:py-20">
          <div className="flex flex-col justify-between gap-8 rounded-xl border border-rule bg-surface p-7 sm:p-10 lg:flex-row lg:items-end">
            <div className="max-w-[58ch]">
              <h2 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                Hiring for AI agent infrastructure, evals, or RL rollouts?
              </h2>
              <p className="mt-3 text-base leading-relaxed text-ink-secondary">
                I am open to full-time Staff / Senior AI Infrastructure, Applied AI (Evals), and Platform Engineering roles: global or EMEA remote (EOR), or relocation with visa sponsorship (UK, US, EU).
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-2.5">
                <code className="rounded-md border border-rule bg-ground px-3 py-1.5 font-mono text-xs text-ink">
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
                className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
              >
                <Mail className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                <span>Send Email</span>
              </a>
              <a
                href={PROFILE.resumePdfPath}
                download="Abiola-Adeshina-Resume.pdf"
                className="inline-flex items-center gap-2 rounded-lg border border-rule bg-ground px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-rule-strong hover:bg-surface-subtle"
              >
                <Download className="h-4 w-4 text-ink-secondary" strokeWidth={1.75} aria-hidden="true" />
                <span>Resume PDF</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-rule bg-surface">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-5 py-8 text-sm text-ink-muted sm:flex-row sm:items-center sm:px-8">
          <div className="flex flex-col gap-0.5 sm:flex-row sm:items-center sm:gap-3">
            <span className="font-medium text-ink">{PROFILE.name}</span>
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

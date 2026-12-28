import Image from "next/image";
import Link from "next/link";
import portrait from "../../public/images/abiola-portrait.jpg";
import { BURST } from "@/components/burst";
import { CopyButton } from "@/components/CopyButton";
import { CrashTest } from "@/components/CrashTest";
import { TalkVideo } from "@/components/TalkVideo";
import { WorkFlow } from "@/components/WorkFlow";
import {
  JOBS,
  OMNICOREAGENT,
  PROFILE,
  TASK_CRAFT,
  TOOLS,
  WORKSTREAM,
  WRITING,
} from "@/data/profile";

export default function HomePage() {
  return (
    <>
      <a href="#main" className="skip">
        Skip to the content
      </a>

      <div className="hero">
        <header className="top">
          <Link href="/" className="name">
            Abiola Adeshina
          </Link>
          <nav aria-label="Main">
            <a href="#projects">Projects</a>
            <a href="#writing">Writing</a>
            <a href="#experience">Experience</a>
            <Link href="/resume">Resume</Link>
          </nav>
        </header>

        <div className="hero-body">
          <div className="hero-words">
            {/* The headline gets killed halfway, then picks up where it stopped. */}
            <h1>
              I crash AI agents in the middle of{" "}
              <span className="cut">
                a
                <svg viewBox="0 0 60 60" aria-hidden="true">
                  <path d={BURST} />
                </svg>
              </span>{" "}
              <span className="after-crash">payment, then fix what breaks.</span>
            </h1>
            <p className="lead">
              I’m Abiola, an AI agent infrastructure engineer in Nigeria. I make{" "}
              <a href="#projects">OmniCoreAgent</a>, an open-source runtime that
              picks up an agent’s work after a crash. As a volunteer I lead{" "}
              <a href="#workstream">Workstream</a>, infrastructure for work that
              people and their AI agents do together. I also test the tests that AI
              models are trained on.
            </p>
            <p className="row">
              <a className="button" href="#contact">
                Get in touch
              </a>
              <a className="plain" href={PROFILE.github}>
                GitHub
              </a>
              <a className="plain" href={PROFILE.linkedin}>
                LinkedIn
              </a>
            </p>
          </div>
          <Image
            className="portrait"
            src={portrait}
            alt="Abiola Adeshina in a dark jacket and a pink shirt"
            sizes="(min-width: 900px) 46vw, 100vw"
            preload
          />
        </div>
      </div>

      <main id="main">
        <section className="band black" aria-labelledby="crash-title">
          <div className="intro">
            <h2 id="crash-title">Go on, kill it</h2>
            <p>
              This agent has three things to do: read an invoice, charge a card
              $420, and save the receipt. Kill it halfway and a second process has
              to finish the job without paying twice.
            </p>
          </div>
          <CrashTest />
          <div className="proof">
            <p>
              That’s a drawing. The real test kills a real process right after a
              payment, and its model is scripted to ask to pay again. I ran it 30
              times per case on my own machine.{" "}
              <a href={OMNICOREAGENT.crashTest}>Run the test yourself</a>, no API key
              needed.
            </p>
            <table>
              <thead>
                <tr>
                  <th scope="col">Payments per run, 30 of 30 runs</th>
                  <th scope="col">0.8.0</th>
                  <th scope="col">0.8.2</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">No approval rule</th>
                  <td className="wrong">2</td>
                  <td>1, then it waits for a person</td>
                </tr>
                <tr>
                  <th scope="row">With an approval rule</th>
                  <td>1</td>
                  <td>1</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section id="projects" className="band aside" aria-labelledby="oca-title">
          <h2 id="oca-title">OmniCoreAgent</h2>
          <div className="body">
            <p className="lead">
              An open-source Python runtime for agents that work for a long time. I
              started it in March 2025 and maintain it at OmniRexflora Labs.
            </p>
            <div>
              <h3>What it does</h3>
              <ul className="does">
                {OMNICOREAGENT.does.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
              <div className="install">
                <code>
                  pip install <span>{OMNICOREAGENT.pinned}</span>
                </code>
                <CopyButton value={`pip install ${OMNICOREAGENT.pinned}`} label="Copy" />
              </div>
              <p className="row">
                <a className="plain" href={OMNICOREAGENT.repo}>
                  Code on GitHub
                </a>
                <a className="plain" href={OMNICOREAGENT.pypi}>
                  Version {OMNICOREAGENT.version} on PyPI
                </a>
              </p>
            </div>
            <div>
              <h3>What broke when I pushed it</h3>
              <dl className="broke">
                {OMNICOREAGENT.findings.map((f) => (
                  <div key={f.broke}>
                    <dt>{f.broke}</dt>
                    <dd>{f.fix}</dd>
                  </div>
                ))}
              </dl>
              <p>
                These four come from{" "}
                <a href={OMNICOREAGENT.provingLog}>a public log of 69 findings</a>,
                most of them with the fix.
              </p>
              <p>
                On a 10-task part of{" "}
                <a href={OMNICOREAGENT.terminalBench}>Terminal-Bench 2.0</a> it
                passed 9, the same as Harbor’s Terminus-2 on the same model. That’s
                one run per task, and mine cost about 1.3¢ more per task.
              </p>
            </div>
          </div>
        </section>

        <section id="workstream" className="band" aria-labelledby="ws-title">
          <div className="aside">
            <h2 id="ws-title">Workstream</h2>
            <div className="body">
              <p className="lead">
                Workstream is infrastructure for work that people and their AI agents
                do together. It takes a piece of work from what a project asks for to
                a result the project has accepted, and keeps a permanent record of how
                it got there.
              </p>
              <p>
                Each project sets its own rules: what to hand in, which checks to run,
                and whether a person has to review it. People do the work with
                whatever tools they like. The kind of work can change, but the path
                stays the same.
              </p>
              <p>
                The rules are locked before anyone starts, so they can’t change while
                you’re working. If the project updates them, they apply to new tasks,
                or to yours when it’s sent back for changes.
              </p>
              <p>
                A person always answers for the work. Their agent signs in as them, so
                it can only do what they’re allowed to do.
              </p>
              <p>
                I designed it and lead it as a volunteer at Flow Research. I own the
                architecture, the reviews and the merges, and direct coding agents for
                the code, including the Go and Rust parts.
              </p>
              <p>
                It’s in alpha. Small test projects have gone through the whole path on
                a live server, with and without a human reviewer. You can use it
                through an API, a command line tool or an MCP server. There’s no web
                app yet, and full end-to-end testing is planned for January 2027.
              </p>
              <p className="row">
                <a className="plain" href={WORKSTREAM.repo}>
                  Code on GitHub
                </a>
                <a className="plain" href={WORKSTREAM.cli}>
                  Command reference
                </a>
              </p>
              <div className="talk">
                <TalkVideo />
                <p className="caption">
                  I walked through the whole design at SysConf 2026, in October.
                </p>
              </div>
            </div>
          </div>
          <WorkFlow />
        </section>

        <section className="band aside" aria-labelledby="eval-title">
          <h2 id="eval-title">Testing the tests</h2>
          <div className="body">
            <p className="lead">
              AI agents learn from tests and are judged by them, so a weak test
              teaches the wrong thing. On contract for an AI data company, I build and
              review those tests: terminal work, machine learning research, science
              and physical engineering.
            </p>
            <p>
              Writing one means building a small world: a problem, the place the agent
              works in, a solution that proves it can be solved, and a grader that’s
              hard to fool.
            </p>
            <dl className="questions">
              {TASK_CRAFT.map((t) => (
                <div key={t.what}>
                  <dt>{t.what}</dt>
                  <dd>{t.how}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="writing" className="band aside" aria-labelledby="writing-title">
          <h2 id="writing-title">Writing and a win</h2>
          <ul className="rows">
            {WRITING.map((w) => (
              <li key={w.title}>
                <p className="when">
                  {w.kind}, {w.date}
                </p>
                <div>
                  <h3>
                    <a href={w.href}>{w.title}</a>
                  </h3>
                  <p>{w.text}</p>
                  {w.more.length > 0 && (
                    <p className="row">
                      {w.more.map((m) => (
                        <a key={m.href} className="plain" href={m.href}>
                          {m.label}
                        </a>
                      ))}
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section
          id="experience"
          className="band aside"
          aria-labelledby="experience-title"
        >
          <h2 id="experience-title">Where I’ve worked</h2>
          <div className="body">
            <ul className="rows">
              {JOBS.map((j) => (
                <li key={j.org}>
                  <p className="when">{j.when}</p>
                  <div>
                    <h3>{j.org}</h3>
                    <p className="role">{j.role}</p>
                    <p>{j.text}</p>
                  </div>
                </li>
              ))}
            </ul>
            <dl className="tools">
              {TOOLS.map((t) => (
                <div key={t.what}>
                  <dt>{t.what}</dt>
                  <dd>{t.items}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </main>

      <footer id="contact" className="band grey">
        <h2>Hiring? Write to me</h2>
        <p className="lead">
          I’m looking for senior or founding roles in AI infrastructure, agent
          platforms and evaluation. I’m in Nigeria (UTC+1). I can work remotely for
          teams in EMEA, the UK or anywhere else, as a contractor or through an EOR,
          and I’m open to relocating.
        </p>
        <p className="mail">
          <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
          <CopyButton value={PROFILE.email} label="Copy" />
        </p>
        <nav className="row" aria-label="Elsewhere">
          <a className="plain" href={PROFILE.github}>
            GitHub
          </a>
          <a className="plain" href={PROFILE.linkedin}>
            LinkedIn
          </a>
          <a className="plain" href={PROFILE.x}>
            X
          </a>
          <Link className="plain" href="/resume">
            Resume
          </Link>
        </nav>
      </footer>
    </>
  );
}

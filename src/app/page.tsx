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
  SANTRY,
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
              I build what AI agents run on, then crash{" "}
              <span className="cut">
                it
                <svg viewBox="0 0 60 60" aria-hidden="true">
                  <path d={BURST} />
                </svg>
              </span>{" "}
              <span className="after-crash">until it holds.</span>
            </h1>
            <p className="lead">
              I’m Abiola, an AI agent infrastructure engineer in Nigeria. I created{" "}
              <a href="#projects">OmniCoreAgent</a>, an open-source runtime that lets
              agents do long-running work, recover from a crash and stay inside their
              limits.
              I designed <a href="#workstream">Workstream</a>, where people and their
              AI agents contribute to the same projects. And I build the evaluations
              that show whether an agent’s work is correct.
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
              <Link className="plain" href="/resume">
                Resume
              </Link>
            </p>
            <p className="open">
              Open to senior, staff and founding roles. Remote from Nigeria (UTC+1), or
              relocating.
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
                  <th scope="col">Earlier release</th>
                  <th scope="col">Current release</th>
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
                  <td>1, then it waits for a person</td>
                  <td>1, then it waits for a person</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section id="projects" className="band aside" aria-labelledby="oca-title">
          <h2 id="oca-title">OmniCoreAgent</h2>
          <div className="body">
            <p className="lead">
              Getting an agent to work once is easy. Getting it to keep going,
              survive a crash, stay inside its limits and leave a record you can trust
              is the hard part. OmniCoreAgent is the open-source Python runtime I
              created for that, at OmniRexflora Labs, the lab I founded.
            </p>
            <p>
              It’s been used in a real product too. I built the food recognition and
              inventory APIs for <a href={SANTRY}>Santry</a>, a kitchen app that’s now
              on the App Store, with it.
            </p>
            <div>
              <h3>What it does</h3>
              <ul className="does">
                {OMNICOREAGENT.does.map((d) => (
                  <li key={d.what}>
                    <strong>{d.what}</strong> {d.how}
                  </li>
                ))}
              </ul>
              <div className="install">
                <code>
                  pip install <span>omnicoreagent</span>
                </code>
                <CopyButton value="pip install omnicoreagent" label="Copy" />
              </div>
              <p className="row">
                <a className="plain" href={OMNICOREAGENT.repo}>
                  Code on GitHub
                </a>
                <a className="plain" href={OMNICOREAGENT.pypi}>
                  Package on PyPI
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
                I also hit it with 11 kinds of failure, including killed servers, a
                killed database and a model provider that stopped answering. Across
                1,406 runs, no approved action ran twice and none was left stuck. With
                up to 100 users at once, it finished all 2,669 runs it let in. One
                server process takes about 24 at a time and turns the rest away before
                they start, so they’re safe to try again. All of this was in a support
                desk test app with a scripted model.
              </p>
              <p>
                Then a real one. An agent was fixing a failing test in this project on
                my server, and I killed the server right after it pushed the fix to
                GitHub. It came back, didn’t push again, and opened one pull request,
                which I merged.
              </p>
              <p>
                Ten official{" "}
                <a href={OMNICOREAGENT.terminalBench}>Terminal-Bench 2.0</a> tasks
                exposed four problems. I fixed them, then it passed 9 of the 10, level
                with Harbor’s own agent, Terminus-2, on the same model. That’s one run
                per task, at about 1.3¢ more each.
              </p>
            </div>
          </div>
        </section>

        <section id="testing" className="band aside" aria-labelledby="eval-title">
          <h2 id="eval-title">Testing the tests</h2>
          <div className="body">
            <p className="lead">
              AI agents learn from tests and are judged by them, so a weak test
              teaches the wrong thing. As an independent contractor for Snorkel AI, I
              author and review those tests: Terminal-Bench-style terminal tasks,
              machine learning, STEM and physical engineering.
            </p>
            <p>
              I build the whole thing: the problem, a reproducible Docker environment,
              a solution that proves it can be solved, and verifiers that score the
              work the same way every time. Then I attack my own
              graders, looking for reward hacking, flaky tests and good work that would
              be failed unfairly.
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

        <section id="workstream" className="band" aria-labelledby="ws-title">
          <div className="aside">
            <h2 id="ws-title">Workstream</h2>
            <div className="body">
              <p className="lead">
                Workstream is for teams whose work is done by many people and their AI
                agents, like code, research or AI evaluation tasks. The team decides
                what counts as done, Workstream checks every piece against that, and
                the team gets work it can accept, with a permanent record of who did
                what.
              </p>
              <p>
                In one test project, the task was a change to another Flow Research
                code base. The contributor claimed it, opened a pull request on GitHub
                and handed in the proof. Workstream saw that the automated checks had
                passed on that exact commit, accepted the work and put it on the
                record.
              </p>
              <p>
                I designed it from scratch and lead its engineering, as a volunteer at
                Flow Research. I own the architecture: identity and permissions, locked project
                rules, a fixed copy of every submission, checks in isolated microVMs,
                review and the permanent record. I also lead the reviews and the merges
                across a Python API, a Go command line tool, a Rust checker service and
                an MCP server, and direct the coding agents that build them.
              </p>
              <p>
                It’s in alpha. Small test projects have gone through the whole path on
                a live server, with and without a human reviewer, and you can use it
                through an API, a command line tool or an MCP server.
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
                  I presented the design at SysConf 2026.
                </p>
              </div>
            </div>
          </div>
          <WorkFlow />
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
                    {"link" in j && (
                      <p className="row">
                        <a className="plain" href={j.link.href}>
                          {j.link.label}
                        </a>
                      </p>
                    )}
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
          I’m open to senior, staff and founding roles in AI infrastructure, agent
          platforms and evaluation. I’ve built for teams in the US and Hong Kong. I’m
          in Nigeria (UTC+1), working remotely as a contractor or through an EOR, and
          I’m open to relocating.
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

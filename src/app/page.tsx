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

      <main id="main">
        <div className="hero">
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
                I designed <a href="#workstream">Workstream</a>, which checks the work
                that people and their AI agents do for a team and keeps a record of it.
                And I build the evaluations that show whether an agent’s work is correct.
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
                Open to full-time senior, staff and founding roles. Remote from Nigeria
                (UTC+1), or I can relocate.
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

        <section className="band black" aria-labelledby="crash-title">
          <div className="intro">
            <h2 id="crash-title">Go on, kill it</h2>
            <p>
              This agent has three things to do: read an invoice, charge a card
              $42, and save the receipt. Kill it halfway and a second process has
              to finish the job without paying twice.
            </p>
          </div>
          <CrashTest />
          <div className="proof">
            <div>
              <p>
                The demo is an animation of a test I ran 30 times per case on my own
                machine. It kills a running process right after a test payment, and the
                model is scripted to ask to pay again.{" "}
                <a href={OMNICOREAGENT.crashTest}>Run it yourself</a>, no API key
                needed.
              </p>
              <p>
                No runtime can promise “exactly once” on its own across somebody else’s
                API. So after a crash OmniCoreAgent doesn’t guess. It tells the model
                that the outcome is unknown. If the model wants to make the call again,
                it asks a person first, unless you marked that tool as safe to repeat.
                The price is that some runs have to wait. When the model checks for the
                payment first, nobody is asked a second time: in the same test, 30 of 30
                runs finished with one payment.
              </p>
            </div>
            <table>
              <thead>
                <tr>
                  <th scope="col">Payments made, the same in all 30 runs</th>
                  <th scope="col">Earlier release</th>
                  <th scope="col">Current release</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">No approval rule</th>
                  <td className="wrong">Two</td>
                  <td>One, then it waits for a person</td>
                </tr>
                <tr>
                  <th scope="row">With an approval rule</th>
                  <td>One, then it waits for a person</td>
                  <td>One, then it waits for a person</td>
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
              It runs the agent, writes down each tool call before it happens, holds it
              to your rules and budget, and picks the job up again after a crash. It has
              more than 250 stars on GitHub, and I’ve merged work from other developers.
            </p>
            <p>
              I’ve used it in a real product: <a href={SANTRY}>Santry</a>, a kitchen app
              that’s now on the App Store. I built the food recognition and inventory
              APIs on OmniCoreAgent during my contract there.
            </p>
            <div>
              <div className="install">
                <code>
                  pip install <span>omnicoreagent</span>
                </code>
                <CopyButton value="pip install omnicoreagent" label="Copy" />
              </div>
              <p className="row">
                <a className="plain" href={OMNICOREAGENT.repo}>
                  OmniCoreAgent on GitHub
                </a>
                <a className="plain" href={OMNICOREAGENT.pypi}>
                  Package on PyPI
                </a>
              </p>
            </div>
            <div>
              <h3>How it held up</h3>
              <table className="held">
                <tbody>
                  <tr>
                    <th scope="row">Test runs with a failure thrown in, of 11 kinds</th>
                    <td>1,406</td>
                  </tr>
                  <tr>
                    <th scope="row">Approved actions that ran twice</th>
                    <td>0</td>
                  </tr>
                  <tr>
                    <th scope="row">Runs left stuck</th>
                    <td>0</td>
                  </tr>
                  <tr>
                    <th scope="row">Runs finished, with up to 100 users at once</th>
                    <td>2,669 of the 2,669 let in</td>
                  </tr>
                  <tr>
                    <th scope="row">Errors in 30 minutes with 20 users</th>
                    <td>0 in 8,234 requests</td>
                  </tr>
                </tbody>
              </table>
              <p>
                The failures included killed servers, a killed database and a model
                provider that stopped answering. In 426 more runs with nobody on call, the
                server recovered every crashed run by itself. One server process takes about 24 runs
                at a time. It turns the rest away before they start, so it’s safe to try
                them again. All of this was in a support desk test app with a scripted
                model. The <a href={OMNICOREAGENT.results}>results table</a> also shows
                where it fell short.
              </p>
              <p>
                I’ve also tried it on real work. An agent on my server was fixing a failing
                test in OmniCoreAgent. Right after it pushed the fix to GitHub, I killed
                the server. The agent picked up where it had stopped and didn’t push
                again. It opened{" "}
                <a href={OMNICOREAGENT.realRun}>one pull request</a>, and I merged it.
              </p>
              <p>
                I also ran it on ten official{" "}
                <a href={OMNICOREAGENT.terminalBench}>Terminal-Bench 2.0</a> tasks. They
                exposed four problems, and I fixed them. After that it passed 9 of the
                10, and so did Terminus-2, Harbor’s own agent, on the same model. That was
                one run per task. OmniCoreAgent cost about 3.1¢ a task and Terminus-2
                about 1.9¢.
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
                These four are from{" "}
                <a href={OMNICOREAGENT.provingLog}>a public log of 69 findings</a>. Most
                have the fix next to them.
              </p>
            </div>
            <div>
              <h3>What it does</h3>
              <ul className="does">
                {OMNICOREAGENT.does.map((d) => (
                  <li key={d.what}>
                    <strong>{d.what}</strong> {d.how}
                  </li>
                ))}
              </ul>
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
                Some teams get their work from many people and their AI agents: code,
                research, AI evaluation tasks. With Workstream, the team says what counts
                as done before anyone starts. Each piece is checked against that. Then a
                reviewer or the project’s policy accepts it, or it goes back for changes.
                There’s a permanent record of who did what.
              </p>
              <p>
                I designed it from scratch and lead its engineering, as a volunteer at
                Flow Research. I own the architecture: identity and permissions, locked
                project rules, a fixed copy of every submission, checks in isolated
                microVMs, review and the permanent record. I lead the reviews and the
                merges across a Python API, a Go command line tool, a Rust checker
                service and an MCP server. I work with other contributors on it, and I
                direct coding agents.
              </p>
              <p>
                It’s in alpha. Small test projects have gone through the whole path on a
                live server, with and without a human reviewer. In one of them, the task
                was a documentation change to another Flow Research codebase. I opened{" "}
                <a href={WORKSTREAM.example}>the pull request</a>. Workstream saw that
                the automated checks had passed on the exact commit in it, accepted the
                work and put it on the record.
              </p>
              <p className="row">
                <a className="plain" href={WORKSTREAM.repo}>
                  Workstream on GitHub
                </a>
                <a className="plain" href={WORKSTREAM.cli}>
                  Command reference
                </a>
              </p>
            </div>
          </div>
          <WorkFlow />
          <div className="aside talk">
            <p>I presented the design at SysConf 2026.</p>
            <TalkVideo />
          </div>
        </section>

        <section id="writing" className="band aside" aria-labelledby="writing-title">
          <h2 id="writing-title">Writing, a paper and a win</h2>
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
                  {"note" in w && <p className="note">{w.note}</p>}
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
                    {j.text && <p>{j.text}</p>}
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
          I’m open to full-time senior, staff and founding roles in AI infrastructure,
          agent platforms and evaluation. I’ve built for teams in the US and Hong Kong.
          I work remotely from Nigeria (UTC+1), as a contractor or through an employer
          of record, and I can relocate.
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

import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="lost">
      <svg viewBox="0 0 600 120" aria-hidden="true">
        <path className="lost-line" d="M0 40H330" />
        <path
          className="lost-burst"
          transform="translate(300 10)"
          d="M30 2 35 19 50 9 43 25 59 30 43 35 50 51 35 41 30 58 25 41 10 51 17 35 1 30 17 25 10 9 25 19Z"
        />
        <path className="lost-line lost-line-2" d="M330 100H600" />
      </svg>
      <h1>This page didn’t survive</h1>
      <p>
        There’s nothing at this address (404). Trying it again won’t bring it back,
        but the rest of the site is fine.
      </p>
      <p className="row">
        <Link className="button" href="/">
          Go to the homepage
        </Link>
        <Link className="plain" href="/resume">
          Resume
        </Link>
      </p>
    </main>
  );
}

import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Instrument_Sans } from "next/font/google";
import "./globals.css";

const instrumentSans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://abiorh.com"),
  title: {
    default: "Abiola Adeshina — AI Agent Infrastructure & Evaluation Engineer",
    template: "%s | Abiola Adeshina",
  },
  description:
    "AI Agent Infrastructure & Evaluation Engineer. Creator of OmniCoreAgent (per-tool WAL, native ATIF v2.0, Harbor 0.31+), Workstream Lead at Flow Research, and Expert Contributor & Reviewer at Snorkel AI (1,000+ task reviews).",
  keywords: [
    "Abiola Adeshina",
    "AI Agent Infrastructure",
    "OmniCoreAgent",
    "ATIF v2.0",
    "Harbor",
    "Terminal-Bench",
    "Snorkel AI",
    "Agent Evaluation",
    "Write-Ahead Log",
    "Workstream",
  ],
  authors: [{ name: "Abiola Adeshina", url: "https://abiorh.com" }],
  openGraph: {
    title: "Abiola Adeshina — AI Agent Infrastructure & Evaluation Engineer",
    description:
      "Crash-resilient agent runtimes, governed execution policies, ATIF v2.0 trajectories, and verifier-backed evaluations.",
    url: "https://abiorh.com",
    siteName: "Abiola Adeshina",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Abiola Adeshina — AI Agent Infrastructure & Evaluation Engineer",
    description:
      "Creator of OmniCoreAgent (v0.8.0 · WAL · ATIF v2.0 · Harbor 0.31+), Workstream Lead at Flow Research, and Expert Contributor at Snorkel AI.",
    creator: "@abiorhmangana",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#F7F8FA",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${instrumentSans.variable} ${ibmPlexMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-ground text-ink font-sans selection:bg-accent/15">
        {children}
      </body>
    </html>
  );
}

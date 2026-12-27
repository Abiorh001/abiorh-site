import type { Metadata, Viewport } from "next";
import {
  Bricolage_Grotesque,
  Instrument_Sans,
  JetBrains_Mono,
} from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const instrumentSans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const THEME_INIT_SCRIPT = `(function(){try{var k="abiorh-theme";var t=localStorage.getItem(k);if(t!=="light"&&t!=="dark"){t="dark";}document.documentElement.dataset.theme=t;}catch(e){document.documentElement.dataset.theme="dark";}})();`;

export const metadata: Metadata = {
  metadataBase: new URL("https://abiorh.com"),
  title: {
    default: "Abiola Adeshina — AI Agent Infrastructure & Evaluation Engineer",
    template: "%s | Abiola Adeshina",
  },
  description:
    "AI Agent Infrastructure & Evaluation Engineer. Creator of OmniCoreAgent (per-tool WAL, native ATIF v2.0, Harbor 0.31+), volunteer lead of Workstream at Flow Research, and contract evaluation contributor and reviewer at Snorkel AI (1,000+ task reviews).",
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
      "A crash-recoverable agent runtime, governed execution policies, ATIF v2.0 trajectories, and executable evaluations.",
    url: "https://abiorh.com",
    siteName: "Abiola Adeshina",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Abiola Adeshina — AI Agent Infrastructure & Evaluation Engineer",
    description:
      "Creator of OmniCoreAgent (v0.8.0 · WAL · ATIF v2.0 · Harbor 0.31+), volunteer lead of Workstream at Flow Research, and contract evaluation contributor at Snorkel AI.",
    creator: "@abiorhmangana",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#080B10" },
    { media: "(prefers-color-scheme: light)", color: "#F5F4EF" },
  ],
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
      data-theme="dark"
      suppressHydrationWarning
      className={`${bricolage.variable} ${instrumentSans.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-full bg-ground text-ink font-sans">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}

import type { Metadata, Viewport } from "next";
import {
  Fragment_Mono,
  Special_Gothic,
  Special_Gothic_Condensed_One,
} from "next/font/google";
import "./globals.css";

const poster = Special_Gothic_Condensed_One({
  variable: "--font-poster",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const text = Special_Gothic({
  variable: "--font-text",
  subsets: ["latin"],
  weight: "variable",
  display: "swap",
});

const code = Fragment_Mono({
  variable: "--font-code",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  preload: false,
});

const title = "Abiola Adeshina, AI agent infrastructure engineer";
const description =
  "AI agent infrastructure engineer. I created OmniCoreAgent, open-source infrastructure for building any kind of AI agent, and Workstream, governed contribution infrastructure for people and AI agents. I build evaluations that show whether an agent’s work is correct.";

export const metadata: Metadata = {
  metadataBase: new URL("https://abiorh.com"),
  title: { default: title, template: "%s, Abiola Adeshina" },
  description,
  alternates: { canonical: "/" },
  authors: [{ name: "Abiola Adeshina", url: "https://abiorh.com" }],
  openGraph: {
    title,
    description,
    url: "https://abiorh.com",
    siteName: "Abiola Adeshina",
    locale: "en_US",
    type: "website",
  },
  twitter: { card: "summary_large_image", title, description, creator: "@abiorhmangana" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#f2f1ee",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${poster.variable} ${text.variable} ${code.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}

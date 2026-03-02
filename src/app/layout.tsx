import type { Metadata } from "next";
import { Azeret_Mono, Manrope, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const displayFont = Plus_Jakarta_Sans({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const bodyFont = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const monoFont = Azeret_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Axio — Rust-Native Coding Agent",
  description:
    "Axio is a Rust CLI for coding with OpenAI Codex and Anthropic Claude: one-shot runs, interactive TUI chat, subagents, and policy-gated tooling.",
  openGraph: {
    title: "Axio — Rust-Native Coding Agent",
    description:
      "Build with Codex and Claude from your terminal with one-shot runs, streaming chat, delegated subagents, and explicit tool approvals.",
    url: "https://github.com/axio-sh/axio",
    siteName: "Axio",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Axio — Rust-Native Coding Agent",
    description:
      "A Rust CLI for coding with Codex and Claude, built around real terminal workflows.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${displayFont.variable} ${bodyFont.variable} ${monoFont.variable}`}
      >
        {children}
      </body>
    </html>
  );
}

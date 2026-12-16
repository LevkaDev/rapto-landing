import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Download,
  BookOpen,
  Scale,
} from "lucide-react";

import {
  COMPETITORS,
  COMPETITOR_SLUGS,
  OVERVIEW_ROWS,
} from "@/lib/comparisons";
import { Navigation, SiteFooter } from "../components/SiteChrome";
import { ComparisonTable } from "../components/ComparisonTable";
import { HomebrewCommand } from "../components/HomebrewCommand";

const ACCENT = "#BFFF00";

export const metadata: Metadata = {
  title: "Compare Rapto vs AeroSpace, yabai & Rectangle",
  description:
    "Honest side-by-side comparison of Rapto against AeroSpace, yabai, and Rectangle for macOS: Spaces, SIP, tiling modes, Desktops Bar, CLI, and pricing.",
  alternates: { canonical: "/compare" },
  openGraph: {
    title: "Rapto vs AeroSpace, yabai & Rectangle — macOS Window Manager Comparison",
    description:
      "Honest side-by-side comparison of Rapto against AeroSpace, yabai, and Rectangle for macOS.",
    url: "https://rapto.app/compare",
  },
};

export default function ComparePage() {
  const columns = [
    { key: "rapto", label: "Rapto", sublabel: "Free · GPL-3.0", isRapto: true },
    {
      key: "aerospace",
      label: "AeroSpace",
      sublabel: "Free · MIT",
      href: "/vs/aerospace",
    },
    {
      key: "yabai",
      label: "yabai",
      sublabel: "Free · MIT",
      href: "/vs/yabai",
    },
    {
      key: "rectangle",
      label: "Rectangle",
      sublabel: "Free / $9.99 Pro",
      href: "/vs/rectangle",
    },
  ];

  const tableRows = OVERVIEW_ROWS.map((row) => ({
    feature: row.feature,
    hint: row.hint,
    cells: [row.rapto, row.aerospace, row.yabai, row.rectangle],
  }));

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <header>
        <Navigation />
      </header>
      <main
        id="main-content"
        className="min-h-dvh bg-[var(--background)] relative overflow-hidden"
      >
        <div aria-hidden="true" className="absolute inset-0 atmosphere" />

        <div className="relative max-w-6xl mx-auto px-6 pt-28 pb-20">
          {/* Breadcrumb */}
          <div className="mb-10">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm text-[var(--foreground-muted)] hover:text-[var(--accent)] transition-colors"
            >
              <ArrowLeft aria-hidden="true" className="w-4 h-4" />
              Back to home
            </Link>
          </div>

          {/* Hero */}
          <div className="max-w-3xl mb-14">
            <div className="eyebrow-badge mb-5">
              <Scale aria-hidden="true" className="w-3.5 h-3.5 text-[var(--accent)]" />
              <span>Honest Comparison</span>
            </div>
            <h1 className="font-display heading-hero font-bold mb-5">
              How Rapto <span style={{ color: ACCENT }}>compares</span>
            </h1>
            <p className="text-lg sm:text-xl text-[var(--foreground-muted)] leading-relaxed">
              Every macOS window manager makes a different trade-off. Here is a clear,
              factual look at how Rapto stacks up against{" "}
              <strong className="text-[var(--foreground)] font-medium">AeroSpace</strong>,{" "}
              <strong className="text-[var(--foreground)] font-medium">yabai</strong>, and{" "}
              <strong className="text-[var(--foreground)] font-medium">Rectangle</strong>{" "}
              — including where each of them might fit you better.
            </p>
          </div>

          {/* 3 Deep-Dive Cards */}
          <section aria-labelledby="deep-dives-heading" className="mb-16">
            <h2 id="deep-dives-heading" className="sr-only">
              Individual comparisons
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {COMPETITOR_SLUGS.map((slug) => {
                const item = COMPETITORS[slug];
                return (
                  <Link
                    key={slug}
                    href={`/vs/${slug}`}
                    className="card p-6 flex flex-col justify-between group hover:border-white/25 transition-all"
                  >
                    <div>
                      <span className="inline-block text-[11px] font-mono uppercase tracking-wider text-[var(--ice)] mb-3">
                        {item.badge}
                      </span>
                      <h3 className="font-display text-2xl font-bold mb-2.5 group-hover:text-[var(--accent)] transition-colors">
                        Rapto vs {item.name}
                      </h3>
                      <p className="text-sm text-[var(--foreground-muted)] leading-relaxed">
                        {item.shortSummary}
                      </p>
                    </div>
                    <div className="mt-6 pt-4 border-t border-white/[0.07] inline-flex items-center gap-2 text-sm font-medium text-[var(--accent)]">
                      <span>Read full comparison</span>
                      <ArrowRight
                        aria-hidden="true"
                        className="w-4 h-4 transition-transform group-hover:translate-x-1"
                      />
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>

          {/* Full Matrix */}
          <section aria-labelledby="matrix-heading" className="mb-16 scroll-mt-24">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
              <div>
                <h2
                  id="matrix-heading"
                  className="font-display text-2xl sm:text-3xl font-bold"
                >
                  At-a-glance comparison
                </h2>
                <p className="text-sm text-[var(--foreground-muted)] mt-1">
                  Click any competitor column header for the detailed breakdown and migration tips.
                </p>
              </div>
              <span className="text-xs font-mono text-[var(--foreground-muted)]">
                Updated for Rapto 6.12
              </span>
            </div>

            <ComparisonTable
              headingId="matrix-heading"
              caption="Feature comparison between Rapto, AeroSpace, yabai, and Rectangle for macOS"
              columns={columns}
              rows={tableRows}
            />

            <p className="text-xs text-[var(--foreground-muted)] mt-4 leading-relaxed">
              Competitor capabilities reflect current public releases and documentation for
              AeroSpace, yabai, and Rectangle / Rectangle Pro. Spotted something outdated?{" "}
              <a
                href="mailto:support@rapto.app"
                className="text-[var(--foreground)] underline decoration-white/25 hover:decoration-[var(--accent)] hover:text-[var(--accent)] transition-colors"
              >
                Let us know
              </a>{" "}
              and we will keep it accurate.
            </p>
          </section>

          {/* Bottom Download CTA */}
          <section aria-label="Download Rapto">
            <div className="card p-7 sm:p-10 flex flex-col lg:flex-row items-center justify-between gap-8 border-white/14">
              <div className="text-center lg:text-left max-w-xl">
                <div className="text-xs font-mono uppercase tracking-wider text-[var(--accent)] mb-2">
                  Free &amp; Open Source · GPL-3.0
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold mb-2">
                  Try Rapto on your Mac in under a minute
                </h2>
                <p className="text-sm sm:text-base text-[var(--foreground-muted)] leading-relaxed">
                  Signed &amp; notarized for macOS 26 Tahoe+ (Apple Silicon &amp; Intel).
                  SIP stays enabled, zero telemetry, and Homebrew installs the{" "}
                  <code className="font-mono text-xs text-[var(--foreground)]">rapto</code>{" "}
                  CLI automatically.
                </p>
              </div>

              <div className="flex flex-col items-center lg:items-end gap-3 shrink-0 w-full lg:w-auto">
                <div className="flex flex-wrap items-center justify-center lg:justify-end gap-3">
                  <Link href="/download" className="btn-primary">
                    <Download aria-hidden="true" className="w-4 h-4" />
                    Download for Mac
                  </Link>
                  <Link href="/docs" className="btn-secondary">
                    <BookOpen aria-hidden="true" className="w-4 h-4" />
                    Read Docs
                  </Link>
                </div>
                <HomebrewCommand location="compare-cta" />
              </div>
            </div>
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}

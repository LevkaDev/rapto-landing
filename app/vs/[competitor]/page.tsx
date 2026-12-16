import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Download,
  BookOpen,
  Sparkles,
  Scale,
} from "lucide-react";

import {
  COMPETITORS,
  COMPETITOR_SLUGS,
  type CompetitorSlug,
} from "@/lib/comparisons";
import { Navigation, SiteFooter } from "../../components/SiteChrome";
import { ComparisonTable } from "../../components/ComparisonTable";
import { HomebrewCommand } from "../../components/HomebrewCommand";

const ACCENT = "#BFFF00";

function isCompetitorSlug(value: string): value is CompetitorSlug {
  return (COMPETITOR_SLUGS as string[]).includes(value);
}

export function generateStaticParams() {
  return COMPETITOR_SLUGS.map((competitor) => ({ competitor }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ competitor: string }>;
}): Promise<Metadata> {
  const { competitor } = await params;
  if (!isCompetitorSlug(competitor)) {
    return { title: "Comparison not found" };
  }
  const data = COMPETITORS[competitor];
  return {
    title: data.seo.title,
    description: data.seo.description,
    alternates: { canonical: `/vs/${data.slug}` },
    openGraph: {
      title: data.seo.title,
      description: data.seo.description,
      url: `https://rapto.app/vs/${data.slug}`,
    },
    twitter: {
      title: data.seo.title,
      description: data.seo.description,
    },
  };
}

export default async function CompetitorComparisonPage({
  params,
}: {
  params: Promise<{ competitor: string }>;
}) {
  const { competitor } = await params;
  if (!isCompetitorSlug(competitor)) {
    notFound();
  }

  const data = COMPETITORS[competitor];
  const otherComparisons = COMPETITOR_SLUGS.filter((s) => s !== data.slug).map(
    (s) => COMPETITORS[s]
  );

  const columns = [
    { key: "rapto", label: "Rapto", sublabel: "Free · GPL-3.0", isRapto: true },
    {
      key: data.slug,
      label: data.name,
      sublabel: data.badge,
    },
  ];

  const tableRows = data.rows.map((row) => ({
    feature: row.feature,
    hint: row.hint,
    cells: [row.rapto, row.competitor],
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

        <div className="relative max-w-5xl mx-auto px-6 pt-28 pb-20">
          {/* Breadcrumbs */}
          <nav
            aria-label="Breadcrumb"
            className="mb-10 flex items-center gap-3 text-sm text-[var(--foreground-muted)]"
          >
            <Link
              href="/compare"
              className="inline-flex items-center gap-2 hover:text-[var(--accent)] transition-colors"
            >
              <ArrowLeft aria-hidden="true" className="w-4 h-4" />
              All comparisons
            </Link>
            <span aria-hidden="true" className="opacity-35">
              /
            </span>
            <span className="text-[var(--foreground)]">
              Rapto vs {data.name}
            </span>
          </nav>

          {/* Hero */}
          <div className="max-w-3xl mb-12">
            <div className="eyebrow-badge mb-5">
              <Scale aria-hidden="true" className="w-3.5 h-3.5 text-[var(--accent)]" />
              <span>Rapto vs {data.name}</span>
            </div>
            <h1 className="font-display heading-hero font-bold mb-5">
              Rapto vs <span style={{ color: ACCENT }}>{data.name}</span>
            </h1>
            <p className="text-lg sm:text-xl text-[var(--foreground-muted)] leading-relaxed mb-7">
              {data.heroSubtitle}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Link href="/download" className="btn-primary">
                <Download aria-hidden="true" className="w-4 h-4" />
                Download Rapto Free
              </Link>
              <a href="#feature-comparison" className="btn-secondary">
                Jump to feature table
              </a>
            </div>
          </div>

          {/* Core Architectural Difference */}
          <section aria-labelledby="core-diff-heading" className="mb-14">
            <div className="card p-6 sm:p-8 border-[var(--accent)]/20">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[var(--accent)] mb-2.5">
                <Sparkles aria-hidden="true" className="w-3.5 h-3.5" />
                <span>The Core Difference</span>
              </div>
              <h2
                id="core-diff-heading"
                className="font-display text-2xl sm:text-3xl font-bold mb-3"
              >
                {data.coreDifferenceTitle}
              </h2>
              <p className="text-base text-[var(--foreground-muted)] leading-relaxed">
                {data.coreDifferenceBody}
              </p>
            </div>
          </section>

          {/* Side-by-side Table */}
          <section
            id="feature-comparison"
            aria-labelledby="table-heading"
            className="mb-16 scroll-mt-24"
          >
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
              <h2
                id="table-heading"
                className="font-display text-2xl sm:text-3xl font-bold"
              >
                Side-by-side feature comparison
              </h2>
              <span className="text-xs font-mono text-[var(--foreground-muted)]">
                Updated for Rapto 6.12
              </span>
            </div>

            <ComparisonTable
              headingId="table-heading"
              caption={`Feature-by-feature comparison between Rapto and ${data.name} for macOS`}
              columns={columns}
              rows={tableRows}
            />
          </section>

          {/* Honest Verdict: Who Should Choose Which */}
          <section aria-labelledby="verdict-heading" className="mb-16">
            <h2
              id="verdict-heading"
              className="font-display text-2xl sm:text-3xl font-bold mb-6"
            >
              Which one fits your Mac?
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Choose Rapto */}
              <div className="card p-6 sm:p-7 border-[var(--accent)]/25 flex flex-col">
                <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[var(--accent)] mb-2">
                  <span
                    aria-hidden="true"
                    className="w-2 h-2 rounded-full bg-[var(--accent)]"
                  />
                  <span>Choose Rapto if…</span>
                </div>
                <h3 className="font-display text-xl font-bold mb-4">
                  You want native macOS Spaces + visual control + CLI
                </h3>
                <ul className="space-y-3 text-sm text-[var(--foreground-muted)] leading-relaxed flex-1">
                  {data.chooseRapto.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <Check
                        aria-hidden="true"
                        className="w-4 h-4 shrink-0 mt-0.5 text-[var(--accent)]"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Choose Competitor */}
              <div className="card p-6 sm:p-7 flex flex-col">
                <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[var(--ice)] mb-2">
                  <span
                    aria-hidden="true"
                    className="w-2 h-2 rounded-full bg-[var(--ice)]"
                  />
                  <span>Choose {data.name} if…</span>
                </div>
                <h3 className="font-display text-xl font-bold mb-4">
                  {data.name} is genuinely the better fit when:
                </h3>
                <ul className="space-y-3 text-sm text-[var(--foreground-muted)] leading-relaxed flex-1">
                  {data.chooseCompetitor.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <Check
                        aria-hidden="true"
                        className="w-4 h-4 shrink-0 mt-0.5 text-[var(--ice)]"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* 1-Minute Migration Strip */}
          <section aria-labelledby="switch-heading" className="mb-16">
            <div className="card p-6 sm:p-8 border-white/14">
              <h2
                id="switch-heading"
                className="font-display text-2xl sm:text-3xl font-bold mb-6"
              >
                {data.switchHeading}
              </h2>

              <ol className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
                {data.switchSteps.map((step, index) => (
                  <li
                    key={step.title}
                    className="rounded-xl border border-white/[0.08] bg-white/[0.025] p-5"
                  >
                    <div className="w-7 h-7 rounded-lg bg-[var(--accent)]/15 text-[var(--accent)] font-mono text-xs font-bold flex items-center justify-center mb-3">
                      {index + 1}
                    </div>
                    <h3 className="font-display text-base font-bold mb-1.5">
                      {step.title}
                    </h3>
                    <p className="text-sm text-[var(--foreground-muted)] leading-relaxed">
                      {step.description}
                    </p>
                  </li>
                ))}
              </ol>

              <div className="pt-6 border-t border-white/[0.08] flex flex-col lg:flex-row items-center justify-between gap-5">
                <HomebrewCommand
                  location={`vs-${data.slug}`}
                  label="Install Rapto + rapto CLI via Homebrew"
                  className="lg:items-start"
                />
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <Link href="/download" className="btn-primary">
                    <Download aria-hidden="true" className="w-4 h-4" />
                    Download DMG
                  </Link>
                  <Link href="/docs" className="btn-secondary">
                    <BookOpen aria-hidden="true" className="w-4 h-4" />
                    CLI &amp; Docs
                  </Link>
                </div>
              </div>
            </div>
          </section>

          {/* Other Comparisons */}
          <section aria-labelledby="other-comparisons-heading">
            <div className="flex items-center justify-between gap-4 mb-5">
              <h2
                id="other-comparisons-heading"
                className="font-display text-xl font-bold"
              >
                More comparisons
              </h2>
              <Link
                href="/compare"
                className="text-sm text-[var(--foreground-muted)] hover:text-[var(--accent)] transition-colors inline-flex items-center gap-1.5"
              >
                <span>View full matrix</span>
                <ArrowRight aria-hidden="true" className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {otherComparisons.map((other) => (
                <Link
                  key={other.slug}
                  href={`/vs/${other.slug}`}
                  className="card p-5 flex items-center justify-between gap-4 group hover:border-white/25"
                >
                  <div>
                    <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--ice)] mb-1">
                      {other.badge}
                    </div>
                    <div className="font-display text-lg font-bold group-hover:text-[var(--accent)] transition-colors">
                      Rapto vs {other.name}
                    </div>
                  </div>
                  <ArrowRight
                    aria-hidden="true"
                    className="w-4 h-4 shrink-0 text-[var(--foreground-muted)] group-hover:text-[var(--accent)] group-hover:translate-x-0.5 transition-all"
                  />
                </Link>
              ))}
            </div>
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}

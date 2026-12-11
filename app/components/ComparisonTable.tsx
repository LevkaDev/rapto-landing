import Link from "next/link";
import { Check, Minus, X, ArrowUpRight } from "lucide-react";
import type { ComparisonCell } from "@/lib/comparisons";

export interface TableColumn {
  key: string;
  label: string;
  sublabel?: string;
  isRapto?: boolean;
  href?: string;
}

export interface TableRow {
  feature: string;
  hint?: string;
  cells: ComparisonCell[];
}

function StatusCell({
  cell,
  isRapto,
}: {
  cell: ComparisonCell;
  isRapto?: boolean;
}) {
  return (
    <div className="compare-cell-inner">
      <div className="flex items-start gap-2">
        {cell.tone === "yes" && (
          <span
            aria-hidden="true"
            className={`mt-0.5 inline-flex items-center justify-center w-4 h-4 rounded-full shrink-0 ${
              isRapto
                ? "bg-[var(--accent)]/18 text-[var(--accent)]"
                : "bg-emerald-400/15 text-emerald-400"
            }`}
          >
            <Check className="w-3 h-3 stroke-[2.6]" />
          </span>
        )}
        {cell.tone === "partial" && (
          <span
            aria-hidden="true"
            className="mt-0.5 inline-flex items-center justify-center w-4 h-4 rounded-full shrink-0 bg-amber-400/15 text-amber-300"
          >
            <Minus className="w-3 h-3 stroke-[2.5]" />
          </span>
        )}
        {cell.tone === "no" && (
          <span
            aria-hidden="true"
            className="mt-0.5 inline-flex items-center justify-center w-4 h-4 rounded-full shrink-0 bg-white/[0.06] text-[var(--foreground-muted)]/70"
          >
            <X className="w-3 h-3 stroke-[2.4]" />
          </span>
        )}
        <div className="min-w-0">
          <div
            className={`text-sm font-medium leading-snug ${
              cell.tone === "no"
                ? "text-[var(--foreground-muted)]/75"
                : isRapto
                  ? "text-[var(--foreground)]"
                  : "text-[var(--foreground)]/92"
            }`}
          >
            {cell.label}
          </div>
          {cell.detail && (
            <div className="text-xs text-[var(--foreground-muted)] leading-relaxed mt-0.5">
              {cell.detail}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function ComparisonTable({
  headingId,
  caption,
  columns,
  rows,
}: {
  headingId: string;
  caption: string;
  columns: TableColumn[];
  rows: TableRow[];
}) {
  return (
    <div
      role="region"
      aria-labelledby={headingId}
      tabIndex={0}
      className="compare-table-wrapper"
    >
      <table className="compare-table">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr>
            <th scope="col" className="compare-feature-col">
              Feature
            </th>
            {columns.map((col) => (
              <th
                key={col.key}
                scope="col"
                data-rapto-col={col.isRapto ? "true" : undefined}
              >
                <div className="flex items-center gap-2">
                  {col.isRapto && (
                    <span
                      aria-hidden="true"
                      className="w-2 h-2 rounded-full bg-[var(--accent)] shrink-0 shadow-[0_0_10px_var(--accent-glow)]"
                    />
                  )}
                  {col.href ? (
                    <Link
                      href={col.href}
                      className="inline-flex items-center gap-1 hover:text-[var(--accent)] transition-colors group"
                    >
                      <span>{col.label}</span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 transition-opacity"
                      />
                    </Link>
                  ) : (
                    <span>{col.label}</span>
                  )}
                </div>
                {col.sublabel && (
                  <div className="text-[11px] font-normal text-[var(--foreground-muted)] mt-0.5">
                    {col.sublabel}
                  </div>
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.feature}>
              <th scope="row" className="compare-feature-cell">
                <div className="font-medium text-sm text-[var(--foreground)] leading-snug">
                  {row.feature}
                </div>
                {row.hint && (
                  <div className="text-xs font-normal text-[var(--foreground-muted)] mt-0.5">
                    {row.hint}
                  </div>
                )}
              </th>
              {row.cells.map((cell, idx) => {
                const col = columns[idx];
                return (
                  <td
                    key={col.key}
                    data-col-label={col.label}
                    data-rapto-col={col.isRapto ? "true" : undefined}
                  >
                    <StatusCell cell={cell} isRapto={col.isRapto} />
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

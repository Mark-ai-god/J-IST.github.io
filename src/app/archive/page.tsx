import type { Metadata } from "next";
import Link from "next/link";
import { journalIssues } from "@/data/issues";

export const metadata: Metadata = {
  title: "Archive",
  description: "Browse previous volumes and issues of JIST.",
};

const years = Array.from(new Set(journalIssues.map((issue) => issue.year))).sort(
  (firstYear, secondYear) => secondYear - firstYear,
);

type ArchivePageProps = {
  searchParams: Promise<{ year?: string }>;
};

export default async function ArchivePage({ searchParams }: ArchivePageProps) {
  const { year: requestedYear } = await searchParams;
  const numericYear = Number(requestedYear);
  const selectedYear = years.includes(numericYear) ? numericYear : null;
  const visibleYears = selectedYear ? [selectedYear] : years;

  return (
    <>
      <section className="border-b border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-blue-700">
            Journal Archive
          </p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight">
            {selectedYear ? `${selectedYear} Volumes and Issues` : "Volumes and Issues"}
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">
            {selectedYear
              ? `Browse all published contents from ${selectedYear}.`
              : "Browse the complete contents of published issues by year and volume."}
          </p>
          {selectedYear && (
            <Link
              className="mt-5 inline-flex font-semibold text-blue-700 hover:text-[#0b2948]"
              href="/archive"
            >
              ← Browse all issues
            </Link>
          )}
        </div>
      </section>

      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-5xl px-5 lg:px-8">
          <div className="space-y-14">
            {visibleYears.map((year) => {
              const issuesForYear = journalIssues.filter(
                (issue) => issue.year === year,
              );

              return (
                <section key={year} aria-labelledby={`year-${year}`}>
                  <h2
                    className="border-b-2 border-[#0b2948] pb-3 text-3xl font-semibold"
                    id={`year-${year}`}
                  >
                    {year}
                  </h2>

                  <div className="mt-8 space-y-10">
                    {issuesForYear.map((issue) => (
                      <div key={`${issue.volume}-${issue.issue}`}>
                        <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-slate-200 pb-4">
                          <h3 className="text-2xl font-semibold">
                            Volume {issue.volume}, Issue {issue.issue}
                          </h3>
                          <p className="text-sm text-slate-500">
                            {issue.articles.length} {issue.articles.length === 1 ? "paper" : "papers"}
                          </p>
                        </div>

                        <div className="divide-y divide-slate-200">
                          {issue.articles.map((article) => (
                            <article className="py-6" key={article.title}>
                              <div className="flex flex-wrap items-center gap-2 text-sm">
                                <span className="font-semibold uppercase tracking-wide text-blue-700">
                                  Paper
                                </span>
                                <span className="text-slate-400">•</span>
                                <span className="text-slate-500">
                                  pp. {article.pages}
                                </span>
                              </div>
                              <h4 className="mt-2 text-xl font-semibold leading-7">
                                {article.title}
                              </h4>
                              <p className="mt-3 leading-7 text-slate-600">
                                {article.authors}
                              </p>
                            </article>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

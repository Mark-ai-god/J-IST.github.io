import type { Metadata } from "next";
import Link from "next/link";
import { currentIssue } from "@/data/issues";

export const metadata: Metadata = {
  title: "Current Issue",
};

export default function CurrentIssuePage() {
  return (
    <>
      <section className="border-b border-slate-200 bg-slate-50" id="volume-3-issue-2">
        <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-blue-700">Current Issue</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight">
            Volume {currentIssue.volume}, Issue {currentIssue.issue}
          </h1>
          <p className="mt-4 text-lg text-slate-600">{currentIssue.year}</p>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-16" id="articles">
        <div className="mx-auto max-w-5xl px-5 lg:px-8">
          <div className="flex items-end justify-between gap-5 border-b-2 border-[#0b2948] pb-4">
            <h2 className="text-3xl font-semibold">Contents</h2>
            <Link className="font-semibold text-blue-700 hover:text-[#0b2948]" href="/archive">View Archive</Link>
          </div>
          <div className="divide-y divide-slate-200">
            {currentIssue.articles.map((article) => (
              <article className="py-7" key={article.title}>
                <p className="text-sm font-semibold uppercase tracking-wide text-blue-700">Paper · pp. {article.pages}</p>
                <h3 className="mt-3 text-2xl font-semibold leading-8">{article.title}</h3>
                <p className="mt-3 leading-7 text-slate-600">{article.authors}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

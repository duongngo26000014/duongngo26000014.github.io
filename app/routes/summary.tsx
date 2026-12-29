import { Link } from "react-router";
import { ArrowLeft, ArrowRight, BookOpen, Cpu, Lightbulb } from "lucide-react";
import type { Route } from "./+types/summary";
import { ASSIGNMENTS } from "../data/portfolio";
import { textContent } from "../constants";

export function meta({}: Route.MetaArgs) {
  return [
    { title: textContent.summaryPage.metaTitle },
    {
      name: "description",
      content: textContent.summaryPage.metaDescription,
    },
  ];
}

export default function SummaryPage() {
  const takeaways = [
    {
      icon: BookOpen,
      title: textContent.summaryPage.takeaway1Title,
      body: textContent.summaryPage.takeaway1Body,
    },
    {
      icon: Cpu,
      title: textContent.summaryPage.takeaway2Title,
      body: textContent.summaryPage.takeaway2Body,
    },
    {
      icon: Lightbulb,
      title: textContent.summaryPage.takeaway3Title,
      body: textContent.summaryPage.takeaway3Body,
    },
  ];

  return (
    <main className="mx-auto max-w-[1160px] px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
      {/* Top utility row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 rounded-md bg-[#EAE6DF] px-3.5 py-1.5 text-xs font-medium text-[#1A1715] hover:bg-[#E0DBD2] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{textContent.summaryPage.backToHome}</span>
        </Link>

        <p className="font-mono text-[10px] sm:text-[11px] tracking-[0.14em] text-[#7A746E] uppercase">
          {textContent.summaryPage.badgeLabel}
        </p>
      </div>

      {/* Header */}
      <header className="mt-7 sm:mt-8 max-w-2xl">
        <p className="font-mono text-[10px] sm:text-[11px] tracking-[0.16em] text-[#C85A32] uppercase">
          {textContent.summaryPage.eyebrow}
        </p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight text-[#1A1715] sm:text-5xl">
          {textContent.summaryPage.heading}
        </h1>
        <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#5E5852]">
          {textContent.summaryPage.intro}
        </p>
      </header>

      {/* Key Takeaways */}
      <section aria-label={textContent.summaryPage.takeawaysHeading} className="mt-10">
        <p className="font-mono text-[10px] sm:text-[11px] tracking-[0.16em] text-[#C85A32] uppercase">
          {textContent.summaryPage.takeawaysHeading}
        </p>

        <div className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-3">
          {takeaways.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-xl bg-[#EFECE6] p-6 border border-[#E5E0D7]"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#E85322]/12 text-[#C85A32]">
                  <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <h2 className="mt-4 text-base font-semibold text-[#1A1715]">
                  {item.title}
                </h2>
                <p className="mt-2 text-xs sm:text-[13px] leading-relaxed text-[#5E5852]">
                  {item.body}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Per-Project Reflections Placeholder List */}
      <section
        aria-label={textContent.summaryPage.reflectionsHeading}
        className="mt-10 rounded-2xl bg-[#EFECE6] p-6 sm:p-8 border border-[#E5E0D7]"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <p className="font-mono text-[10px] sm:text-[11px] tracking-[0.16em] text-[#C85A32] uppercase">
            {textContent.summaryPage.reflectionsHeading}
          </p>
          <p className="text-xs text-[#6E6862]">
            {textContent.summaryPage.reflectionsPlaceholder}
          </p>
        </div>

        <div className="mt-5 divide-y divide-[#DFDAD0]">
          {ASSIGNMENTS.map((assignment) => (
            <Link
              key={assignment.id}
              to={`/assignments/${assignment.id}`}
              className="group flex items-center justify-between gap-4 py-3.5 transition-colors hover:bg-[#E7E3DB]/60 px-2 -mx-2 rounded-lg"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span
                  className="h-2.5 w-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: assignment.color }}
                />
                <span className="font-mono text-[11px] text-[#8E8882] shrink-0">
                  {assignment.youtubeId ? textContent.video.badge : assignment.number}
                </span>
                <span className="truncate text-sm font-semibold text-[#1A1715] group-hover:text-[#C85A32] transition-colors">
                  {assignment.title}
                </span>
                <span className="hidden sm:inline truncate text-xs text-[#6E6862]">
                  — {assignment.summary}
                </span>
              </div>

              <ArrowRight
                className="h-4 w-4 shrink-0 text-[#8E8882] group-hover:text-[#C85A32] transition-colors"
                aria-hidden="true"
              />
            </Link>
          ))}
        </div>
      </section>

      {/* Bottom Footer Row */}
      <footer className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#E8E4DC] pt-6">
        <p className="font-mono text-[10px] sm:text-[11px] tracking-[0.14em] text-[#8E8882] uppercase">
          {textContent.summaryPage.footerLabel}
        </p>

        <Link
          to={`/assignments/${ASSIGNMENTS[1].id}`}
          className="inline-flex items-center gap-1.5 rounded-md bg-[#EAE6DF] px-4 py-2 text-xs font-medium text-[#1A1715] hover:bg-[#E0DBD2] transition-colors"
        >
          <span>{textContent.summaryPage.exploreFirstAssignment}</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </footer>
    </main>
  );
}

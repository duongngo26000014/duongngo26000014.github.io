import type { ReactNode } from "react";
import { Link } from "react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ASSIGNMENTS, type AssignmentItem } from "../../data/portfolio";
import { textContent } from "../../constants";

export interface VideoTemplateProps {
  assignment: AssignmentItem;
  assignmentIndex: number;
  /** Optional custom content rendered below the video overview */
  children?: ReactNode;
}

export function VideoTemplate({
  assignment,
  assignmentIndex,
  children,
}: VideoTemplateProps) {
  const prevAssignment =
    assignmentIndex > 0 ? ASSIGNMENTS[assignmentIndex - 1] : null;
  const nextAssignment =
    assignmentIndex < ASSIGNMENTS.length - 1
      ? ASSIGNMENTS[assignmentIndex + 1]
      : null;

  return (
    <main className="mx-auto max-w-[1160px] px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
      {/* Top utility row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 rounded-md bg-[#EAE6DF] px-3.5 py-1.5 text-xs font-medium text-[#1A1715] hover:bg-[#E0DBD2] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{textContent.assignmentPage.backToHome}</span>
        </Link>

        <p className="font-mono text-[10px] sm:text-[11px] tracking-[0.14em] text-[#7A746E] uppercase">
          {textContent.video.badge}
        </p>
      </div>

      {/* Video Header */}
      <header className="mt-7 sm:mt-8">
        <p className="font-mono text-[10px] sm:text-[11px] tracking-[0.16em] text-[#C85A32] uppercase">
          {assignment.category} &nbsp;/&nbsp; {assignment.year}
        </p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight text-[#1A1715] sm:text-5xl">
          {assignment.title}
        </h1>
      </header>

      {/* Centered 100%-width video embed + overview */}
      <div className="mt-6 lg:mt-8 space-y-6">
        <div className="mx-auto w-full overflow-hidden rounded-2xl bg-black shadow-sm aspect-video">
          <iframe
            src={`https://www.youtube.com/embed/${assignment.youtubeId ?? ""}`}
            title={assignment.title}
            className="h-full w-full border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>

        <div className="rounded-xl bg-[#EFECE6] p-6 sm:p-7">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
            <div className="md:col-span-7">
              <p className="font-mono text-[10px] sm:text-[11px] tracking-[0.16em] text-[#C85A32] uppercase">
                {textContent.assignmentPage.overviewHeading}
              </p>
              <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-[#3A3531]">
                {assignment.summary}
              </p>
            </div>
            <div className="md:col-span-5 md:border-l md:border-[#DFDAD0] md:pl-6">
              <p className="font-mono text-[10px] sm:text-[11px] tracking-[0.16em] text-[#8E8882] uppercase">
                {textContent.assignmentPage.deliverablesHeading}
              </p>
              <p className="mt-2.5 text-xs sm:text-[13px] leading-relaxed text-[#5E5852]">
                {assignment.deliverablesText}
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {assignment.deliverables.map((item) => (
                  <span
                    key={item}
                    className="rounded-full bg-[#E5E0D7] px-2.5 py-1 text-[11px] font-medium text-[#3A3531]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Custom per-video content */}
      {children && <div className="mt-8">{children}</div>}

      {/* Bottom Archive Footer */}
      <footer className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#E8E4DC] pt-6">
        <p className="font-mono text-[10px] sm:text-[11px] tracking-[0.14em] text-[#8E8882] uppercase">
          {textContent.assignmentPage.footerLabel}
        </p>

        <div className="flex items-center gap-2.5">
          {prevAssignment && (
            <Link
              to={`/assignments/${prevAssignment.id}`}
              className="inline-flex items-center gap-1.5 rounded-md bg-[#EAE6DF] px-4 py-2 text-xs font-medium text-[#1A1715] hover:bg-[#E0DBD2] transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {textContent.assignmentPage.navLabelPrefix} {Number(prevAssignment.number)}
              </span>
            </Link>
          )}
          {nextAssignment && (
            <Link
              to={`/assignments/${nextAssignment.id}`}
              className="inline-flex items-center gap-1.5 rounded-md bg-[#EAE6DF] px-4 py-2 text-xs font-medium text-[#1A1715] hover:bg-[#E0DBD2] transition-colors"
            >
              <span>
                {textContent.assignmentPage.navLabelPrefix} {Number(nextAssignment.number)}
              </span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          )}
        </div>
      </footer>
    </main>
  );
}

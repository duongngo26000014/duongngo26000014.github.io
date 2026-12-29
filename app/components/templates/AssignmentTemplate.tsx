import type { ReactNode } from "react";
import { Link } from "react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ASSIGNMENTS, type AssignmentItem } from "../../data/portfolio";
import { textContent } from "../../constants";

export interface AssignmentTemplateProps {
  assignment: AssignmentItem;
  assignmentIndex: number;
  /** Optional custom content rendered below the main 2-column overview */
  children?: ReactNode;
}

function ConcentricArtwork({
  assignment,
  index,
}: {
  assignment: AssignmentItem;
  index: number;
}) {
  const radii = [26, 44, 62, 80, 98, 116, 134, 152, 170, 188];
  const centerX = 330 - (index % 2) * 18;
  const centerY = 175 + ((index % 3) - 1) * 10;

  return (
    <div
      className="relative flex aspect-[16/10] w-full flex-col justify-end overflow-hidden rounded-2xl p-6 sm:p-8 lg:p-10 shadow-sm"
      style={{ backgroundColor: assignment.cardBg }}
    >
      <svg
        viewBox="0 0 480 320"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        {radii.map((r, i) => (
          <circle
            key={r}
            cx={centerX}
            cy={centerY}
            r={r}
            stroke={assignment.accentColor}
            strokeOpacity={0.35 + (i % 2) * 0.12}
            strokeWidth="1.25"
          />
        ))}
      </svg>

      <div className="relative z-10 max-w-xs sm:max-w-sm">
        <p
          className="font-mono text-[10px] sm:text-[11px] tracking-[0.16em] uppercase"
          style={{ color: assignment.accentColor }}
        >
          {textContent.assignmentPage.artworkEyebrowPrefix} {assignment.number}
        </p>
        <h2
          className="mt-1.5 text-3xl font-extrabold uppercase tracking-tight leading-[0.94] sm:text-4xl lg:text-[2.75rem]"
          style={{ color: assignment.accentColor }}
        >
          {assignment.title}
        </h2>
      </div>
    </div>
  );
}

export function AssignmentTemplate({
  assignment,
  assignmentIndex,
  children,
}: AssignmentTemplateProps) {
  const prevAssignment =
    assignmentIndex > 0 ? ASSIGNMENTS[assignmentIndex - 1] : null;
  const nextAssignment =
    assignmentIndex < ASSIGNMENTS.length - 1
      ? ASSIGNMENTS[assignmentIndex + 1]
      : null;
  const totalCount = String(ASSIGNMENTS.length - 1).padStart(2, "0");

  const videoLabel = "VIDEO";
  const assignmentLabel = "BÀI TẬP";
  const label = assignmentIndex === 0 ? videoLabel : `${assignmentLabel} ${assignment.number} / ${totalCount}`;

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
          {label}
        </p>
      </div>

      {/* Assignment Header */}
      <header className="mt-7 sm:mt-8">
        <p className="font-mono text-[10px] sm:text-[11px] tracking-[0.16em] text-[#C85A32] uppercase">
          {assignment.category} &nbsp;/&nbsp; {assignment.year}
        </p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight text-[#1A1715] sm:text-5xl">
          {assignment.title}
        </h1>
      </header>

      {/* Main 2-column overview */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:mt-8 lg:grid-cols-12 lg:gap-8 items-start">
        <div className="lg:col-span-7">
          <ConcentricArtwork assignment={assignment} index={assignmentIndex} />
        </div>

        <aside className="lg:col-span-5">
          <div className="rounded-xl bg-[#EFECE6] p-6 sm:p-7">
            <p className="font-mono text-[10px] sm:text-[11px] tracking-[0.16em] text-[#C85A32] uppercase">
              {textContent.assignmentPage.overviewHeading}
            </p>
            <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#3A3531]">
              {assignment.summary}
            </p>

            <div className="my-5 border-t border-[#DFDAD0]" />

            <p className="font-mono text-[10px] sm:text-[11px] tracking-[0.16em] text-[#8E8882] uppercase">
              {textContent.assignmentPage.deliverablesHeading}
            </p>
            <p className="mt-2.5 text-xs sm:text-[13px] leading-relaxed text-[#5E5852]">
              {assignment.deliverablesText}
            </p>

            <div className="mt-4 flex flex-wrap gap-1.5">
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
        </aside>
      </div>

      {/* Custom per-assignment content */}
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
                {prevAssignment.youtubeId
                  ? textContent.video.navLabel
                  : `${textContent.assignmentPage.navLabelPrefix} ${Number(prevAssignment.number)}`}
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

import type { ReactNode } from "react";
import { Link } from "react-router";
import { ArrowLeft } from "lucide-react";
import { ASSIGNMENTS, type AssignmentItem } from "../../data/portfolio";
import { textContent } from "../../constants";
import { AssignmentPagination } from "./AssignmentPagination";

export interface AssignmentTemplateProps {
  assignment: AssignmentItem;
  assignmentIndex: number;
  /** Content rendered below the assignment header */
  children?: ReactNode;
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
  const label =
    assignmentIndex === 0
      ? videoLabel
      : `${assignmentLabel} ${assignment.number} / ${totalCount}`;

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

        <div className="flex flex-wrap items-center gap-3">
          <p className="font-mono text-[10px] sm:text-[11px] tracking-[0.14em] text-[#7A746E] uppercase">
            {label}
          </p>
          <AssignmentPagination
            prevAssignment={prevAssignment}
            nextAssignment={nextAssignment}
            compact
          />
        </div>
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

      {/* Per-assignment content */}
      {children && <div className="mt-6 lg:mt-8">{children}</div>}

      {/* Bottom Archive Footer */}
      <footer className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#E8E4DC] pt-6">
        <p className="font-mono text-[10px] sm:text-[11px] tracking-[0.14em] text-[#8E8882] uppercase">
          {textContent.assignmentPage.footerLabel}
        </p>

        <AssignmentPagination
          prevAssignment={prevAssignment}
          nextAssignment={nextAssignment}
        />
      </footer>
    </main>
  );
}

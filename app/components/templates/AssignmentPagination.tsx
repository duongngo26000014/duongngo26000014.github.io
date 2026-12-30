import { Link } from "react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { AssignmentItem } from "../../data/portfolio";
import { textContent } from "../../constants";

interface AssignmentPaginationProps {
  prevAssignment: AssignmentItem | null;
  nextAssignment: AssignmentItem | null;
  compact?: boolean;
}

export function AssignmentPagination({
  prevAssignment,
  nextAssignment,
  compact = false,
}: AssignmentPaginationProps) {
  if (!prevAssignment && !nextAssignment) return null;

  const buttonPadding = compact ? "px-3 py-1.5" : "px-4 py-2";
  const buttonClass = `inline-flex items-center gap-1.5 rounded-md bg-[#EAE6DF] ${buttonPadding} text-xs font-medium text-[#1A1715] hover:bg-[#E0DBD2] transition-colors`;

  return (
    <div className="flex items-center gap-2">
      {prevAssignment && (
        <Link to={`/assignments/${prevAssignment.id}`} className={buttonClass}>
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>
            {prevAssignment.youtubeId
              ? textContent.video.navLabel
              : `${textContent.assignmentPage.navLabelPrefix} ${Number(prevAssignment.number)}`}
          </span>
        </Link>
      )}
      {nextAssignment && (
        <Link to={`/assignments/${nextAssignment.id}`} className={buttonClass}>
          <span>
            {nextAssignment.youtubeId
              ? textContent.video.navLabel
              : `${textContent.assignmentPage.navLabelPrefix} ${Number(nextAssignment.number)}`}
          </span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}

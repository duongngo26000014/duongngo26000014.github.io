import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { ASSIGNMENTS } from "../data/portfolio";
import { textContent } from "../constants";

interface AssignmentStreamProps {
  activeAssignmentId?: string;
}

function AssignmentMotif({ index }: { index: number }) {
  const offsets = [0, 7, 14, 21, 28];
  const rotate = (index * 18) % 90;
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className="h-full w-full opacity-75 transition-transform duration-300 group-hover:scale-105"
      aria-hidden="true"
    >
      <g transform={`rotate(${rotate - 12} 32 32)`}>
        {offsets.map((offset, i) => (
          <circle
            key={i}
            cx={18 + offset * 0.95}
            cy={34 - Math.sin(i * 0.9) * 5}
            r={11 + (i % 2) * 2}
            stroke="rgba(255,255,255,0.65)"
            strokeWidth="1.25"
          />
        ))}
      </g>
    </svg>
  );
}

export function AssignmentStream({
  activeAssignmentId = ASSIGNMENTS[0].id,
}: AssignmentStreamProps) {
  return (
    <section id="assignments" aria-label={textContent.assignmentStream.ariaLabel}>
      {/* Section Header */}
      <div className="flex flex-wrap items-end justify-between gap-2 pb-4">
        <div>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#1A1715] sm:text-[1.75rem]">
            {textContent.assignmentStream.heading}
          </h2>
        </div>

        <a
          href="#assignment-list"
          className="font-mono text-[10px] sm:text-[11px] tracking-[0.14em] text-[#7A746E] uppercase hover:text-[#1A1715] transition-colors"
        >
          {String(ASSIGNMENTS.length).padStart(2, "0")}{" "}
          {textContent.assignmentStream.entriesSuffix}
        </a>
      </div>

      {/* Assignment List */}
      <div
        id="assignment-list"
        className="divide-y divide-[#E8E4DC] border-t border-b border-[#E8E4DC]"
      >
        {ASSIGNMENTS.map((assignment, index) => {
          const isActive = assignment.id === activeAssignmentId;

          return (
            <Link
              key={assignment.id}
              to={`/assignments/${assignment.id}`}
              className="group flex w-full items-center justify-between gap-4 py-4 sm:py-5 text-left transition-colors hover:bg-[#F2EFE8]/60 px-1.5 -mx-1.5 rounded-lg"
            >
              {/* Left: Thumbnail + Assignment Metadata */}
              <div className="flex items-center gap-4 min-w-0">
                <div
                  className="h-14 w-14 sm:h-16 sm:w-16 shrink-0 overflow-hidden rounded-lg shadow-xs"
                  style={{ backgroundColor: assignment.color }}
                >
                  <AssignmentMotif index={index} />
                </div>

                <div className="min-w-0">
                  <p className="font-mono text-[10px] tracking-[0.14em] text-[#8E8882] uppercase">
                    {assignment.youtubeId
                      ? textContent.video.badge
                      : `${textContent.assignmentStream.itemLabelPrefix} ${assignment.number}`}
                  </p>
                  <h3 className="mt-0.5 truncate text-base font-semibold text-[#1A1715] sm:text-[17px]">
                    {assignment.title}
                  </h3>
                  <p className="truncate text-xs text-[#6E6862] sm:text-[13px]">
                    {assignment.category}
                  </p>
                </div>
              </div>

              {/* Right: Waveform + Arrow button */}
              <div className="flex items-center gap-4 sm:gap-6 shrink-0">
                <div
                  aria-hidden="true"
                  className="hidden sm:flex h-8 items-center gap-[2.5px]"
                >
                  {assignment.waveform.map((height, barIdx) => {
                    const isHighlighted = barIdx < assignment.activeBarCount;
                    return (
                      <span
                        key={barIdx}
                        className={`w-[2px] rounded-full transition-colors duration-200 ${
                          isHighlighted
                            ? "bg-[#E85322]"
                            : isActive
                              ? "bg-[#B8B2A9]"
                              : "bg-[#CCC7BF] group-hover:bg-[#B2ACA3]"
                        }`}
                        style={{ height: `${Math.round(height * 28)}px` }}
                      />
                    );
                  })}
                </div>

                <span
                  aria-hidden="true"
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors ${
                    isActive
                      ? "bg-[#E85322] text-white"
                      : "bg-[#EFECE6] text-[#3A3531] group-hover:bg-[#E85322] group-hover:text-white"
                  }`}
                >
                  <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

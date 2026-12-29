import { useEffect } from "react";
import type { ProjectItem } from "../data/portfolio";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl bg-[#F8F7F2] p-6 sm:p-8 shadow-2xl border border-[#E5E0D7]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <span
              className="h-10 w-10 rounded-lg shrink-0"
              style={{ backgroundColor: project.color }}
            />
            <div>
              <p className="font-mono text-[10px] tracking-[0.14em] text-[#8E8882] uppercase">
                PROJECT {project.number} &nbsp;/&nbsp; {project.year}
              </p>
              <h3 className="text-xl font-bold tracking-tight text-[#1A1715]">
                {project.title}
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="rounded-full p-1.5 text-[#7A746E] hover:bg-[#EAE6DF] hover:text-[#1A1715] transition-colors cursor-pointer"
          >
            <svg viewBox="0 0 20 20" fill="none" className="h-5 w-5" aria-hidden="true">
              <path
                d="M5 5l10 10M15 5L5 15"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-[#4E4944]">
          {project.summary}
        </p>

        <div className="mt-5 border-t border-[#E5E0D7] pt-4">
          <p className="font-mono text-[10px] tracking-[0.14em] text-[#8E8882] uppercase">
            DELIVERABLES
          </p>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {project.deliverables.map((item) => (
              <span
                key={item}
                className="rounded-full bg-[#EFECE6] px-3 py-1 text-xs font-medium text-[#3A3531]"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

interface SummaryModalProps {
  open: boolean;
  onClose: () => void;
}

export function SummaryModal({ open, onClose }: SummaryModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Practice summary"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl bg-[#F8F7F2] p-6 sm:p-8 shadow-2xl border border-[#E5E0D7]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[10px] tracking-[0.16em] text-[#C85A32] uppercase">
              PRACTICE SUMMARY
            </p>
            <h3 className="mt-1 text-2xl font-bold tracking-tight text-[#1A1715]">
              Alex Rivera
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close summary"
            className="rounded-full p-1.5 text-[#7A746E] hover:bg-[#EAE6DF] hover:text-[#1A1715] transition-colors cursor-pointer"
          >
            <svg viewBox="0 0 20 20" fill="none" className="h-5 w-5" aria-hidden="true">
              <path
                d="M5 5l10 10M15 5L5 15"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-[#4E4944]">
          Independent designer based in Brooklyn, NY. Over the past eight years
          I&apos;ve partnered with cultural institutions, early-stage founders, and
          editorial teams to craft cohesive brand systems, digital products, and
          sound-reactive motion.
        </p>

        <div className="mt-5 grid grid-cols-2 gap-4 rounded-xl bg-[#EFECE6] p-4">
          <div>
            <p className="font-mono text-[10px] tracking-[0.14em] text-[#8E8882] uppercase">
              DISCIPLINES
            </p>
            <p className="mt-1 text-xs font-medium text-[#1A1715]">
              Visual identity, Product UI, Motion
            </p>
          </div>
          <div>
            <p className="font-mono text-[10px] tracking-[0.14em] text-[#8E8882] uppercase">
              AVAILABILITY
            </p>
            <p className="mt-1 text-xs font-medium text-[#C85A32]">
              Q1 / Q2 Select Commissions
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

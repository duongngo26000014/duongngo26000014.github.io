import { useState } from "react";
import { BookOpen, ChevronDown, FileText, ListOrdered, Play } from "lucide-react";
import type { AssignmentItem } from "../../data/portfolio";
import {
  ASSIGNMENT_01_STEPS,
  ASSIGNMENT_01_WIKI_INTRO,
} from "../../data/assignment01";
import { AssignmentTemplate } from "../templates/AssignmentTemplate";
import { Assignment01SlideshowModal } from "./Assignment01SlideshowModal";
import { PdfPreviewModal } from "./Assignment01PdfPreviewModal";
import { textContent } from "../../constants";

interface AssignmentProps {
  assignment: AssignmentItem;
  assignmentIndex: number;
}

export function Assignment01({ assignment, assignmentIndex }: AssignmentProps) {
  const [slideshowOpen, setSlideshowOpen] = useState(false);
  const [initialStepIndex, setInitialStepIndex] = useState(0);
  const [pdfOpen, setPdfOpen] = useState(false);
  const [openSteps, setOpenSteps] = useState<Set<number>>(() => new Set([1]));

  function openSlideshowAt(stepIdx: number) {
    setInitialStepIndex(stepIdx);
    setSlideshowOpen(true);
  }

  function toggleStep(stepNumber: number) {
    setOpenSteps((prev) => {
      const next = new Set(prev);
      if (next.has(stepNumber)) {
        next.delete(stepNumber);
      } else {
        next.add(stepNumber);
      }
      return next;
    });
  }

  function expandStep(stepNumber: number) {
    setOpenSteps((prev) => {
      if (prev.has(stepNumber)) return prev;
      const next = new Set(prev);
      next.add(stepNumber);
      return next;
    });
  }

  const allExpanded = openSteps.size === ASSIGNMENT_01_STEPS.length;

  function toggleAllSteps() {
    if (allExpanded) {
      setOpenSteps(new Set());
    } else {
      setOpenSteps(new Set(ASSIGNMENT_01_STEPS.map((s) => s.number)));
    }
  }

  return (
    <AssignmentTemplate
      assignment={assignment}
      assignmentIndex={assignmentIndex}
    >
      {ASSIGNMENT_01_STEPS.flatMap((step) =>
        step.frames.map((frame) => (
          <link
            key={`preload-${frame.image}`}
            rel="preload"
            as="image"
            href={frame.image}
          />
        ))
      )}

      <section aria-label="Nội dung wiki Bài tập 1" className="space-y-8">
        {/* Wiki Header + Slideshow Launch Card */}
        <div className="rounded-2xl border border-[#E5E0D7] bg-[#FAF8F4] p-6 sm:p-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
            <div className="max-w-2xl space-y-2.5">
              <div className="flex items-center gap-2 text-[#C85A32]">
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                <span className="font-mono text-[11px] tracking-[0.14em] uppercase">
                  {ASSIGNMENT_01_WIKI_INTRO.moduleTitle}
                </span>
              </div>
              <p className="text-sm sm:text-[15px] leading-relaxed text-[#3A3531]">
                {ASSIGNMENT_01_WIKI_INTRO.lead}
              </p>
              <p className="text-xs sm:text-[13px] leading-relaxed text-[#6E6862]">
                {ASSIGNMENT_01_WIKI_INTRO.sublead}
              </p>
            </div>

            <div className="flex flex-wrap shrink-0 items-center gap-2.5">
              <button
                type="button"
                onClick={() => openSlideshowAt(0)}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#E85322] px-4 py-2.5 text-xs font-semibold text-white shadow-xs hover:bg-[#D14619] transition-colors cursor-pointer"
              >
                <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                <span>Mở Slideshow (12 bước)</span>
              </button>

              <button
                type="button"
                onClick={() => setPdfOpen(true)}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#DFDAD0] bg-[#EFECE6] px-4 py-2.5 text-xs font-semibold text-[#1A1715] hover:bg-[#E5E0D7] transition-colors cursor-pointer"
              >
                <FileText className="h-3.5 w-3.5 text-[#C85A32]" aria-hidden="true" />
                <span>Xem file PDF</span>
              </button>
            </div>
          </div>

          {/* Wiki Table of Contents */}
          <div className="mt-6 border-t border-[#E8E2D9] pt-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-[#8E8882]">
                <ListOrdered className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="font-mono text-[10px] tracking-[0.14em] uppercase">
                  Mục lục (12 yêu cầu)
                </span>
              </div>

              <button
                type="button"
                onClick={toggleAllSteps}
                className="font-mono text-[10px] tracking-[0.12em] text-[#C85A32] uppercase hover:text-[#A84420] transition-colors cursor-pointer"
              >
                {allExpanded ? "Thu gọn tất cả" : "Mở tất cả"}
              </button>
            </div>
            <nav
              aria-label="Mục lục các bước"
              className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3"
            >
              {ASSIGNMENT_01_STEPS.map((step) => (
                <a
                  key={step.number}
                  href={`#buoc-${step.number}`}
                  onClick={() => expandStep(step.number)}
                  className="flex items-center gap-2.5 rounded-lg bg-[#EFECE6] px-3 py-2 text-xs text-[#3A3531] hover:bg-[#E5E0D7] hover:text-[#1A1715] transition-colors"
                >
                  <span className="font-mono text-[10px] font-semibold text-[#C85A32]">
                    {String(step.number).padStart(2, "0")}
                  </span>
                  <span className="truncate font-medium">{step.title}</span>
                </a>
              ))}
            </nav>
          </div>
        </div>

        {/* 12 Collapsible Accordions */}
        <div className="space-y-3">
          {ASSIGNMENT_01_STEPS.map((step, stepIdx) => {
            const isOpen = openSteps.has(step.number);
            return (
              <article
                key={step.number}
                id={`buoc-${step.number}`}
                className="scroll-mt-20 overflow-hidden rounded-2xl border border-[#E5E0D7] bg-[#EFECE6]"
              >
                <div className="flex items-center justify-between gap-3 px-5 py-4 sm:px-6">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleStep(step.number)}
                    className="flex flex-1 items-center gap-3 text-left min-w-0 cursor-pointer group"
                  >
                    <span className="inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-md bg-[#E85322] px-2 font-mono text-xs font-semibold text-white">
                      {String(step.number).padStart(2, "0")}
                    </span>
                    <h2 className="truncate text-base sm:text-lg font-bold tracking-tight text-[#1A1715] group-hover:text-[#C85A32] transition-colors">
                      {step.title}
                    </h2>
                    <span className="hidden sm:inline font-mono text-[10px] text-[#8E8882] shrink-0">
                      ({step.frames.length} ảnh)
                    </span>
                  </button>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => openSlideshowAt(stepIdx)}
                      className="inline-flex items-center gap-1.5 rounded-md bg-[#FAF8F4] px-3 py-1.5 text-xs font-medium text-[#C85A32] border border-[#E5E0D7] hover:bg-white transition-colors cursor-pointer"
                    >
                      <Play className="h-3 w-3 fill-current" aria-hidden="true" />
                      <span className="hidden sm:inline">Xem slideshow</span>
                    </button>

                    <button
                      type="button"
                      aria-label={isOpen ? `Thu gọn bước ${step.number}` : `Mở bước ${step.number}`}
                      aria-expanded={isOpen}
                      onClick={() => toggleStep(step.number)}
                      className="rounded-md p-1.5 text-[#5E5852] hover:bg-[#E5E0D7] hover:text-[#1A1715] transition-colors cursor-pointer"
                    >
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>

                {isOpen && (
                  <div className="border-t border-[#DFDAD0] p-5 sm:p-6 space-y-5 bg-[#F4F1EA]">
                    {step.frames.map((frame, frameIdx) => (
                      <figure
                        key={frame.image}
                        className="overflow-hidden rounded-xl border border-[#E0DBD2] bg-[#FAF8F4]"
                      >
                        <div className="bg-[#181615]/5 p-2 sm:p-3 flex justify-center">
                          <img
                            src={frame.image}
                            alt={`Bước ${step.number}.${frameIdx + 1}: ${step.title}`}
                            loading="lazy"
                            className="max-h-[460px] w-auto rounded-lg object-contain shadow-xs"
                          />
                        </div>
                        <figcaption className="border-t border-[#E8E4DC] px-4 py-3.5 sm:px-5 text-sm leading-relaxed text-[#3A3531]">
                          {frame.caption}
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>

      <Assignment01SlideshowModal
        open={slideshowOpen}
        initialStepIndex={initialStepIndex}
        onClose={() => setSlideshowOpen(false)}
      />

      <PdfPreviewModal
        open={pdfOpen}
        title={assignment.title}
        previewUrl={textContent.assignment1.pdfPreviewUrl}
        externalUrl={textContent.assignment1.pdfExternalUrl}
        onClose={() => setPdfOpen(false)}
      />
    </AssignmentTemplate>
  );
}

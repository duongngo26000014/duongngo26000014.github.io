import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { ASSIGNMENT_01_STEPS } from "../../data/assignment01";

interface Assignment01SlideshowModalProps {
  open: boolean;
  initialStepIndex?: number;
  onClose: () => void;
}

export function Assignment01SlideshowModal({
  open,
  initialStepIndex = 0,
  onClose,
}: Assignment01SlideshowModalProps) {
  const [stepIndex, setStepIndex] = useState(initialStepIndex);
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) {
      setStepIndex(initialStepIndex);
    }
  }, [open, initialStepIndex]);

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: 0 });
  }, [stepIndex, open]);

  useEffect(() => {
    if (!open) return;

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowRight") {
        setStepIndex((prev) =>
          prev < ASSIGNMENT_01_STEPS.length - 1 ? prev + 1 : prev
        );
      } else if (e.key === "ArrowLeft") {
        setStepIndex((prev) => (prev > 0 ? prev - 1 : prev));
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const totalSteps = ASSIGNMENT_01_STEPS.length;
  const currentStep = ASSIGNMENT_01_STEPS[stepIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Slideshow Bước ${currentStep.number}: ${currentStep.title}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-3 sm:p-5 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#DFDAD0] bg-[#F8F7F2] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#E5E0D7] bg-[#EFECE6] px-5 py-4 sm:px-6">
          <div className="min-w-0">
            <p className="font-mono text-[10px] sm:text-[11px] tracking-[0.14em] text-[#C85A32] uppercase">
              BƯỚC {String(currentStep.number).padStart(2, "0")} / {totalSteps}
            </p>
            <h2 className="mt-1 truncate text-lg sm:text-xl font-bold tracking-tight text-[#1A1715]">
              {currentStep.number}. {currentStep.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng slideshow"
            className="rounded-full p-1.5 text-[#7A746E] hover:bg-[#E2DDD4] hover:text-[#1A1715] transition-colors cursor-pointer shrink-0"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* 12-Step Quick Jump Strip */}
        <div className="flex items-center gap-1.5 overflow-x-auto border-b border-[#E8E4DC] bg-[#FAF8F4] px-5 py-2.5 sm:px-6">
          {ASSIGNMENT_01_STEPS.map((step, idx) => {
            const active = idx === stepIndex;
            return (
              <button
                key={step.number}
                type="button"
                onClick={() => setStepIndex(idx)}
                title={`${step.number}. ${step.title}`}
                className={`shrink-0 rounded-md px-2.5 py-1 font-mono text-[11px] font-medium transition-colors cursor-pointer ${
                  active
                    ? "bg-[#E85322] text-white"
                    : "bg-[#EFECE6] text-[#5E5852] hover:bg-[#E5E0D7] hover:text-[#1A1715]"
                }`}
              >
                {String(step.number).padStart(2, "0")}
              </button>
            );
          })}
        </div>

        {/* Left / Right Step Controls below top pagination */}
        <div className="flex items-center justify-between gap-3 border-b border-[#E5E0D7] bg-[#EFECE6] px-5 py-2.5 sm:px-6">
          <button
            type="button"
            disabled={stepIndex === 0}
            onClick={() => setStepIndex((prev) => prev - 1)}
            className="inline-flex items-center gap-1.5 rounded-md bg-[#E5E0D7] px-3.5 py-1.5 text-xs font-medium text-[#1A1715] hover:bg-[#D8D2C7] disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Bước trước</span>
          </button>

          <span className="font-mono text-[11px] text-[#7A746E]">
            {stepIndex + 1} / {totalSteps}
          </span>

          <button
            type="button"
            disabled={stepIndex === totalSteps - 1}
            onClick={() => setStepIndex((prev) => prev + 1)}
            className="inline-flex items-center gap-1.5 rounded-md bg-[#E85322] px-4 py-1.5 text-xs font-medium text-white hover:bg-[#D14619] disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
          >
            <span>Bước sau</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Body: All images & guiding text for the current step */}
        <div ref={bodyRef} className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-5">
          {currentStep.frames.map((frame, frameIdx) => (
            <figure
              key={frame.image}
              className="overflow-hidden rounded-xl border border-[#E5E0D7] bg-[#FAF8F4]"
            >
              <div className="flex justify-center bg-[#181615]/5 p-2 sm:p-3">
                <img
                  src={frame.image}
                  alt={`Bước ${currentStep.number}.${frameIdx + 1}: ${currentStep.title}`}
                  className="max-h-[52vh] w-auto rounded-lg object-contain shadow-xs"
                />
              </div>
              <figcaption className="border-t border-[#E8E4DC] bg-[#EFECE6]/70 px-4 py-3.5 sm:px-5 text-sm leading-relaxed text-[#1A1715]">
                {frame.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </div>
  );
}

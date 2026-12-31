import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Maximize2, X } from "lucide-react";
import { ASSIGNMENT_01_STEPS } from "../../data/assignment01";
import { Modal } from "../Modal";

interface Assignment01SlideshowModalProps {
  open: boolean;
  initialStepIndex?: number;
  onClose: () => void;
}

interface FullscreenImage {
  src: string;
  alt: string;
  caption: string;
}

export function Assignment01SlideshowModal({
  open,
  initialStepIndex = 0,
  onClose,
}: Assignment01SlideshowModalProps) {
  const [stepIndex, setStepIndex] = useState(initialStepIndex);
  // The image is kept after closing so the lightbox can fade out with its content.
  const [fullscreenImage, setFullscreenImage] = useState<FullscreenImage | null>(
    null
  );
  const [fullscreenOpen, setFullscreenOpen] = useState(false);
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) {
      setStepIndex(initialStepIndex);
      setFullscreenOpen(false);
    }
  }, [open, initialStepIndex]);

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: 0 });
  }, [stepIndex, open]);

  useEffect(() => {
    if (!open) return;

    function handleKeyDown(e: KeyboardEvent) {
      if (fullscreenOpen) {
        if (e.key === "Escape") {
          setFullscreenOpen(false);
        }
        return;
      }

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
  }, [open, fullscreenOpen, onClose]);

  const totalSteps = ASSIGNMENT_01_STEPS.length;
  const currentStep = ASSIGNMENT_01_STEPS[stepIndex];

  return (
    <>
      <Modal
        open={open}
        onClose={onClose}
        ariaLabel={`Slideshow Bước ${currentStep.number}: ${currentStep.title}`}
        closeOnEscape={false}
        panelClassName="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#DFDAD0] bg-[#F8F7F2] shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#E5E0D7] bg-[#EFECE6] px-5 py-4 sm:px-6">
          <div className="min-w-0">
            <p className="font-mono text-[10px] sm:text-[11px] tracking-[0.14em] text-[#C85A32] uppercase">
              BƯỚC {String(currentStep.number).padStart(2, "0")} / {totalSteps}
            </p>
            <h2 className="mt-1 truncate text-lg sm:text-xl font-bold tracking-tight text-[#1A1715]">
              {currentStep.title}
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
        <div className="flex flex-wrap items-center justify-center gap-1.5 border-b border-[#E8E4DC] bg-[#FAF8F4] px-5 py-2.5 sm:px-6">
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
          {currentStep.frames.map((frame, frameIdx) => {
            const alt = `Bước ${currentStep.number}.${frameIdx + 1}: ${currentStep.title}`;
            return (
              <figure
                key={frame.image}
                className="overflow-hidden rounded-xl border border-[#E5E0D7] bg-[#FAF8F4]"
              >
                <div className="group relative flex justify-center bg-[#181615]/5 p-2 sm:p-3">
                  <button
                    type="button"
                    onClick={() => {
                      setFullscreenImage({
                        src: frame.image,
                        alt,
                        caption: frame.caption,
                      });
                      setFullscreenOpen(true);
                    }}
                    aria-label={`Xem toàn màn hình ${alt}`}
                    className="relative cursor-zoom-in focus:outline-none"
                  >
                    <img
                      src={frame.image}
                      alt={alt}
                      className="max-h-[52vh] w-auto rounded-lg object-contain shadow-xs transition-transform duration-200 group-hover:scale-[1.01]"
                    />
                    <span className="pointer-events-none absolute right-2.5 top-2.5 inline-flex items-center gap-1 rounded-full bg-black/65 px-2.5 py-1 font-mono text-[10px] text-white opacity-85 transition-opacity group-hover:opacity-100">
                      <Maximize2 className="h-3 w-3" aria-hidden="true" />
                      <span>Toàn màn hình</span>
                    </span>
                  </button>
                </div>
                <figcaption className="border-t border-[#E8E4DC] bg-[#EFECE6]/70 px-4 py-3.5 sm:px-5 text-sm leading-relaxed text-[#1A1715]">
                  {frame.caption}
                </figcaption>
              </figure>
            );
          })}
        </div>
      </Modal>

      {/* Fullscreen Image Lightbox */}
      <Modal
        open={open && fullscreenOpen}
        onClose={() => setFullscreenOpen(false)}
        ariaLabel={fullscreenImage?.alt ?? "Ảnh toàn màn hình"}
        closeOnEscape={false}
        bare
        overlayClassName="z-[60] flex-col bg-black/92"
      >
        {fullscreenImage && (
          <>
            <div
              className="flex items-center justify-between gap-4 border-b border-white/10 bg-[#181615]/95 px-4 py-3 text-white sm:px-6"
              onClick={(e) => e.stopPropagation()}
            >
              <p className="truncate text-xs sm:text-sm font-medium text-[#E9E4DC]">
                {fullscreenImage.alt}
              </p>
              <button
                type="button"
                onClick={() => setFullscreenOpen(false)}
                aria-label="Đóng chế độ toàn màn hình"
                className="rounded-full bg-white/10 p-1.5 text-white hover:bg-[#E85322] transition-colors cursor-pointer shrink-0"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-1 items-center justify-center p-4 sm:p-6">
              <img
                src={fullscreenImage.src}
                alt={fullscreenImage.alt}
                onClick={(e) => e.stopPropagation()}
                className="max-h-[80vh] max-w-full rounded-lg object-contain shadow-2xl"
              />
            </div>

            <div
              className="border-t border-white/10 bg-[#181615]/95 px-5 py-3 text-center text-xs sm:text-sm text-[#D8D3CC]"
              onClick={(e) => e.stopPropagation()}
            >
              {fullscreenImage.caption}
            </div>
          </>
        )}
      </Modal>
    </>
  );
}

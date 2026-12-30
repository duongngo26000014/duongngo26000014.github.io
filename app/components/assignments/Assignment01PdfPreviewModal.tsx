import { useEffect } from "react";
import { ExternalLink, X } from "lucide-react";

interface PdfPreviewModalProps {
  open: boolean;
  title: string;
  previewUrl: string;
  externalUrl: string;
  onClose: () => void;
}

export function PdfPreviewModal({
  open,
  title,
  previewUrl,
  externalUrl,
  onClose,
}: PdfPreviewModalProps) {
  useEffect(() => {
    if (!open) return;
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-3 sm:p-5 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="flex h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-[#DFDAD0] bg-[#F8F7F2] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-4 border-b border-[#E5E0D7] bg-[#EFECE6] px-5 py-3.5 sm:px-6">
          <div className="min-w-0">
            <p className="font-mono text-[10px] sm:text-[11px] tracking-[0.14em] text-[#C85A32] uppercase">
              GOOGLE DRIVE · PDF
            </p>
            <h2 className="mt-0.5 truncate text-base sm:text-lg font-bold tracking-tight text-[#1A1715]">
              {title}
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-[#DFDAD0] bg-[#FAF8F4] px-3 py-1.5 text-xs font-medium text-[#1A1715] hover:bg-white transition-colors"
            >
              <span className="hidden sm:inline">Mở trên Drive</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="Đóng PDF"
              className="rounded-full p-1.5 text-[#7A746E] hover:bg-[#E2DDD4] hover:text-[#1A1715] transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Embedded Google Drive PDF */}
        <div className="flex-1 bg-[#181615]">
          <iframe
            src={previewUrl}
            title={title}
            className="h-full w-full border-0"
            allow="autoplay"
          />
        </div>
      </div>
    </div>
  );
}

import { useEffect } from "react";
import { ExternalLink, FileText, X } from "lucide-react";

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

  const hasUrl = Boolean(previewUrl.trim());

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
            {externalUrl && (
              <a
                href={externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-[#DFDAD0] bg-[#FAF8F4] px-3 py-1.5 text-xs font-medium text-[#1A1715] hover:bg-white transition-colors"
              >
                <span className="hidden sm:inline">Mở trên Drive</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}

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

        {/* Embedded Google Drive PDF or Empty Placeholder */}
        {hasUrl ? (
          <div className="flex-1 bg-[#181615]">
            <iframe
              src={previewUrl}
              title={title}
              className="h-full w-full border-0"
              allow="autoplay"
            />
          </div>
        ) : (
          <div className="flex flex-1 flex-col items-center justify-center p-8 text-center">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#EFECE6] text-[#C85A32]">
              <FileText className="h-6 w-6" aria-hidden="true" />
            </span>
            <h3 className="mt-4 text-base font-semibold text-[#1A1715]">
              Chưa có liên kết Google Drive PDF
            </h3>
            <p className="mt-1.5 max-w-md text-xs sm:text-sm leading-relaxed text-[#5E5852]">
              Khi tải xong tệp PDF lên Google Drive, hãy dán đường dẫn{" "}
              <code className="rounded bg-[#EFECE6] px-1.5 py-0.5 font-mono text-xs text-[#A84824]">
                /preview
              </code>{" "}
              và{" "}
              <code className="rounded bg-[#EFECE6] px-1.5 py-0.5 font-mono text-xs text-[#A84824]">
                /view
              </code>{" "}
              vào <code className="font-mono text-xs">constants.ts</code>.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

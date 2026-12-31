import { useState } from "react";
import {
  ExternalLink,
  FileText,
  Image as ImageIcon,
  ListOrdered,
  Maximize2,
  ShieldCheck,
  Target,
} from "lucide-react";
import type { AssignmentItem } from "../../data/portfolio";
import {
  ASSIGNMENT_06_OVERVIEW,
  ASSIGNMENT_06_PARTS,
  type Assignment06DocKey,
  type Assignment06Part,
} from "../../data/assignment06";
import { textContent } from "../../constants";
import { AssignmentTemplate } from "../templates/AssignmentTemplate";
import { PdfPreviewModal } from "../PdfPreviewModal";

interface AssignmentProps {
  assignment: AssignmentItem;
  assignmentIndex: number;
}

function PartCard({
  part,
  onOpenModal,
}: {
  part: Assignment06Part;
  onOpenModal: (title: string, previewUrl: string, externalUrl: string) => void;
}) {
  const [selectedDocIdx, setSelectedDocIdx] = useState(0);
  const activeDoc = part.docs[selectedDocIdx] ?? part.docs[0];
  const docUrls = activeDoc
    ? textContent.assignment6.documents[activeDoc.key as Assignment06DocKey]
    : undefined;
  const hasPdfUrl = Boolean(docUrls?.previewUrl.trim());

  return (
    <section
      id={part.id}
      className="scroll-mt-20 space-y-5 rounded-2xl border border-[#E5E0D7] bg-[#EFECE6] p-6 sm:p-8"
    >
      {/* Part Header */}
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#DFDAD0] pb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-6 min-w-6 items-center justify-center rounded bg-[#E85322] px-1.5 font-mono text-[11px] font-semibold text-white">
              PHẦN {part.number}
            </span>
            <span className="font-mono text-[11px] text-[#7A746E]">
              {part.subtitle}
            </span>
          </div>
          <h2 className="text-lg sm:text-xl font-bold tracking-tight text-[#1A1715]">
            {part.title}
          </h2>
        </div>
      </div>

      {/* Concise Summary */}
      <ul className="space-y-2 rounded-xl border border-[#E0DBD2] bg-[#FAF8F4] p-5 text-xs sm:text-[13px] leading-relaxed text-[#3A3531]">
        {part.summaryPoints.map((point) => (
          <li key={point} className="flex items-start gap-2.5">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C85A32]" />
            <span>{point}</span>
          </li>
        ))}
      </ul>

      {/* Part 5 Infographic Image (when present) */}
      {part.imageSrc && (
        <div className="overflow-hidden rounded-xl border border-[#E0DBD2] bg-[#FAF8F4] p-4 sm:p-6">
          <div className="mb-3 flex items-center gap-2 text-[#C85A32]">
            <ImageIcon className="h-4 w-4" aria-hidden="true" />
            <span className="font-mono text-[10px] tracking-[0.14em] uppercase">
              Infographic minh họa
            </span>
          </div>
          <div className="flex justify-center">
            <img
              src={part.imageSrc}
              alt={part.title}
              className="max-h-[820px] w-auto rounded-lg border border-[#E5E0D7] object-contain shadow-xs"
            />
          </div>
        </div>
      )}

      {/* Embedded Google Drive PDF below */}
      {(!part.imageSrc || hasPdfUrl) && activeDoc && (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            {part.docs.length > 1 ? (
              <div className="flex flex-wrap gap-2">
                {part.docs.map((doc, idx) => {
                  const active = idx === selectedDocIdx;
                  return (
                    <button
                      key={doc.key}
                      type="button"
                      onClick={() => setSelectedDocIdx(idx)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                        active
                          ? "bg-[#E85322] text-white"
                          : "border border-[#DFDAD0] bg-[#FAF8F4] text-[#4E4944] hover:bg-white"
                      }`}
                    >
                      {doc.label}
                    </button>
                  );
                })}
              </div>
            ) : (
              <span className="font-mono text-[10px] tracking-[0.12em] text-[#7A746E] uppercase">
                {activeDoc.label}
              </span>
            )}

            {hasPdfUrl && docUrls && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    onOpenModal(
                      `${part.title} — ${activeDoc.label}`,
                      docUrls.previewUrl,
                      docUrls.externalUrl
                    )
                  }
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#DFDAD0] bg-[#FAF8F4] px-3 py-1.5 text-xs font-medium text-[#1A1715] hover:bg-white transition-colors cursor-pointer"
                >
                  <Maximize2 className="h-3.5 w-3.5 text-[#C85A32]" aria-hidden="true" />
                  <span>Phóng to</span>
                </button>
                {docUrls.externalUrl && (
                  <a
                    href={docUrls.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#DFDAD0] bg-[#FAF8F4] px-3 py-1.5 text-xs font-medium text-[#1A1715] hover:bg-white transition-colors"
                  >
                    <span>Mở trên Drive</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            )}
          </div>

          {hasPdfUrl && docUrls ? (
            <div className="overflow-hidden rounded-xl border border-[#DFDAD0] bg-[#181615] shadow-xs">
              <iframe
                src={docUrls.previewUrl}
                title={activeDoc.label}
                className="h-[68vh] min-h-[420px] w-full border-0"
                allow="autoplay"
              />
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[#CFC9BE] bg-[#FAF8F4] p-7 text-center">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#EFECE6] text-[#C85A32]">
                <FileText className="h-5 w-5" aria-hidden="true" />
              </span>
              <p className="mt-3 text-xs sm:text-sm font-semibold text-[#1A1715]">
                Chưa có liên kết Google Drive PDF cho mục này
              </p>
              <p className="mt-1 max-w-md text-xs text-[#6E6862]">
                Cập nhật <code className="font-mono">previewUrl</code> và{" "}
                <code className="font-mono">externalUrl</code> tại{" "}
                <code className="font-mono">
                  textContent.assignment6.documents.{activeDoc.key}
                </code>{" "}
                trong <code className="font-mono">constants.ts</code>.
              </p>
            </div>
          )}
        </div>
      )}
    </section>
  );
}

export function Assignment06({ assignment, assignmentIndex }: AssignmentProps) {
  const [modalDoc, setModalDoc] = useState<{
    title: string;
    previewUrl: string;
    externalUrl: string;
  } | null>(null);

  return (
    <AssignmentTemplate
      assignment={assignment}
      assignmentIndex={assignmentIndex}
    >
      <div className="space-y-8">
        {/* Top Overview + Quick-Jump Index */}
        <section className="rounded-2xl border border-[#E5E0D7] bg-[#FAF8F4] p-6 sm:p-8">
          <div className="max-w-3xl space-y-3">
            <div className="flex items-center gap-2 text-[#C85A32]">
              <Target className="h-4 w-4" aria-hidden="true" />
              <span className="font-mono text-[11px] tracking-[0.14em] uppercase">
                {textContent.assignment6.title}
              </span>
            </div>
            <p className="text-sm sm:text-[15px] leading-relaxed text-[#3A3531]">
              {ASSIGNMENT_06_OVERVIEW.goal}
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EFE5DD] px-3 py-1 font-mono text-[11px] font-medium text-[#A84824]">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                <span>5 phần nội dung · Có Infographic</span>
              </span>
            </div>
          </div>

          <div className="mt-6 border-t border-[#E8E2D9] pt-5">
            <div className="flex items-center gap-2 text-[#8E8882]">
              <ListOrdered className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="font-mono text-[10px] tracking-[0.14em] uppercase">
                Mục lục 5 phần bài tập
              </span>
            </div>

            <nav
              aria-label="Mục lục Bài tập 6"
              className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2"
            >
              {ASSIGNMENT_06_PARTS.map((part) => (
                <a
                  key={part.id}
                  href={`#${part.id}`}
                  className="flex items-center gap-2.5 rounded-lg bg-[#EFECE6] px-3 py-2.5 text-xs text-[#3A3531] hover:bg-[#E5E0D7] hover:text-[#1A1715] transition-colors"
                >
                  <span className="font-mono text-[10px] font-semibold text-[#C85A32]">
                    {part.number}
                  </span>
                  <span className="truncate font-medium">{part.title}</span>
                </a>
              ))}
            </nav>
          </div>
        </section>

        {/* All 5 Parts Summarized + Drive PDF Below */}
        {ASSIGNMENT_06_PARTS.map((part) => (
          <PartCard
            key={part.id}
            part={part}
            onOpenModal={(title, previewUrl, externalUrl) =>
              setModalDoc({ title, previewUrl, externalUrl })
            }
          />
        ))}
      </div>

      <PdfPreviewModal
        open={Boolean(modalDoc)}
        title={modalDoc?.title ?? assignment.title}
        previewUrl={modalDoc?.previewUrl ?? ""}
        externalUrl={modalDoc?.externalUrl ?? ""}
        onClose={() => setModalDoc(null)}
      />
    </AssignmentTemplate>
  );
}

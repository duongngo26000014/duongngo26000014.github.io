import { useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  Camera,
  FileText,
  FolderTree,
  Lightbulb,
  ListOrdered,
  Maximize2,
  Target,
  Workflow,
  Wrench,
  X,
} from "lucide-react";
import type { AssignmentItem } from "../../data/portfolio";
import {
  ASSIGNMENT_04_CHALLENGES,
  ASSIGNMENT_04_DRIVE_FOLDERS,
  ASSIGNMENT_04_EVIDENCE,
  ASSIGNMENT_04_LESSON,
  ASSIGNMENT_04_MIN_EVIDENCE,
  ASSIGNMENT_04_OVERVIEW,
  ASSIGNMENT_04_TOOLS,
  ASSIGNMENT_04_WORKFLOW,
  type EvidencePhoto,
  type EvidenceTool,
} from "../../data/assignment04";
import { textContent } from "../../constants";
import { AssignmentTemplate } from "../templates/AssignmentTemplate";
import { PdfPreviewModal } from "../PdfPreviewModal";
import { Modal } from "../Modal";

interface AssignmentProps {
  assignment: AssignmentItem;
  assignmentIndex: number;
}

const SECTION_LINKS = [
  { id: "cong-cu", number: "01", label: "Công cụ & quy trình phối hợp" },
  { id: "luu-tru", number: "02", label: "Tổ chức thư mục & phân quyền" },
  { id: "thach-thuc", number: "03", label: "3 thách thức & giải pháp" },
  { id: "minh-chung", number: "04", label: "Ảnh minh chứng" },
];

const TOOL_FILTERS: ("Tất cả" | EvidenceTool)[] = [
  "Tất cả",
  "Trello",
  "Google Drive",
  "Google Docs",
  "Discord",
];

export function Assignment04({ assignment, assignmentIndex }: AssignmentProps) {
  const [pdfOpen, setPdfOpen] = useState(false);
  const [filter, setFilter] = useState<(typeof TOOL_FILTERS)[number]>("Tất cả");
  const [lightbox, setLightbox] = useState<EvidencePhoto | null>(null);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const photos =
    filter === "Tất cả"
      ? ASSIGNMENT_04_EVIDENCE
      : ASSIGNMENT_04_EVIDENCE.filter((p) => p.tool === filter);
  const totalPhotos = ASSIGNMENT_04_EVIDENCE.length;

  return (
    <AssignmentTemplate
      assignment={assignment}
      assignmentIndex={assignmentIndex}
    >
      <div className="space-y-8">
        {/* Overview + Index + PDF */}
        <section className="rounded-2xl border border-[#E5E0D7] bg-[#FAF8F4] p-6 sm:p-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
            <div className="max-w-3xl space-y-3">
              <div className="flex items-center gap-2 text-[#C85A32]">
                <Target className="h-4 w-4" aria-hidden="true" />
                <span className="font-mono text-[11px] tracking-[0.14em] uppercase">
                  Dự án: {ASSIGNMENT_04_OVERVIEW.project}
                </span>
              </div>
              <p className="text-sm sm:text-[15px] leading-relaxed text-[#3A3531]">
                {ASSIGNMENT_04_OVERVIEW.goal}
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                <span className="rounded-full bg-[#EFE5DD] px-3 py-1 font-mono text-[11px] font-medium text-[#A84824]">
                  {ASSIGNMENT_04_OVERVIEW.group}
                </span>
                <span className="rounded-full bg-[#EFECE6] px-3 py-1 font-mono text-[11px] text-[#3A3531]">
                  Vai trò: {ASSIGNMENT_04_OVERVIEW.role}
                </span>
                <span className="rounded-full bg-[#EFECE6] px-3 py-1 font-mono text-[11px] text-[#3A3531]">
                  {totalPhotos} ảnh minh chứng
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setPdfOpen(true)}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg border border-[#DFDAD0] bg-[#EFECE6] px-4 py-2.5 text-xs font-semibold text-[#1A1715] hover:bg-[#E5E0D7] transition-colors cursor-pointer"
            >
              <FileText className="h-3.5 w-3.5 text-[#C85A32]" aria-hidden="true" />
              <span>Xem file PDF</span>
            </button>
          </div>

          <div className="mt-6 border-t border-[#E8E2D9] pt-5">
            <div className="flex items-center gap-2 text-[#8E8882]">
              <ListOrdered className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="font-mono text-[10px] tracking-[0.14em] uppercase">
                Mục lục bài tập
              </span>
            </div>
            <nav
              aria-label="Mục lục Bài tập 4"
              className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2"
            >
              {SECTION_LINKS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="flex items-center gap-2.5 rounded-lg bg-[#EFECE6] px-3 py-2.5 text-xs text-[#3A3531] hover:bg-[#E5E0D7] hover:text-[#1A1715] transition-colors"
                >
                  <span className="font-mono text-[10px] font-semibold text-[#C85A32]">
                    {item.number}
                  </span>
                  <span className="truncate font-medium">{item.label}</span>
                </a>
              ))}
            </nav>
          </div>
        </section>

        {/* 01 Tools & Workflow */}
        <section
          id="cong-cu"
          className="scroll-mt-20 space-y-5 rounded-2xl border border-[#E5E0D7] bg-[#EFECE6] p-6 sm:p-8"
        >
          <div className="flex items-center gap-2 text-[#C85A32]">
            <Wrench className="h-4 w-4" aria-hidden="true" />
            <h2 className="font-mono text-[11px] tracking-[0.14em] uppercase">
              01 / 4 công cụ hợp tác &amp; quy trình phối hợp
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ASSIGNMENT_04_TOOLS.map((tool) => (
              <article
                key={tool.name}
                className="flex flex-col rounded-xl border border-[#E0DBD2] bg-[#FAF8F4] p-5"
              >
                <h3 className="text-sm font-bold text-[#1A1715]">{tool.name}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#3A3531]">
                  {tool.purpose}
                </p>
                <p className="mt-2 text-[11px] leading-relaxed text-[#6E6862]">
                  <span className="font-medium text-[#9E4425]">Dấu vết: </span>
                  {tool.trace}
                </p>
                <div className="mt-auto space-y-1.5 border-t border-[#E8E4DC] pt-3 text-[11px] leading-relaxed">
                  <p className="text-[#3A3531]">
                    <span className="font-medium text-[#1B7A4A]">+ </span>
                    {tool.strength}
                  </p>
                  <p className="text-[#5E5852]">
                    <span className="font-medium text-[#C85A32]">− </span>
                    {tool.limitation}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="rounded-xl border border-[#E4D2C2] bg-[#F3E6DA]/60 p-5">
            <div className="flex items-center gap-2 text-[#9E4425]">
              <Workflow className="h-4 w-4" aria-hidden="true" />
              <h3 className="font-mono text-[10px] tracking-[0.14em] uppercase">
                Luồng làm việc 5 bước
              </h3>
            </div>
            <ol className="mt-3 flex flex-col gap-2 lg:flex-row lg:items-stretch">
              {ASSIGNMENT_04_WORKFLOW.map((item, idx) => (
                <li key={item.step} className="flex items-center gap-2 lg:flex-1">
                  <div className="flex-1 rounded-lg border border-[#E4D2C2] bg-[#FAF8F4] px-3 py-2.5 h-full">
                    <p className="font-mono text-[10px] font-semibold text-[#C85A32]">
                      {String(idx + 1).padStart(2, "0")} · {item.tool}
                    </p>
                    <p className="mt-0.5 text-xs text-[#1A1715]">{item.step}</p>
                  </div>
                  {idx < ASSIGNMENT_04_WORKFLOW.length - 1 && (
                    <ArrowRight
                      className="hidden h-3.5 w-3.5 shrink-0 text-[#C85A32] lg:block"
                      aria-hidden="true"
                    />
                  )}
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 02 Drive structure & permissions */}
        <section
          id="luu-tru"
          className="scroll-mt-20 space-y-4 rounded-2xl border border-[#E5E0D7] bg-[#FAF8F4] p-6 sm:p-8"
        >
          <div className="flex items-center gap-2 text-[#C85A32]">
            <FolderTree className="h-4 w-4" aria-hidden="true" />
            <h2 className="font-mono text-[11px] tracking-[0.14em] uppercase">
              02 / Tổ chức thư mục, đặt tên &amp; phân quyền
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <ul className="space-y-1.5 rounded-xl bg-[#181615] p-4 font-mono text-[11px] text-[#E9E4DC]">
              <li className="text-[#9E9891]">Bài 4 / Bài tập 3 /</li>
              {ASSIGNMENT_04_DRIVE_FOLDERS.map((folder) => (
                <li key={folder.name} className="flex flex-wrap gap-x-3 pl-4">
                  <span className="text-[#F0A27F]">├─ {folder.name}/</span>
                  <span className="text-[#8E8882]"># {folder.note}</span>
                </li>
              ))}
            </ul>

            <div className="space-y-3 text-xs sm:text-[13px] leading-relaxed text-[#3A3531]">
              <p>
                <strong className="text-[#1A1715]">Phân nhóm theo công việc:</strong> tài
                liệu nguồn, bản đang soạn và bản hoàn thiện được tách riêng, giúp xác định
                nhanh vị trí từng tệp.
              </p>
              <p>
                <strong className="text-[#1A1715]">Quy tắc đặt tên:</strong> tiền tố số thứ
                tự + nhóm nội dung, ví dụ{" "}
                <code className="rounded bg-[#EFECE6] px-1.5 py-0.5 font-mono text-[11px] text-[#A84824]">
                  Ban_thao_01_Cam_nang_ATTP
                </code>
                .
              </p>
              <p>
                <strong className="text-[#1A1715]">Phân quyền:</strong> tệp dùng chung phân
                biệt <em>Viewer</em> và <em>Editor</em> để hạn chế sửa nhầm; quyền của từng
                thành viên được kiểm tra trong cửa sổ Share.
              </p>
              <p>
                <strong className="text-[#1A1715]">Kiểm soát phiên bản:</strong> Bản thảo
                01 gồm hướng dẫn cơ bản; Bản thảo 02 bổ sung tình huống, hình minh họa,
                bảng tự kiểm tra và văn bản tham khảo.
              </p>
            </div>
          </div>
        </section>

        {/* 03 Challenges & solutions */}
        <section
          id="thach-thuc"
          className="scroll-mt-20 space-y-4 rounded-2xl border border-[#E5E0D7] bg-[#EFECE6] p-6 sm:p-8"
        >
          <div className="flex items-center gap-2 text-[#C85A32]">
            <AlertTriangle className="h-4 w-4" aria-hidden="true" />
            <h2 className="font-mono text-[11px] tracking-[0.14em] uppercase">
              03 / 3 thách thức &amp; giải pháp
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {ASSIGNMENT_04_CHALLENGES.map((item, idx) => (
              <article
                key={item.challenge}
                className="flex flex-col overflow-hidden rounded-xl border border-[#E0DBD2] bg-[#FAF8F4]"
              >
                <div className="border-b border-[#E4D2C2] bg-[#F3E6DA]/70 px-4 py-3">
                  <span className="font-mono text-[10px] font-semibold text-[#9E4425]">
                    THÁCH THỨC {String(idx + 1).padStart(2, "0")}
                  </span>
                  <p className="mt-1 text-xs sm:text-sm font-semibold text-[#1A1715]">
                    {item.challenge}
                  </p>
                </div>
                <div className="px-4 py-3">
                  <span className="font-mono text-[10px] font-semibold text-[#1B7A4A]">
                    GIẢI PHÁP
                  </span>
                  <p className="mt-1 text-xs leading-relaxed text-[#3A3531]">
                    {item.solution}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="flex items-start gap-2.5 rounded-xl border border-[#E0DBD2] bg-[#FAF8F4] px-4 py-3.5 text-xs sm:text-[13px] leading-relaxed text-[#3A3531]">
            <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-[#C85A32]" aria-hidden="true" />
            <p>
              <strong className="font-medium text-[#9E4425]">Bài học: </strong>
              {ASSIGNMENT_04_LESSON}
            </p>
          </div>
        </section>

        {/* 04 Evidence gallery */}
        <section
          id="minh-chung"
          className="scroll-mt-20 space-y-4 rounded-2xl border border-[#E5E0D7] bg-[#FAF8F4] p-6 sm:p-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-[#C85A32]">
              <Camera className="h-4 w-4" aria-hidden="true" />
              <h2 className="font-mono text-[11px] tracking-[0.14em] uppercase">
                04 / Ảnh minh chứng tiến trình làm việc
              </h2>
            </div>
            <span
              className={`rounded-full px-3 py-1 font-mono text-[10px] font-medium ${
                totalPhotos >= ASSIGNMENT_04_MIN_EVIDENCE
                  ? "bg-[#E3F0E8] text-[#1B7A4A]"
                  : "bg-[#EFE5DD] text-[#A84824]"
              }`}
            >
              {totalPhotos} / {ASSIGNMENT_04_MIN_EVIDENCE}+ ảnh
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {TOOL_FILTERS.map((f) => {
              const count =
                f === "Tất cả"
                  ? totalPhotos
                  : ASSIGNMENT_04_EVIDENCE.filter((p) => p.tool === f).length;
              const active = f === filter;
              return (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFilter(f)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    active
                      ? "bg-[#181615] text-white"
                      : "border border-[#DFDAD0] bg-[#EFECE6] text-[#4E4944] hover:bg-[#E5E0D7]"
                  }`}
                >
                  {f} <span className="opacity-60">({count})</span>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {photos.map((photo) => (
              <figure
                key={photo.src}
                className="group overflow-hidden rounded-xl border border-[#E0DBD2] bg-[#EFECE6]/60"
              >
                <button
                  type="button"
                  onClick={() => {
                    setLightbox(photo);
                    setLightboxOpen(true);
                  }}
                  aria-label={`Xem toàn màn hình: ${photo.caption}`}
                  className="relative block w-full cursor-zoom-in bg-[#181615]/5"
                >
                  <img
                    src={photo.src}
                    alt={photo.caption}
                    loading="lazy"
                    className="aspect-[16/9] w-full object-cover object-top transition-transform duration-200 group-hover:scale-[1.02]"
                  />
                  <span className="pointer-events-none absolute right-2 top-2 inline-flex items-center gap-1 rounded-full bg-black/65 px-2 py-0.5 font-mono text-[10px] text-white opacity-0 transition-opacity group-hover:opacity-100">
                    <Maximize2 className="h-3 w-3" aria-hidden="true" />
                  </span>
                </button>
                <figcaption className="border-t border-[#E8E4DC] px-3.5 py-3">
                  <span className="font-mono text-[10px] font-semibold text-[#C85A32]">
                    {String(ASSIGNMENT_04_EVIDENCE.indexOf(photo) + 1).padStart(2, "0")} · {photo.tool}
                  </span>
                  <p className="mt-1 text-xs leading-relaxed text-[#3A3531]">
                    {photo.caption}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      </div>

      {/* Evidence lightbox */}
      <Modal
        open={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        ariaLabel={lightbox?.caption ?? "Ảnh minh chứng"}
        bare
        overlayClassName="z-[60] flex-col bg-black/92"
      >
        {lightbox && (
          <>
            <div
              className="flex items-center justify-between gap-4 border-b border-white/10 bg-[#181615]/95 px-4 py-3 sm:px-6"
              onClick={(e) => e.stopPropagation()}
            >
              <p className="truncate text-xs sm:text-sm font-medium text-[#E9E4DC]">
                {lightbox.tool} · {lightbox.caption}
              </p>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Đóng ảnh"
                className="rounded-full bg-white/10 p-1.5 text-white hover:bg-[#E85322] transition-colors cursor-pointer shrink-0"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div className="flex flex-1 items-center justify-center p-4 sm:p-6">
              <img
                src={lightbox.src}
                alt={lightbox.caption}
                onClick={(e) => e.stopPropagation()}
                className="max-h-[82vh] max-w-full rounded-lg object-contain shadow-2xl"
              />
            </div>
          </>
        )}
      </Modal>

      <PdfPreviewModal
        open={pdfOpen}
        title={assignment.title}
        previewUrl={textContent.assignment4.pdfPreviewUrl}
        externalUrl={textContent.assignment4.pdfExternalUrl}
        onClose={() => setPdfOpen(false)}
      />
    </AssignmentTemplate>
  );
}

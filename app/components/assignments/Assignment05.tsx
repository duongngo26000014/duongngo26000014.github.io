import { useState } from "react";
import {
  ExternalLink,
  FileText,
  GitCompare,
  Layers,
  ListOrdered,
  Presentation,
  ShieldCheck,
  Target,
  Wand2,
} from "lucide-react";
import type { AssignmentItem } from "../../data/portfolio";
import {
  ASSIGNMENT_05_COMPARISON,
  ASSIGNMENT_05_OVERVIEW,
  ASSIGNMENT_05_REFLECTION,
  ASSIGNMENT_05_TOOLS,
} from "../../data/assignment05";
import { textContent } from "../../constants";
import { AssignmentTemplate } from "../templates/AssignmentTemplate";
import { PdfPreviewModal } from "../PdfPreviewModal";

interface AssignmentProps {
  assignment: AssignmentItem;
  assignmentIndex: number;
}

const SECTION_LINKS = [
  { id: "san-pham-slide", number: "01", label: "Sản phẩm hoàn thiện (8 Slide)" },
  { id: "nhat-ky-ai", number: "02", label: "Nhật ký sử dụng 3 công cụ AI" },
  { id: "so-sanh-cong-cu", number: "03", label: "So sánh hiệu quả 3 công cụ" },
  {
    id: "vai-tro-dao-duc",
    number: "04",
    label: "Vai trò của AI & Đạo đức biên tập",
  },
];

export function Assignment05({ assignment, assignmentIndex }: AssignmentProps) {
  const [pdfOpen, setPdfOpen] = useState(false);

  return (
    <AssignmentTemplate
      assignment={assignment}
      assignmentIndex={assignmentIndex}
    >
      <div className="space-y-8">
        {/* Top Overview + Quick-Jump Index + PDF Button */}
        <section className="rounded-2xl border border-[#E5E0D7] bg-[#FAF8F4] p-6 sm:p-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
            <div className="max-w-3xl space-y-3">
              <div className="flex items-center gap-2 text-[#C85A32]">
                <Target className="h-4 w-4" aria-hidden="true" />
                <span className="font-mono text-[11px] tracking-[0.14em] uppercase">
                  {ASSIGNMENT_05_OVERVIEW.projectTitle}
                </span>
              </div>
              <p className="text-sm sm:text-[15px] leading-relaxed text-[#3A3531]">
                {ASSIGNMENT_05_OVERVIEW.goal}
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                <span className="rounded-full bg-[#EFE5DD] px-3 py-1 font-mono text-[11px] font-medium text-[#A84824]">
                  {ASSIGNMENT_05_OVERVIEW.humanVsAiRatio}
                </span>
                <span className="rounded-full bg-[#EFECE6] px-3 py-1 font-mono text-[11px] text-[#3A3531]">
                  {ASSIGNMENT_05_OVERVIEW.productFormat}
                </span>
                <span className="rounded-full bg-[#EFECE6] px-3 py-1 font-mono text-[11px] text-[#3A3531]">
                  Đối tượng: {ASSIGNMENT_05_OVERVIEW.targetAudience}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setPdfOpen(true)}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg border border-[#DFDAD0] bg-[#EFECE6] px-4 py-2.5 text-xs font-semibold text-[#1A1715] hover:bg-[#E5E0D7] transition-colors cursor-pointer"
            >
              <FileText
                className="h-3.5 w-3.5 text-[#C85A32]"
                aria-hidden="true"
              />
              <span>Xem file PDF</span>
            </button>
          </div>

          {/* Quick-Jump Index */}
          <div className="mt-6 border-t border-[#E8E2D9] pt-5">
            <div className="flex items-center gap-2 text-[#8E8882]">
              <ListOrdered className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="font-mono text-[10px] tracking-[0.14em] uppercase">
                Mục lục bài tập
              </span>
            </div>

            <nav
              aria-label="Mục lục Bài tập 5"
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

        {/* Section 01: Final Product (8 Slides) */}
        <section
          id="san-pham-slide"
          className="scroll-mt-20 space-y-5 rounded-2xl border border-[#E5E0D7] bg-[#EFECE6] p-6 sm:p-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-[#C85A32]">
              <Presentation className="h-4 w-4" aria-hidden="true" />
              <h2 className="font-mono text-[11px] tracking-[0.14em] uppercase">
                01 / Sản phẩm hoàn thiện · Bộ 8 slide thuyết trình
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={textContent.assignment5.slidesExternalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#DFDAD0] bg-[#FAF8F4] px-3 py-1.5 text-xs font-semibold text-[#1A1715] hover:bg-white transition-colors"
              >
                <span>Mở trên Drive</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="overflow-hidden rounded-xl border border-[#DFDAD0] bg-[#181615] shadow-xs">
            <iframe
              src={textContent.assignment5.slidesPreviewUrl}
              title="Slide thuyết trình: Nhận biết và phòng tránh lừa đảo trực tuyến"
              className="h-[72vh] min-h-[460px] w-full border-0"
              allow="autoplay"
            />
          </div>
        </section>

        {/* Section 02: 3 Generative AI Tools Log */}
        <section
          id="nhat-ky-ai"
          className="scroll-mt-20 space-y-5 rounded-2xl border border-[#E5E0D7] bg-[#FAF8F4] p-6 sm:p-8"
        >
          <div className="flex items-center gap-2 text-[#C85A32]">
            <Wand2 className="h-4 w-4" aria-hidden="true" />
            <h2 className="font-mono text-[11px] tracking-[0.14em] uppercase">
              02 / Nhật ký sử dụng 3 công cụ AI tạo sinh
            </h2>
          </div>

          <div className="space-y-4">
            {ASSIGNMENT_05_TOOLS.map((tool) => (
              <article
                key={tool.id}
                className="rounded-xl border border-[#E0DBD2] bg-[#EFECE6]/70 p-5 sm:p-6 space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DFDAD0] pb-3">
                  <div>
                    <span className="font-mono text-[10px] tracking-[0.12em] text-[#C85A32] uppercase">
                      {tool.category}
                    </span>
                    <h3 className="text-base font-bold text-[#1A1715]">
                      {tool.name}
                    </h3>
                  </div>
                  <p className="text-xs text-[#5E5852] max-w-xl">
                    {tool.purpose}
                  </p>
                </div>

                {tool.promptUsed ? (
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.12em] text-[#8E8882] uppercase">
                      Prompt đã sử dụng
                    </p>
                    <pre className="mt-1.5 max-w-full whitespace-pre-wrap break-words rounded-lg bg-[#181615] p-3.5 font-mono text-[11px] leading-relaxed text-[#E9E4DC]">
                      {tool.promptUsed}
                    </pre>
                  </div>
                ) : (
                  tool.howAsked && (
                    <div className="rounded-lg border border-[#E0DBD2] bg-[#FAF8F4] p-4">
                      <p className="font-mono text-[10px] tracking-[0.12em] text-[#8E8882] uppercase">
                        Cách sử dụng &amp; đặt yêu cầu
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#3A3531]">
                        {tool.howAsked}
                      </p>
                    </div>
                  )
                )}

                <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                  <div className="rounded-lg border border-[#E0DBD2] bg-[#FAF8F4] p-4">
                    <p className="font-mono text-[10px] tracking-[0.12em] text-[#9E4425] uppercase">
                      Kết quả nhận được
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#3A3531]">
                      {tool.outputReceived}
                    </p>
                  </div>

                  <div className="rounded-lg border border-[#E4D2C2] bg-[#F3E6DA]/60 p-4">
                    <p className="font-mono text-[10px] tracking-[0.12em] text-[#9E4425] uppercase">
                      Cách chỉnh sửa &amp; tích hợp
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#3A3531]">
                      {tool.editingAndIntegration}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Section 03: Tool Comparison */}
        <section
          id="so-sanh-cong-cu"
          className="scroll-mt-20 space-y-4 rounded-2xl border border-[#E5E0D7] bg-[#EFECE6] p-6 sm:p-8"
        >
          <div className="flex items-center gap-2 text-[#C85A32]">
            <GitCompare className="h-4 w-4" aria-hidden="true" />
            <h2 className="font-mono text-[11px] tracking-[0.14em] uppercase">
              03 / So sánh hiệu quả 3 công cụ AI
            </h2>
          </div>

          <div className="overflow-x-auto rounded-xl border border-[#E0DBD2] bg-[#FAF8F4]">
            <table className="w-full min-w-[680px] border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-[#E5E0D7] bg-[#EFECE6]/70 font-mono text-[10px] uppercase text-[#7A746E]">
                  <th className="px-4 py-3">Tiêu chí so sánh</th>
                  <th className="px-4 py-3">ChatGPT</th>
                  <th className="px-4 py-3">DALL-E</th>
                  <th className="px-4 py-3 text-[#C85A32]">Canva AI</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8E4DC] text-[#3A3531]">
                {ASSIGNMENT_05_COMPARISON.map((row) => (
                  <tr key={row.criterion} className="align-top">
                    <td className="px-4 py-3.5 font-semibold text-[#1A1715]">
                      {row.criterion}
                    </td>
                    <td className="px-4 py-3.5 leading-relaxed text-[#5E5852]">
                      {row.chatgpt}
                    </td>
                    <td className="px-4 py-3.5 leading-relaxed text-[#5E5852]">
                      {row.dalle}
                    </td>
                    <td className="px-4 py-3.5 leading-relaxed text-[#1A1715]">
                      {row.canva}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Section 04: Role of AI & Ethics (> 200 words) */}
        <section
          id="vai-tro-dao-duc"
          className="scroll-mt-20 grid grid-cols-1 gap-6 lg:grid-cols-2"
        >
          <div className="rounded-2xl border border-[#E5E0D7] bg-[#FAF8F4] p-6 sm:p-7">
            <div className="flex items-center gap-2 text-[#C85A32]">
              <Layers className="h-4 w-4" aria-hidden="true" />
              <h2 className="font-mono text-[11px] tracking-[0.14em] uppercase">
                04A / AI thay đổi quy trình sáng tạo
              </h2>
            </div>
            <p className="mt-3 text-xs sm:text-[13px] leading-relaxed text-[#3A3531]">
              {ASSIGNMENT_05_REFLECTION.workflowChange}
            </p>
          </div>

          <div className="rounded-2xl border border-[#E4D2C2] bg-[#F3E6DA]/60 p-6 sm:p-7">
            <div className="flex items-center gap-2 text-[#9E4425]">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              <h2 className="font-mono text-[11px] tracking-[0.14em] uppercase">
                04B / Đạo đức &amp; Trách nhiệm biên tập
              </h2>
            </div>
            <p className="mt-3 text-xs sm:text-[13px] leading-relaxed text-[#3A3531]">
              {ASSIGNMENT_05_REFLECTION.ethicsAndResponsibility}
            </p>
          </div>
        </section>
      </div>

      <PdfPreviewModal
        open={pdfOpen}
        title={assignment.title}
        previewUrl={textContent.assignment5.pdfPreviewUrl}
        externalUrl={textContent.assignment5.pdfExternalUrl}
        onClose={() => setPdfOpen(false)}
      />
    </AssignmentTemplate>
  );
}

import { useState } from "react";
import {
  Award,
  BookOpen,
  CheckCircle2,
  FileText,
  Filter,
  Scale,
  Search,
} from "lucide-react";
import type { AssignmentItem } from "../../data/portfolio";
import {
  ASSIGNMENT_02_REFERENCES,
  ASSIGNMENT_02_SEARCH_QUERIES,
  ASSIGNMENT_02_SOURCE_EVALUATIONS,
  ASSIGNMENT_02_TOPIC,
  ASSIGNMENT_02_TREND_DISCOVERY,
  type SourceCategory,
} from "../../data/assignment02";
import { textContent } from "../../constants";
import { FormattedText } from "../FormattedText";
import { AssignmentTemplate } from "../templates/AssignmentTemplate";
import { PdfPreviewModal } from "./Assignment01PdfPreviewModal";

interface AssignmentProps {
  assignment: AssignmentItem;
  assignmentIndex: number;
}

const SOURCE_FILTER_OPTIONS: Array<"Tất cả" | SourceCategory> = [
  "Tất cả",
  "Cơ sở dữ liệu học thuật",
  "Tạp chí chuyên ngành",
  "Sách chuyên khảo",
  "Nguồn mở",
  "Kho lưu trữ tiền ấn phẩm & CSDL bổ sung",
];

export function Assignment02({ assignment, assignmentIndex }: AssignmentProps) {
  const [pdfOpen, setPdfOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<
    "Tất cả" | SourceCategory
  >("Tất cả");

  const filteredReferences =
    selectedCategory === "Tất cả"
      ? ASSIGNMENT_02_REFERENCES
      : ASSIGNMENT_02_REFERENCES.filter(
          (ref) => ref.sourceCategory === selectedCategory
        );

  return (
    <AssignmentTemplate
      assignment={assignment}
      assignmentIndex={assignmentIndex}
    >
      <div className="space-y-8">
        {/* Topic, Scope & PDF Modal Trigger */}
        <section className="rounded-2xl border border-[#E5E0D7] bg-[#FAF8F4] p-6 sm:p-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
            <div className="max-w-3xl space-y-3">
              <div className="flex items-center gap-2 text-[#C85A32]">
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                <span className="font-mono text-[11px] tracking-[0.14em] uppercase">
                  {textContent.assignment2.title}
                </span>
              </div>
              <h2 className="text-lg sm:text-xl font-bold leading-snug text-[#1A1715]">
                {ASSIGNMENT_02_TOPIC.title}
              </h2>
              <p className="text-sm leading-relaxed text-[#5E5852]">
                {ASSIGNMENT_02_TOPIC.scopeRationale}
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                <span className="rounded-full bg-[#EFE5DD] px-3 py-1 font-mono text-[11px] font-medium text-[#A84824]">
                  12 tài liệu tham khảo
                </span>
                <span className="rounded-full bg-[#EFECE6] px-3 py-1 font-mono text-[11px] text-[#3A3531]">
                  8 bài báo Q1 + 1 tiền ấn phẩm arXiv
                </span>
                <span className="rounded-full bg-[#EFECE6] px-3 py-1 font-mono text-[11px] text-[#3A3531]">
                  3 sách chuyên khảo (AMS / CUP)
                </span>
                <span className="rounded-full bg-[#EFECE6] px-3 py-1 font-mono text-[11px] text-[#3A3531]">
                  5 nhóm nguồn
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
        </section>

        {/* Section 1: Trend Discovery & Advanced Search Operators */}
        <section className="rounded-2xl border border-[#E5E0D7] bg-[#EFECE6] p-6 sm:p-8">
          <div className="flex items-center gap-2 text-[#C85A32]">
            <Search className="h-4 w-4" aria-hidden="true" />
            <h2 className="font-mono text-[11px] tracking-[0.14em] uppercase">
              01 / Chiến lược tìm kiếm &amp; Toán tử nâng cao
            </h2>
          </div>

          {/* Step 0: Trend Discovery (Non-Google specialized tools) */}
          <div className="mt-5 rounded-xl border border-[#E4D2C2] bg-[#F3E6DA]/70 p-4 sm:p-5">
            <p className="font-mono text-[10px] tracking-[0.14em] text-[#9E4425] uppercase">
              Bước khởi đầu · Xác định xu hướng nghiên cứu với sự hỗ trợ của AI
            </p>
            <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-2">
              {ASSIGNMENT_02_TREND_DISCOVERY.map((step) => (
                <div
                  key={step.tool}
                  className="rounded-lg border border-[#E4D2C2] bg-[#FAF8F4] p-3.5 space-y-1.5"
                >
                  <p className="text-xs sm:text-sm font-semibold text-[#1A1715]">
                    {step.tool}
                  </p>
                  <p className="text-xs leading-relaxed text-[#5E5852]">
                    {step.method}
                  </p>
                  <p className="text-xs leading-relaxed text-[#3A3531]">
                    <strong className="font-medium text-[#9E4425]">Kết quả:</strong>{" "}
                    {step.extractedTrends}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Step 2: Targeted Advanced Queries & Manual Selection */}
          <div className="mt-5 rounded-xl border border-[#E0DBD2] bg-[#FAF8F4]/70 p-4 sm:p-5">
            <p className="font-mono text-[10px] tracking-[0.14em] text-[#9E4425] uppercase">
              Bước tiếp theo · Sử dụng truy vấn tìm kiếm nâng cao cho từng nguồn và chọn lọc
            </p>

            <p className="mt-4 rounded-lg border border-[#E4D2C2] bg-[#F3E6DA]/60 px-4 py-2.5 text-xs leading-relaxed text-[#5E5852]">
              <strong className="font-medium text-[#9E4425]">Lưu ý:</strong>{" "}
              Các bài báo nghiên cứu và tài liệu tham khảo được chọn lọc thủ công từ trang kết quả tìm kiếm của từng nguồn.
            </p>

            <div className="mt-3 grid grid-cols-1 gap-y-4">
              {ASSIGNMENT_02_SEARCH_QUERIES.map((item) => (
                <div
                  key={item.database}
                  className="min-w-0 rounded-xl border border-[#E0DBD2] bg-[#FAF8F4] p-4 sm:p-5 space-y-2.5"
                >
                  <p className="text-sm font-semibold text-[#1A1715]">
                    <FormattedText text={item.database} />
                  </p>
                  <pre className="max-w-full whitespace-pre-wrap break-words rounded-lg bg-[#181615] p-3 font-mono text-[11px] leading-relaxed text-[#E9E4DC]">
                    {item.query}
                  </pre>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 2: Source Pros & Cons Comparison */}
        <section className="rounded-2xl border border-[#E5E0D7] bg-[#EFECE6] p-6 sm:p-8">
          <div className="flex items-center gap-2 text-[#C85A32]">
            <Scale className="h-4 w-4" aria-hidden="true" />
            <h2 className="font-mono text-[11px] tracking-[0.14em] uppercase">
              02 / Phân tích ưu - nhược điểm từng loại nguồn
            </h2>
          </div>

          <div className="mt-5 overflow-x-auto rounded-xl border border-[#E0DBD2] bg-[#FAF8F4]">
            <table className="w-full min-w-[700px] border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-[#E5E0D7] bg-[#EFECE6]/70 font-mono text-[10px] uppercase text-[#7A746E]">
                  <th className="px-4 py-3">Loại nguồn</th>
                  <th className="px-4 py-3">Số lượng</th>
                  <th className="px-4 py-3">Đánh giá tổng quan</th>
                  <th className="px-4 py-3">Ưu điểm</th>
                  <th className="px-4 py-3">Nhược điểm &amp; Lưu ý</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8E4DC] text-[#3A3531]">
                {ASSIGNMENT_02_SOURCE_EVALUATIONS.map((row) => (
                  <tr key={row.category} className="align-top">
                    <td className="px-4 py-3.5 font-semibold text-[#1A1715]">
                      {row.category}
                    </td>
                    <td className="px-4 py-3.5 font-mono text-[#C85A32]">
                      {String(row.count).padStart(2, "0")}
                    </td>
                    <td className="px-4 py-3.5 font-medium text-[#1A1715]">
                      <FormattedText text={row.reliabilityTier} />
                    </td>
                    <td className="px-4 py-3.5 leading-relaxed text-[#5E5852]">
                      {row.pros}
                    </td>
                    <td className="px-4 py-3.5 leading-relaxed text-[#5E5852]">
                      {row.cons}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Section 3: Detailed 5-Criteria Evaluation & Reliability Ranking */}
        <section className="rounded-2xl border border-[#E5E0D7] bg-[#EFECE6] p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-[#C85A32]">
              <Award className="h-4 w-4" aria-hidden="true" />
              <h2 className="font-mono text-[11px] tracking-[0.14em] uppercase">
                03 / Bảng tổng hợp &amp; xếp hạng độ tin cậy (5 tiêu chí)
              </h2>
            </div>

            <div className="flex items-center gap-1.5 text-xs text-[#6E6862]">
              <Filter className="h-3.5 w-3.5 text-[#C85A32]" aria-hidden="true" />
              <span>
                Đang hiển thị {filteredReferences.length} /{" "}
                {ASSIGNMENT_02_REFERENCES.length} tài liệu
              </span>
            </div>
          </div>

          {/* Filter Pills */}
          <div className="mt-4 flex flex-wrap gap-2">
            {SOURCE_FILTER_OPTIONS.map((option) => {
              const active = selectedCategory === option;
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => setSelectedCategory(option)}
                  className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    active
                      ? "bg-[#E85322] text-white"
                      : "bg-[#FAF8F4] text-[#4E4944] border border-[#E0DBD2] hover:bg-white"
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>

          {/* Reference Cards */}
          <div className="mt-6 space-y-4">
            {filteredReferences.map((ref) => (
              <article
                key={ref.id}
                className="rounded-xl border border-[#E0DBD2] bg-[#FAF8F4] p-5 sm:p-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex h-6 min-w-6 items-center justify-center rounded bg-[#E85322] px-1.5 font-mono text-[11px] font-semibold text-white">
                      {ref.number}
                    </span>
                    <span className="rounded-full bg-[#EFECE6] px-2.5 py-0.5 text-[11px] font-medium text-[#3A3531]">
                      {ref.sourceCategory}
                    </span>
                    <span className="rounded-full bg-[#EFE5DD] px-2.5 py-0.5 text-[11px] font-medium text-[#A84824]">
                      {ref.type}
                    </span>
                  </div>
                </div>

                <p className="mt-3 text-sm font-semibold leading-relaxed text-[#1A1715]">
                  <FormattedText text={ref.citation} />
                </p>

                <dl className="mt-4 grid grid-cols-1 gap-3 border-t border-[#E8E4DC] pt-4 text-xs sm:grid-cols-2 lg:grid-cols-5">
                  <div>
                    <dt className="font-mono text-[10px] uppercase text-[#8E8882]">
                      1. Tác giả
                    </dt>
                    <dd className="mt-1 leading-relaxed text-[#3A3531]">
                      <FormattedText text={ref.authorsSummary} />
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] uppercase text-[#8E8882]">
                      2. Cơ quan xuất bản
                    </dt>
                    <dd className="mt-1 leading-relaxed text-[#3A3531]">
                      <FormattedText text={ref.publisherOrJournal} />
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] uppercase text-[#8E8882]">
                      3. Phương pháp
                    </dt>
                    <dd className="mt-1 leading-relaxed text-[#3A3531]">
                      <FormattedText text={ref.methodology} />
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] uppercase text-[#8E8882]">
                      4. Trích dẫn &amp; Ảnh hưởng
                    </dt>
                    <dd className="mt-1 leading-relaxed text-[#3A3531]">
                      <FormattedText text={ref.citationImpact} />
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] uppercase text-[#8E8882]">
                      5. Tính cập nhật
                    </dt>
                    <dd className="mt-1 leading-relaxed text-[#3A3531]">
                      <FormattedText text={ref.recencyNote} />
                    </dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
        </section>

        {/* Section 4: Formatted Reference List (APA) */}
        <section className="rounded-2xl border border-[#E5E0D7] bg-[#FAF8F4] p-6 sm:p-8">
          <div className="flex items-center gap-2 text-[#C85A32]">
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            <h2 className="font-mono text-[11px] tracking-[0.14em] uppercase">
              04 / Danh mục tài liệu tham khảo (Định dạng APA)
            </h2>
          </div>

          <ol className="mt-4 space-y-2.5 text-xs sm:text-[13px] leading-relaxed text-[#3A3531]">
            {ASSIGNMENT_02_REFERENCES.map((ref) => (
              <li key={ref.id} className="flex gap-3">
                <span className="font-mono text-[11px] font-semibold text-[#C85A32] shrink-0">
                  [{ref.number}]
                </span>
                <span>
                  <FormattedText text={ref.citation} />
                </span>
              </li>
            ))}
          </ol>
        </section>
      </div>

      <PdfPreviewModal
        open={pdfOpen}
        title={assignment.title}
        previewUrl={textContent.assignment2.pdfPreviewUrl}
        externalUrl={textContent.assignment2.pdfExternalUrl}
        onClose={() => setPdfOpen(false)}
      />
    </AssignmentTemplate>
  );
}

import { useState } from "react";
import {
  BookOpen,
  Columns3,
  FileText,
  GitCompare,
  Info,
  Layers,
  Lightbulb,
  ListOrdered,
  Rows3,
  Sparkles,
  Target,
} from "lucide-react";
import type { AssignmentItem } from "../../data/portfolio";
import {
  ASSIGNMENT_03_OVERVIEW,
  ASSIGNMENT_03_PRINCIPLES,
  ASSIGNMENT_03_TASKS,
  ASSIGNMENT_03_TIPS,
  type LearningTask,
  type PromptTier,
} from "../../data/assignment03";
import { textContent } from "../../constants";
import { FormattedText } from "../FormattedText";
import { AssignmentTemplate } from "../templates/AssignmentTemplate";
import { PdfPreviewModal } from "./Assignment01PdfPreviewModal";

interface AssignmentProps {
  assignment: AssignmentItem;
  assignmentIndex: number;
}

const TIER_STYLES: Record<
  PromptTier,
  { badge: string; border: string; headerBg: string; accent: string }
> = {
  basic: {
    badge: "bg-[#E5E0D7] text-[#4E4944]",
    border: "border-[#DFDAD0]",
    headerBg: "bg-[#F4F1EA]",
    accent: "text-[#6E6862]",
  },
  improved: {
    badge: "bg-[#EFE5DD] text-[#9E4425]",
    border: "border-[#E4D2C2]",
    headerBg: "bg-[#F7EFE8]",
    accent: "text-[#9E4425]",
  },
  advanced: {
    badge: "bg-[#E85322] text-white",
    border: "border-[#D88464]",
    headerBg: "bg-[#F3E6DA]",
    accent: "text-[#C85A32]",
  },
};

function TaskComparisonSection({ task }: { task: LearningTask }) {
  const [viewMode, setViewMode] = useState<"columns" | "stacked">("columns");
  const [activeTier, setActiveTier] = useState<PromptTier>("basic");

  const visibleVersions =
    viewMode === "columns"
      ? task.versions
      : task.versions.filter((v) => v.tier === activeTier);

  return (
    <section
      id={task.id}
      aria-label={`Tác vụ ${task.number}: ${task.title}`}
      className="scroll-mt-20 space-y-6 rounded-2xl border border-[#E5E0D7] bg-[#EFECE6] p-5 sm:p-8"
    >
      {/* Task Header */}
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#DFDAD0] pb-5">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex h-7 min-w-7 items-center justify-center rounded-md bg-[#E85322] px-2 font-mono text-xs font-semibold text-white">
              TÁC VỤ {task.number}
            </span>
            <span className="font-mono text-[11px] text-[#7A746E]">
              {task.topicExample}
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#1A1715]">
            {task.title}
          </h2>
        </div>

        {/* View Mode Toggle */}
        <div className="inline-flex rounded-lg border border-[#DFDAD0] bg-[#FAF8F4] p-1 shrink-0">
          <button
            type="button"
            onClick={() => setViewMode("columns")}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
              viewMode === "columns"
                ? "bg-[#E85322] text-white"
                : "text-[#5E5852] hover:text-[#1A1715]"
            }`}
          >
            <Columns3 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>So sánh 3 cột</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode("stacked")}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
              viewMode === "stacked"
                ? "bg-[#E85322] text-white"
                : "text-[#5E5852] hover:text-[#1A1715]"
            }`}
          >
            <Rows3 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Xem từng phiên bản</span>
          </button>
        </div>
      </div>

      {/* Goal & Challenge */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-[#E0DBD2] bg-[#FAF8F4] p-5">
          <p className="font-mono text-[10px] tracking-[0.14em] text-[#C85A32] uppercase">
            Mục tiêu tác vụ
          </p>
          <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#3A3531]">
            <FormattedText text={task.learningGoal} />
          </p>
        </div>

        <div className="rounded-xl border border-[#E4D2C2] bg-[#F3E6DA]/60 p-5">
          <p className="font-mono text-[10px] tracking-[0.14em] text-[#9E4425] uppercase">
            Thách thức khi sử dụng AI
          </p>
          <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#3A3531]">
            <FormattedText text={task.aiChallenge} />
          </p>
        </div>
      </div>

      {/* Prompt & Output Comparison */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-[#C85A32]">
          <Sparkles className="h-4 w-4" aria-hidden="true" />
          <h3 className="font-mono text-[11px] tracking-[0.14em] uppercase">
            So sánh 3 phiên bản Prompt &amp; Kết quả đầu ra
          </h3>
        </div>

        {viewMode === "stacked" && (
          <div className="flex flex-wrap gap-2">
            {task.versions.map((ver) => {
              const active = ver.tier === activeTier;
              return (
                <button
                  key={ver.tier}
                  type="button"
                  onClick={() => setActiveTier(ver.tier)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    active
                      ? "bg-[#181615] text-white"
                      : "border border-[#DFDAD0] bg-[#FAF8F4] text-[#4E4944] hover:bg-white"
                  }`}
                >
                  {ver.label}
                </button>
              );
            })}
          </div>
        )}

        <div
          className={`grid gap-4 ${
            viewMode === "columns"
              ? "grid-cols-1 lg:grid-cols-3 lg:grid-rows-[auto_auto_1fr_auto] lg:gap-y-0"
              : "grid-cols-1"
          }`}
        >
          {visibleVersions.map((ver) => {
            const style = TIER_STYLES[ver.tier];
            return (
              <article
                key={ver.tier}
                className={`flex min-w-0 flex-col overflow-hidden rounded-xl border bg-[#FAF8F4] ${style.border} ${
                  viewMode === "columns"
                    ? "lg:row-span-4 lg:grid lg:grid-rows-subgrid"
                    : ""
                }`}
              >
                <div
                  className={`border-b px-4 py-3.5 ${style.headerBg} ${style.border}`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase ${style.badge}`}
                    >
                      {ver.label}
                    </span>
                    <span className="text-[11px] text-[#6E6862]">
                      {ver.subtitle}
                    </span>
                  </div>
                </div>

                <div className="px-4 pt-4">
                  <p className="font-mono text-[10px] tracking-[0.12em] text-[#8E8882] uppercase">
                    Nội dung Prompt
                  </p>
                  <pre className="mt-1.5 max-w-full whitespace-pre-wrap break-words rounded-lg bg-[#181615] p-3.5 font-mono text-[11px] leading-relaxed text-[#E9E4DC]">
                    {ver.promptText}
                  </pre>
                </div>

                <div className="flex flex-1 flex-col px-4 pt-4">
                  <p
                    className={`font-mono text-[10px] tracking-[0.12em] uppercase ${style.accent}`}
                  >
                    Tóm tắt kết quả đầu ra từ AI
                  </p>
                  <div className="mt-1.5 flex-1 rounded-lg border border-[#E5E0D7] bg-[#F4F1EA] p-3.5 text-xs sm:text-[13px] leading-relaxed text-[#1A1715]">
                    <FormattedText text={ver.aiOutput} />
                  </div>
                </div>

                <div className="flex flex-col px-4 py-4">
                  <div className="flex-1 rounded-lg border border-[#E4D2C2] bg-[#F3E6DA]/60 px-3.5 py-2.5 text-xs leading-relaxed text-[#4E4944]">
                    <strong className="font-medium text-[#9E4425]">
                      Sắc thái &amp; Đánh giá:
                    </strong>{" "}
                    <FormattedText text={ver.nuanceNote} />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Comparison Matrix & Effectiveness Analysis */}
      <div className="space-y-4 pt-2">
        <div className="flex items-center gap-2 text-[#C85A32]">
          <GitCompare className="h-4 w-4" aria-hidden="true" />
          <h3 className="font-mono text-[11px] tracking-[0.14em] uppercase">
            Đối chiếu sắc thái &amp; Phân tích hiệu quả
          </h3>
        </div>

        <div className="overflow-x-auto rounded-xl border border-[#E0DBD2] bg-[#FAF8F4]">
          <table className="w-full min-w-[680px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-[#E5E0D7] bg-[#EFECE6]/70 font-mono text-[10px] uppercase text-[#7A746E]">
                <th className="px-4 py-3">Tiêu chí so sánh</th>
                <th className="px-4 py-3">Prompt cơ bản</th>
                <th className="px-4 py-3">Prompt cải tiến</th>
                <th className="px-4 py-3 text-[#C85A32]">Prompt nâng cao</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8E4DC] text-[#3A3531]">
              {task.comparisonRows.map((row) => (
                <tr key={row.criterion} className="align-top">
                  <td className="px-4 py-3.5 font-semibold text-[#1A1715]">
                    {row.criterion}
                  </td>
                  <td className="px-4 py-3.5 leading-relaxed text-[#5E5852]">
                    <FormattedText text={row.basicNote} />
                  </td>
                  <td className="px-4 py-3.5 leading-relaxed text-[#5E5852]">
                    <FormattedText text={row.improvedNote} />
                  </td>
                  <td className="px-4 py-3.5 leading-relaxed text-[#1A1715]">
                    <FormattedText text={row.advancedNote} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="rounded-xl border border-[#E4D2C2] bg-[#F3E6DA]/70 p-5">
          <div className="flex items-center gap-2 text-[#9E4425]">
            <Layers className="h-4 w-4" aria-hidden="true" />
            <h4 className="font-mono text-[10px] tracking-[0.14em] uppercase">
              Lý do Prompt hiệu quả hơn
            </h4>
          </div>
          <p className="mt-2.5 text-sm leading-relaxed text-[#3A3531]">
            <FormattedText text={task.effectivenessAnalysis} />
          </p>
        </div>
      </div>
    </section>
  );
}

export function Assignment03({ assignment, assignmentIndex }: AssignmentProps) {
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
                  {textContent.assignment3.title}
                </span>
              </div>
              <p className="text-sm sm:text-[15px] leading-relaxed text-[#3A3531]">
                {ASSIGNMENT_03_OVERVIEW.goal}
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                <span className="rounded-full bg-[#EFE5DD] px-3 py-1 font-mono text-[11px] font-medium text-[#A84824]">
                  3 tác vụ học tập
                </span>
                <span className="rounded-full bg-[#EFECE6] px-3 py-1 font-mono text-[11px] text-[#3A3531]">
                  3 phiên bản / tác vụ (9 prompts)
                </span>
                <span className="rounded-full bg-[#EFECE6] px-3 py-1 font-mono text-[11px] text-[#3A3531]">
                  {ASSIGNMENT_03_OVERVIEW.aiTool}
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

          <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-[#E4D2C2] bg-[#F3E6DA]/60 px-4 py-3 text-xs sm:text-[13px] leading-relaxed text-[#4E4944]">
            <Info
              className="mt-0.5 h-4 w-4 shrink-0 text-[#9E4425]"
              aria-hidden="true"
            />
            <p>
              <strong className="font-medium text-[#9E4425]">Lưu ý:</strong> Các
              kết quả đầu ra từ AI trên trang này đã được tóm tắt và rút gọn để
              thuận tiện cho việc đối chiếu trực quan. Để xem toàn bộ phản hồi
              nguyên văn và chi tiết đầy đủ, vui lòng{" "}
              <button
                type="button"
                onClick={() => setPdfOpen(true)}
                className="font-semibold text-[#C85A32] underline underline-offset-2 hover:text-[#9E4425] cursor-pointer"
              >
                mở file PDF báo cáo
              </button>
              .
            </p>
          </div>

          {/* Quick-Jump Index to all 3 tasks + principles */}
          <div className="mt-6 border-t border-[#E8E2D9] pt-5">
            <div className="flex items-center gap-2 text-[#8E8882]">
              <ListOrdered className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="font-mono text-[10px] tracking-[0.14em] uppercase">
                Mục lục bài tập
              </span>
            </div>

            <nav
              aria-label="Mục lục các tác vụ"
              className="mt-3 grid grid-cols-1 gap-2.5"
            >
              {ASSIGNMENT_03_TASKS.map((task) => (
                <a
                  key={task.id}
                  href={`#${task.id}`}
                  className="flex items-center gap-2.5 rounded-lg bg-[#EFECE6] px-3 py-2.5 text-xs text-[#3A3531] hover:bg-[#E5E0D7] hover:text-[#1A1715] transition-colors"
                >
                  <span className="font-mono text-[10px] font-semibold text-[#C85A32]">
                    {task.number}
                  </span>
                  <span className="truncate font-medium">{task.title}</span>
                </a>
              ))}
              <a
                href="#nguyen-tac-prompt"
                className="flex items-center gap-2.5 rounded-lg bg-[#F3E6DA] px-3 py-2.5 text-xs text-[#9E4425] hover:bg-[#EAD8C8] transition-colors"
              >
                <BookOpen className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span className="truncate font-medium">
                  Tổng hợp 5 nguyên tắc &amp; 6 mẹo viết Prompt hiệu quả
                </span>
              </a>
            </nav>
          </div>
        </section>

        {/* All 3 Tasks Rendered Directly on the Page */}
        {ASSIGNMENT_03_TASKS.map((task) => (
          <TaskComparisonSection key={task.id} task={task} />
        ))}

        {/* Synthesized Principles & Prompting Tips */}
        <section
          id="nguyen-tac-prompt"
          className="scroll-mt-20 space-y-6 rounded-2xl border border-[#E5E0D7] bg-[#FAF8F4] p-6 sm:p-8"
        >
          <div className="flex items-center gap-2 text-[#C85A32]">
            <Lightbulb className="h-4 w-4" aria-hidden="true" />
            <h2 className="font-mono text-[11px] tracking-[0.14em] uppercase">
              04 / Tổng hợp 5 nguyên tắc &amp; 6 mẹo viết Prompt hiệu quả
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {ASSIGNMENT_03_PRINCIPLES.map((item) => (
              <div
                key={item.number}
                className="rounded-xl border border-[#E0DBD2] bg-[#EFECE6]/70 p-5"
              >
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-6 min-w-6 items-center justify-center rounded bg-[#E85322] px-1.5 font-mono text-[11px] font-semibold text-white">
                    {item.number}
                  </span>
                  <h3 className="text-sm font-bold text-[#1A1715]">
                    {item.title}
                  </h3>
                </div>
                <p className="mt-2.5 text-xs sm:text-[13px] leading-relaxed text-[#5E5852]">
                  {item.description}
                </p>
                <p className="mt-3 rounded-lg border border-[#E0DBD2] bg-[#FAF8F4] px-3 py-2 text-xs text-[#3A3531]">
                  <strong className="font-medium text-[#C85A32]">
                    Ví dụ từ bài tập:
                  </strong>{" "}
                  <FormattedText text={item.exampleFromAssignment} />
                </p>
              </div>
            ))}
          </div>

          <div className="border-t border-[#E8E2D9] pt-6">
            <p className="font-mono text-[10px] tracking-[0.14em] text-[#9E4425] uppercase">
              Một số mẹo thực hành
            </p>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {ASSIGNMENT_03_TIPS.map((tip) => (
                <div
                  key={tip.number}
                  className="rounded-xl border border-[#E4D2C2] bg-[#F3E6DA]/60 p-4"
                >
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[11px] font-semibold text-[#C85A32]">
                      {tip.number}
                    </span>
                    <h4 className="text-xs sm:text-sm font-semibold text-[#1A1715]">
                      {tip.title}
                    </h4>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#5E5852]">
                    {tip.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      <PdfPreviewModal
        open={pdfOpen}
        title={assignment.title}
        previewUrl={textContent.assignment3.pdfPreviewUrl}
        externalUrl={textContent.assignment3.pdfExternalUrl}
        onClose={() => setPdfOpen(false)}
      />
    </AssignmentTemplate>
  );
}

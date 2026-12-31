import { useState } from "react";
import {
  AlertCircle,
  Cpu,
  FileText,
  Lightbulb,
  Users,
  Wrench,
} from "lucide-react";
import type { AssignmentItem } from "../../data/portfolio";
import {
  VIDEO_APPLICATIONS,
  VIDEO_CHALLENGES,
  VIDEO_GROUP_INFO,
  VIDEO_LESSONS,
  VIDEO_TOOLS,
} from "../../data/videoReport";
import { textContent } from "../../constants";
import { VideoTemplate } from "../templates/VideoTemplate";
import { PdfPreviewModal } from "../PdfPreviewModal";

interface VideoShowcaseProps {
  assignment: AssignmentItem;
  assignmentIndex: number;
}

export function VideoShowcase({
  assignment,
  assignmentIndex,
}: VideoShowcaseProps) {
  const [pdfOpen, setPdfOpen] = useState(false);

  return (
    <VideoTemplate
      assignment={assignment}
      assignmentIndex={assignmentIndex}
    >
      <div className="space-y-6">
        {/* Report Header + PDF Button */}
        <section className="rounded-2xl border border-[#E5E0D7] bg-[#FAF8F4] p-6 sm:p-7">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="flex items-center gap-2 text-[#C85A32]">
                <Users className="h-4 w-4" aria-hidden="true" />
                <span className="font-mono text-[11px] tracking-[0.14em] uppercase">
                  Thành viên nhóm và phân công · {VIDEO_GROUP_INFO.groupName} · Lớp{" "}
                  {VIDEO_GROUP_INFO.classCode}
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
              <span>Xem báo cáo PDF</span>
            </button>
          </div>

          {/* 5 Group Members & Task Assignment */}
          <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
            {VIDEO_GROUP_INFO.members.map((member) => (
              <div
                key={member.studentId}
                className="rounded-xl border border-[#E5E0D7] bg-[#EFECE6]/70 p-3.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] text-[#7A746E]">
                    {member.studentId}
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 font-mono text-[9px] font-semibold uppercase ${
                      member.role === "Trưởng nhóm"
                        ? "bg-[#E85322] text-white"
                        : "bg-[#E5E0D7] text-[#4E4944]"
                    }`}
                  >
                    {member.role}
                  </span>
                </div>
                <p className="mt-1.5 text-xs font-bold text-[#1A1715]">
                  {member.name}
                </p>
                <p className="mt-1 text-[11px] leading-relaxed text-[#5E5852]">
                  {member.task}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 3 AI Applications in the Video */}
        <section className="rounded-2xl border border-[#E5E0D7] bg-[#FAF8F4] p-6 sm:p-7">
          <div className="flex items-center gap-2 text-[#C85A32]">
            <Cpu className="h-4 w-4" aria-hidden="true" />
            <h3 className="font-mono text-[11px] tracking-[0.14em] uppercase">
              Nội dung chính · 3 ứng dụng AI trong khoa học &amp; kỹ thuật
            </h3>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
            {VIDEO_APPLICATIONS.map((app) => (
              <article
                key={app.number}
                className="flex flex-col rounded-xl border border-[#E0DBD2] bg-[#EFECE6]/60 p-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex h-6 min-w-6 items-center justify-center rounded bg-[#E85322] px-1.5 font-mono text-[11px] font-semibold text-white">
                    {app.number}
                  </span>
                  <span className="truncate font-mono text-[10px] text-[#7A746E]">
                    {app.owners}
                  </span>
                </div>
                <h4 className="mt-3 text-sm font-bold text-[#1A1715]">
                  {app.title}
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-[#4E4944]">
                  {app.summary}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Digital & AI Tools Used */}
        <section className="rounded-2xl border border-[#E5E0D7] bg-[#FAF8F4] p-6 sm:p-7">
          <div className="flex items-center gap-2 text-[#C85A32]">
            <Wrench className="h-4 w-4" aria-hidden="true" />
            <h3 className="font-mono text-[11px] tracking-[0.14em] uppercase">
              Công cụ công nghệ số &amp; AI đã sử dụng
            </h3>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {VIDEO_TOOLS.map((tool) => (
              <div
                key={tool.name}
                className="rounded-xl border border-[#E0DBD2] bg-[#EFECE6]/60 p-4"
              >
                <h4 className="text-sm font-bold text-[#1A1715]">{tool.name}</h4>
                <p className="mt-1.5 text-xs leading-relaxed text-[#3A3531]">
                  {tool.purpose}
                </p>
                <p className="mt-2 border-t border-[#E0DBD2] pt-2 text-[11px] leading-relaxed text-[#6E6862]">
                  {tool.evaluation}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Challenges & Lessons Learned */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <section className="rounded-2xl border border-[#E4D2C2] bg-[#F3E6DA]/60 p-6 sm:p-7">
            <div className="flex items-center gap-2 text-[#9E4425]">
              <AlertCircle className="h-4 w-4" aria-hidden="true" />
              <h3 className="font-mono text-[11px] tracking-[0.14em] uppercase">
                Khó khăn &amp; Cách khắc phục
              </h3>
            </div>

            <div className="mt-4 space-y-3">
              {VIDEO_CHALLENGES.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-[#E4D2C2] bg-[#FAF8F4] p-4"
                >
                  <h4 className="text-xs sm:text-sm font-bold text-[#1A1715]">
                    {item.title}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#4E4944]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-[#E5E0D7] bg-[#FAF8F4] p-6 sm:p-7">
            <div className="flex items-center gap-2 text-[#C85A32]">
              <Lightbulb className="h-4 w-4" aria-hidden="true" />
              <h3 className="font-mono text-[11px] tracking-[0.14em] uppercase">
                Bài học kinh nghiệm rút ra
              </h3>
            </div>

            <ul className="mt-4 space-y-2.5">
              {VIDEO_LESSONS.map((lesson, idx) => (
                <li
                  key={lesson}
                  className="flex items-start gap-2.5 rounded-xl border border-[#E5E0D7] bg-[#EFECE6]/60 px-4 py-3 text-xs leading-relaxed text-[#3A3531]"
                >
                  <span className="mt-0.5 inline-flex h-5 min-w-5 items-center justify-center rounded bg-[#E85322] px-1 font-mono text-[10px] font-semibold text-white">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span>{lesson}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>

      <PdfPreviewModal
        open={pdfOpen}
        title={`${assignment.title} — Hồ sơ Nhóm 29`}
        previewUrl={textContent.video.pdfPreviewUrl}
        externalUrl={textContent.video.pdfExternalUrl}
        onClose={() => setPdfOpen(false)}
      />
    </VideoTemplate>
  );
}

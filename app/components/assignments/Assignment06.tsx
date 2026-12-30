import { ShieldCheck } from "lucide-react";
import type { AssignmentItem } from "../../data/portfolio";
import { AssignmentTemplate } from "../templates/AssignmentTemplate";

interface AssignmentProps {
  assignment: AssignmentItem;
  assignmentIndex: number;
}

const PRINCIPLES = [
  {
    number: "01",
    title: "Minh bạch & trích dẫn rõ ràng",
    detail: "Ghi nhận rõ phần nội dung hoặc công cụ AI đã hỗ trợ trong bài làm và nghiên cứu.",
  },
  {
    number: "02",
    title: "Kiểm chứng độ chính xác",
    detail: "Luôn kiểm tra lại chứng minh, số liệu và tài liệu tham khảo từ nguồn học thuật đáng tin cậy.",
  },
  {
    number: "03",
    title: "Bảo vệ dữ liệu & liêm chính học thuật",
    detail: "Không đưa thông tin nhạy cảm lên công cụ AI và không sao chép thụ động kết quả đầu ra.",
  },
];

export function Assignment06({ assignment, assignmentIndex }: AssignmentProps) {
  return (
    <AssignmentTemplate
      assignment={assignment}
      assignmentIndex={assignmentIndex}
    >
      <section className="rounded-xl bg-[#EFECE6] p-6 sm:p-7 border border-[#E5E0D7]">
        <div className="flex items-center gap-2 text-[#C85A32]">
          <ShieldCheck className="h-4 w-4" aria-hidden="true" />
          <h3 className="font-mono text-[11px] tracking-[0.14em] uppercase">
            Bộ nguyên tắc cá nhân về sử dụng AI có trách nhiệm
          </h3>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
          {PRINCIPLES.map((item) => (
            <div
              key={item.number}
              className="rounded-lg bg-[#F8F7F2] p-5 border border-[#E5E0D7]"
            >
              <span className="font-mono text-[11px] text-[#C85A32]">
                {item.number}
              </span>
              <h4 className="mt-1.5 text-sm font-semibold text-[#1A1715]">
                {item.title}
              </h4>
              <p className="mt-2 text-xs leading-relaxed text-[#5E5852]">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </section>
    </AssignmentTemplate>
  );
}

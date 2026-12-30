import { BookOpenCheck, FileSearch } from "lucide-react";
import type { AssignmentItem } from "../../data/portfolio";
import { AssignmentTemplate } from "../templates/AssignmentTemplate";

interface AssignmentProps {
  assignment: AssignmentItem;
  assignmentIndex: number;
}

export function Assignment07({ assignment, assignmentIndex }: AssignmentProps) {
  return (
    <AssignmentTemplate
      assignment={assignment}
      assignmentIndex={assignmentIndex}
    >
      <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="rounded-xl bg-[#EFECE6] p-6 border border-[#E5E0D7]">
          <div className="flex items-center gap-2 text-[#C85A32]">
            <FileSearch className="h-4 w-4" aria-hidden="true" />
            <h3 className="font-mono text-[11px] tracking-[0.14em] uppercase">
              Tài liệu phân tích &amp; câu hỏi nghiên cứu
            </h3>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-[#5E5852]">
            Liệt kê tài liệu chuyên ngành trong Khoa học tự nhiên &amp; Kỹ thuật - Công nghệ đã đưa vào trợ lý nghiên cứu AI (ví dụ: NotebookLM, Elicit hoặc Consensus) cùng các câu hỏi trọng tâm.
          </p>
        </div>

        <div className="rounded-xl bg-[#EFECE6] p-6 border border-[#E5E0D7]">
          <div className="flex items-center gap-2 text-[#C85A32]">
            <BookOpenCheck className="h-4 w-4" aria-hidden="true" />
            <h3 className="font-mono text-[11px] tracking-[0.14em] uppercase">
              Kết quả tổng hợp &amp; kiểm chứng
            </h3>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-[#5E5852]">
            Trình bày bản tóm tắt phương pháp, kết quả chính trích xuất từ tài liệu và phần tự kiểm chứng lại các trích dẫn gốc.
          </p>
        </div>
      </section>
    </AssignmentTemplate>
  );
}

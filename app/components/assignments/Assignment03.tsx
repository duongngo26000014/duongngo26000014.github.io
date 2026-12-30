import { MessageSquare, Sparkles } from "lucide-react";
import type { AssignmentItem } from "../../data/portfolio";
import { AssignmentTemplate } from "../templates/AssignmentTemplate";

interface AssignmentProps {
  assignment: AssignmentItem;
  assignmentIndex: number;
}

export function Assignment03({ assignment, assignmentIndex }: AssignmentProps) {
  return (
    <AssignmentTemplate
      assignment={assignment}
      assignmentIndex={assignmentIndex}
    >
      <section className="space-y-6">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-xl bg-[#EFECE6] p-6 border border-[#E5E0D7]">
            <div className="flex items-center gap-2 text-[#8E8882]">
              <MessageSquare className="h-4 w-4" aria-hidden="true" />
              <h3 className="font-mono text-[11px] tracking-[0.14em] uppercase">
                Prompt ban đầu
              </h3>
            </div>
            <p className="mt-3 rounded-lg bg-[#F8F7F2] p-4 text-xs sm:text-sm leading-relaxed text-[#5E5852] border border-[#E5E0D7]">
              Chèn nội dung Prompt ban đầu (ngắn gọn, chưa có ngữ cảnh và ràng buộc đầu ra) tại đây.
            </p>
          </div>

          <div className="rounded-xl bg-[#EFECE6] p-6 border border-[#E5E0D7]">
            <div className="flex items-center gap-2 text-[#C85A32]">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              <h3 className="font-mono text-[11px] tracking-[0.14em] uppercase">
                Prompt cải tiến
              </h3>
            </div>
            <p className="mt-3 rounded-lg bg-[#F8F7F2] p-4 text-xs sm:text-sm leading-relaxed text-[#3A3531] border border-[#E5E0D7]">
              Chèn Prompt cải tiến (đã bổ sung vai trò, bối cảnh môn học, yêu cầu từng bước và định dạng đầu ra) tại đây.
            </p>
          </div>
        </div>

        <div className="rounded-xl bg-[#EFECE6] p-6 border border-[#E5E0D7]">
          <h3 className="font-mono text-[11px] tracking-[0.14em] text-[#C85A32] uppercase">
            So sánh kết quả đầu ra từ AI
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-[#5E5852]">
            Ghi lại sự khác biệt về độ chính xác, cấu trúc trình bày và mức độ hữu ích cho tác vụ học tập giữa hai phiên bản Prompt.
          </p>
        </div>
      </section>
    </AssignmentTemplate>
  );
}

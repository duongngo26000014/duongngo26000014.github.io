import { Layers, Wand2 } from "lucide-react";
import type { AssignmentItem } from "../../data/portfolio";
import { AssignmentTemplate } from "../templates/AssignmentTemplate";

interface AssignmentProps {
  assignment: AssignmentItem;
  assignmentIndex: number;
}

export function Assignment05({ assignment, assignmentIndex }: AssignmentProps) {
  return (
    <AssignmentTemplate
      assignment={assignment}
      assignmentIndex={assignmentIndex}
    >
      <section className="space-y-6">
        <div className="rounded-xl bg-[#EFECE6] p-6 border border-[#E5E0D7]">
          <div className="flex items-center gap-2 text-[#C85A32]">
            <Wand2 className="h-4 w-4" aria-hidden="true" />
            <h3 className="font-mono text-[11px] tracking-[0.14em] uppercase">
              Sản phẩm nội dung số hoàn thiện
            </h3>
          </div>
          <div className="mt-4 flex min-h-44 items-center justify-center rounded-lg border border-dashed border-[#CFC9BE] bg-[#F8F7F2] p-6 text-center text-xs text-[#7A746E]">
            Trưng bày sản phẩm nội dung số hoàn thiện (hình ảnh, video hoặc bài viết) được hỗ trợ bởi AI tạo sinh tại đây.
          </div>
        </div>

        <div className="rounded-xl bg-[#EFECE6] p-6 border border-[#E5E0D7]">
          <div className="flex items-center gap-2 text-[#C85A32]">
            <Layers className="h-4 w-4" aria-hidden="true" />
            <h3 className="font-mono text-[11px] tracking-[0.14em] uppercase">
              Quy trình sáng tạo &amp; tinh chỉnh
            </h3>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-[#5E5852]">
            Tóm tắt các bước từ ý tưởng ban đầu, lựa chọn công cụ AI tạo sinh đến khâu biên tập và kiểm tra chất lượng cuối cùng.
          </p>
        </div>
      </section>
    </AssignmentTemplate>
  );
}

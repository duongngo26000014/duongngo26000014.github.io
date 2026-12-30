import { ClipboardList, Users } from "lucide-react";
import type { AssignmentItem } from "../../data/portfolio";
import { AssignmentTemplate } from "../templates/AssignmentTemplate";

interface AssignmentProps {
  assignment: AssignmentItem;
  assignmentIndex: number;
}

export function Assignment04({ assignment, assignmentIndex }: AssignmentProps) {
  return (
    <AssignmentTemplate
      assignment={assignment}
      assignmentIndex={assignmentIndex}
    >
      <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="rounded-xl bg-[#EFECE6] p-6 border border-[#E5E0D7]">
          <div className="flex items-center gap-2 text-[#C85A32]">
            <ClipboardList className="h-4 w-4" aria-hidden="true" />
            <h3 className="font-mono text-[11px] tracking-[0.14em] uppercase">
              Công cụ quản lý dự án nhóm
            </h3>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-[#5E5852]">
            Mô tả công cụ nhóm đã sử dụng (ví dụ: Trello, Notion, GitHub Projects hoặc Google Workspace), cách chia bảng công việc và gắn hạn hoàn thành.
          </p>
        </div>

        <div className="rounded-xl bg-[#EFECE6] p-6 border border-[#E5E0D7]">
          <div className="flex items-center gap-2 text-[#C85A32]">
            <Users className="h-4 w-4" aria-hidden="true" />
            <h3 className="font-mono text-[11px] tracking-[0.14em] uppercase">
              Cách thức phối hợp trực tuyến &amp; minh chứng
            </h3>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-[#5E5852]">
            Trình bày quy trình trao đổi, phản biện tài liệu chung và ảnh chụp minh chứng phân công nhiệm vụ giữa các thành viên.
          </p>
        </div>
      </section>
    </AssignmentTemplate>
  );
}

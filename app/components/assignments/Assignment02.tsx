import { CheckCircle2, Search } from "lucide-react";
import type { AssignmentItem } from "../../data/portfolio";
import { AssignmentTemplate } from "../templates/AssignmentTemplate";

interface AssignmentProps {
  assignment: AssignmentItem;
  assignmentIndex: number;
}

export function Assignment02({ assignment, assignmentIndex }: AssignmentProps) {
  return (
    <AssignmentTemplate
      assignment={assignment}
      assignmentIndex={assignmentIndex}
    >
      <section className="space-y-6">
        <div className="rounded-xl bg-[#EFECE6] p-6 border border-[#E5E0D7]">
          <div className="flex items-center gap-2 text-[#C85A32]">
            <Search className="h-4 w-4" aria-hidden="true" />
            <h3 className="font-mono text-[11px] tracking-[0.14em] uppercase">
              Truy vấn bằng toán tử tìm kiếm nâng cao
            </h3>
          </div>
          <div className="mt-4 space-y-2 font-mono text-xs text-[#1A1715]">
            <p className="rounded-lg bg-[#F8F7F2] px-3.5 py-2.5 border border-[#E5E0D7]">
              &quot;fourier analysis&quot; AND (&quot;convergence&quot; OR &quot;dirichlet kernel&quot;) filetype:pdf site:.edu
            </p>
          </div>
        </div>

        <div className="rounded-xl bg-[#EFECE6] p-6 border border-[#E5E0D7]">
          <div className="flex items-center gap-2 text-[#C85A32]">
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            <h3 className="font-mono text-[11px] tracking-[0.14em] uppercase">
              Bảng đánh giá nguồn tin học thuật
            </h3>
          </div>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-[#DFDAD0] font-mono text-[10px] uppercase text-[#8E8882]">
                  <th className="py-2.5 pr-4">Nguồn tài liệu</th>
                  <th className="py-2.5 pr-4">Tác giả / Nhà xuất bản</th>
                  <th className="py-2.5 pr-4">Năm</th>
                  <th className="py-2.5">Đánh giá độ tin cậy</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E0D7] text-[#3A3531]">
                <tr>
                  <td className="py-3 pr-4 font-medium">Nguồn 1 (Cập nhật tên tài liệu)</td>
                  <td className="py-3 pr-4">—</td>
                  <td className="py-3 pr-4">—</td>
                  <td className="py-3">Đạt tiêu chí học thuật (peer-reviewed)</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-medium">Nguồn 2 (Cập nhật tên tài liệu)</td>
                  <td className="py-3 pr-4">—</td>
                  <td className="py-3 pr-4">—</td>
                  <td className="py-3">Cần đối chiếu thêm nguồn gốc</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </AssignmentTemplate>
  );
}

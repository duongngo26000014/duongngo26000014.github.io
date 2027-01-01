export type EvidenceTool = "Trello" | "Google Drive" | "Google Docs" | "Discord";

export interface EvidencePhoto {
  /** Path under /public, e.g. "/images/assignment4/06_trello_checklist.png" */
  src: string;
  tool: EvidenceTool;
  caption: string;
}

export interface CollabTool {
  name: EvidenceTool;
  purpose: string;
  trace: string;
  strength: string;
  limitation: string;
}

export interface ChallengeSolution {
  challenge: string;
  solution: string;
}

export const ASSIGNMENT_04_OVERVIEW = {
  project: "Cẩm nang An toàn thực phẩm và Quyền người tiêu dùng",
  group: "Nhóm 29 · 05 thành viên",
  role: "Phụ trách tổ chức tài nguyên và hỗ trợ biên tập",
  goal: "Xây dựng cẩm nang ngắn, dễ đọc giúp người tiêu dùng nhận biết nguy cơ mất an toàn thực phẩm, lựa chọn và bảo quản thực phẩm, đồng thời nắm được các quyền cơ bản khi mua hàng. Mục tiêu cá nhân: thực hành lưu trữ có hệ thống, quản lý thời hạn và phản hồi trên môi trường số.",
};

export const ASSIGNMENT_04_TOOLS: CollabTool[] = [
  {
    name: "Trello",
    purpose: "Phân rã nhiệm vụ, giao người phụ trách, hạn hoàn thành và theo dõi trạng thái.",
    trace: "Thẻ việc, mô tả, checklist, nhãn, người được giao, hoạt động.",
    strength: "Dễ nhìn trạng thái và trách nhiệm cá nhân.",
    limitation: "Không lưu nội dung dài → gắn link sang Docs/Drive.",
  },
  {
    name: "Google Drive",
    purpose: "Lưu nguồn pháp luật, bản thảo, ảnh minh họa và sản phẩm.",
    trace: "Cấu trúc thư mục, tên tệp, quyền xem/chỉnh sửa.",
    strength: "Tập trung tệp, chia sẻ và phân quyền.",
    limitation: "Dễ rối nếu đặt tên tùy ý → áp dụng quy tắc đặt tên.",
  },
  {
    name: "Google Docs",
    purpose: "Soạn các phiên bản cẩm nang và góp ý trực tiếp.",
    trace: "Lịch sử phiên bản, bình luận, nội dung chỉnh sửa.",
    strength: "Cùng sửa nội dung, có lịch sử và bình luận.",
    limitation: "Dễ bị sửa chồng → xác định người rà soát cuối.",
  },
  {
    name: "Discord",
    purpose: "Trao đổi nhanh, báo tiến độ và xác nhận quyết định nhóm.",
    trace: "Tin nhắn, liên kết tài liệu, phản hồi theo chủ đề.",
    strength: "Trao đổi nhanh, thuận tiện thống nhất công việc.",
    limitation: "Tin nhắn trôi → ghim thông báo và cập nhật lại Trello.",
  },
];

export const ASSIGNMENT_04_WORKFLOW: { tool: EvidenceTool; step: string }[] = [
  { tool: "Trello", step: "Xác định nội dung và phân công" },
  { tool: "Google Drive", step: "Tìm tài liệu có nguồn, đưa vào Drive" },
  { tool: "Google Docs", step: "Soạn và chỉnh sửa bản thảo" },
  { tool: "Discord", step: "Trao đổi các điểm còn vướng" },
  { tool: "Google Drive", step: "Rà soát, đưa bản hoàn thiện vào 04_SAN_PHAM" },
];

export const ASSIGNMENT_04_DRIVE_FOLDERS = [
  { name: "00_QUAN_LY_DU_AN", note: "Kế hoạch, phân công" },
  { name: "01_TAI_LIEU_THAM_KHAO", note: "Văn bản pháp luật, nguồn" },
  { name: "02_BAN_THAO_GOOGLE_DOCS", note: "Ban_thao_01, Ban_thao_02" },
  { name: "03_HINH_ANH", note: "Hình minh họa" },
  { name: "04_SAN_PHAM", note: "Bản cẩm nang hoàn thiện" },
  { name: "05_MINH_CHUNG_CONG_TAC", note: "Ảnh chụp minh chứng" },
];

export const ASSIGNMENT_04_CHALLENGES: ChallengeSolution[] = [
  {
    challenge: "Thời gian thực hiện ngắn, dễ bỏ sót việc nhỏ.",
    solution:
      "Chia nhiệm vụ thành thẻ có đầu ra kiểm chứng; ưu tiên nội dung cốt lõi; đánh dấu tiến độ theo trạng thái Planned → In Progress → Done.",
  },
  {
    challenge: "Nội dung và tài liệu nằm rải rác ở nhiều công cụ.",
    solution:
      "Quy ước Google Drive làm nơi lưu bản chính, Trello giữ liên kết tác vụ, Discord chỉ dùng để thông báo quyết định.",
  },
  {
    challenge: "Dễ trùng bản thảo hoặc không rõ ai đã sửa.",
    solution:
      "Dùng tên tệp nhất quán, số phiên bản, lịch sử chỉnh sửa và bình luận Docs; chỉ xuất bản cuối sau bước rà soát.",
  },
];

export const ASSIGNMENT_04_LESSON =
  "Hiệu quả phối hợp phụ thuộc vào quy tắc sử dụng chung hơn là số lượng ứng dụng: mỗi công cụ đảm nhận một chức năng chính, và mọi quyết định quan trọng đều cần liên kết tới nhiệm vụ hoặc tệp tương ứng. Lần sau, tôi sẽ thống nhất quy trình ngay từ đầu và theo dõi tiến độ đều đặn hơn.";

/**
 * Evidence photos shown in the gallery.
 * To add more: put the image in public/images/assignment4/ and append an entry here.
 */
export const ASSIGNMENT_04_EVIDENCE: EvidencePhoto[] = [
  {
    src: "/images/assignment4/01_trello_board.png",
    tool: "Trello",
    caption: "Bảng Trello với 3 cột Planned / In Progress / Done và người phụ trách từng thẻ.",
  },
  {
    src: "/images/assignment4/02_drive_folders.png",
    tool: "Google Drive",
    caption: "Cấu trúc 6 thư mục đánh số từ 00_QUAN_LY_DU_AN đến 05_MINH_CHUNG_CONG_TAC.",
  },
  {
    src: "/images/assignment4/03_drive_ban_thao.png",
    tool: "Google Drive",
    caption: "Thư mục 02_BAN_THAO_GOOGLE_DOCS chứa hai bản thảo đặt tên theo quy chuẩn.",
  },
  {
    src: "/images/assignment4/04_docs_ban_thao_01.png",
    tool: "Google Docs",
    caption: "Bản thảo 01 của cẩm nang được biên tập trực tiếp trên Google Docs.",
  },
  {
    src: "/images/assignment4/05_discord_group.png",
    tool: "Discord",
    caption: "Kênh #group-project-1: mời thành viên, thống nhất dùng Trello và thu thập e-mail.",
  },
];

/** Minimum number of evidence photos required by the rubric. */
export const ASSIGNMENT_04_MIN_EVIDENCE = 8;

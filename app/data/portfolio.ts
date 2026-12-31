import { textContent } from "../constants";

export interface AssignmentItem {
  id: string;
  number: string;
  title: string;
  category: string;
  year: string;
  color: string;
  cardBg: string;
  accentColor: string;
  summary: string;
  deliverablesText: string;
  deliverables: string[];
  /** Optional YouTube video ID to embed full-width on the assignment page */
  youtubeId?: string;
  /** Optional short note badge displayed in the assignment stream */
  streamNote?: string;
}

export const ASSIGNMENTS: AssignmentItem[] = [
  {
    id: "youtube-video",
    number: "00",
    title: textContent.video.title,
    category: textContent.video.category,
    year: textContent.video.year,
    color: "#2B2927",
    cardBg: "#1F1D1B",
    accentColor: "#E85322",
    youtubeId: textContent.video.youtubeId,
    summary: textContent.video.summary,
    deliverablesText: textContent.video.deliverablesText,
    deliverables: ["Video thuyết trình", "Kịch bản 3 ứng dụng", "Hồ sơ nhóm 29"],
  },
  {
    id: "thao-tac-tep-tin-thu-muc",
    number: "01",
    title: textContent.assignment1.title,
    category: textContent.assignment1.category,
    year: textContent.assignment1.year,
    color: "#6B2D1B",
    cardBg: "#4E1E11",
    accentColor: "#E87344",
    summary: textContent.assignment1.summary,
    deliverablesText: textContent.assignment1.deliverablesText,
    deliverables: ["Cấu trúc thư mục", "Quy tắc đặt tên", "Ảnh minh họa"],
  },
  {
    id: "tim-kiem-thong-tin-hoc-thuat",
    number: "02",
    title: textContent.assignment2.title,
    category: textContent.assignment2.category,
    year: textContent.assignment2.year,
    color: "#1B433B",
    cardBg: "#13302A",
    accentColor: "#63B89E",
    summary: textContent.assignment2.summary,
    deliverablesText: textContent.assignment2.deliverablesText,
    deliverables: ["Toán tử nâng cao", "Tìm kiếm học thuật", "Đánh giá nguồn tin"],
  },
  {
    id: "viet-prompt-hieu-qua",
    number: "03",
    title: textContent.assignment3.title,
    category: textContent.assignment3.category,
    year: textContent.assignment3.year,
    color: "#2D264B",
    cardBg: "#211B38",
    accentColor: "#A596E8",
    summary: textContent.assignment3.summary,
    deliverablesText: textContent.assignment3.deliverablesText,
    deliverables: ["Prompt ban đầu", "Prompt cải tiến", "Đầu ra AI"],
  },
  {
    id: "cong-cu-hop-tac-truc-tuyen",
    number: "04",
    title: textContent.assignment4.title,
    category: textContent.assignment4.category,
    year: textContent.assignment4.year,
    color: "#4A4331",
    cardBg: "#363123",
    accentColor: "#D4BD8A",
    summary: textContent.assignment4.summary,
    deliverablesText: textContent.assignment4.deliverablesText,
    deliverables: ["Quản lý dự án", "Phối hợp nhóm", "Minh chứng"],
  },
  {
    id: "ai-tao-sinh-sang-tao-noi-dung",
    number: "05",
    title: textContent.assignment5.title,
    category: textContent.assignment5.category,
    year: textContent.assignment5.year,
    color: "#25323D",
    cardBg: "#1A242D",
    accentColor: "#7EB2D9",
    summary: textContent.assignment5.summary,
    deliverablesText: textContent.assignment5.deliverablesText,
    deliverables: ["AI tạo sinh", "Nội dung số", "Quy trình sáng tạo"],
  },
  {
    id: "su-dung-ai-co-trach-nhiem",
    number: "06",
    title: textContent.assignment6.title,
    category: textContent.assignment6.category,
    year: textContent.assignment6.year,
    streamNote: textContent.assignment6.streamNote,
    color: "#4F212B",
    cardBg: "#39171E",
    accentColor: "#DF7F95",
    summary: textContent.assignment6.summary,
    deliverablesText: textContent.assignment6.deliverablesText,
    deliverables: ["Nguyên tắc AI", "Liêm chính học thuật", "Nghiên cứu"],
  },
  {
    id: "phan-tich-tai-lieu-ai",
    number: "07",
    title: textContent.assignment7.title,
    category: textContent.assignment7.category,
    year: textContent.assignment7.year,
    color: "#3B2E2A",
    cardBg: "#281F1C",
    accentColor: "#D99B78",
    summary: textContent.assignment7.summary,
    deliverablesText: textContent.assignment7.deliverablesText,
    deliverables: ["Phân tích tài liệu", "Trợ lý nghiên cứu AI", "KHTN & KT-CN"],
  },
];

/** Dropdown menu items for the Assignments navigation button (1 video + 7 assignments) */
export const ASSIGNMENT_DROPDOWN_ITEMS = ASSIGNMENTS;

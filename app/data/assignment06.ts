export type Assignment06DocKey =
  | "phan1"
  | "phan2BaoCao"
  | "phan2SanPham"
  | "phan3"
  | "phan4";

export interface Assignment06DocRef {
  key: Assignment06DocKey;
  label: string;
}

export interface Assignment06Part {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  summaryPoints: string[];
  docs: Assignment06DocRef[];
  imageSrc?: string;
}

export const ASSIGNMENT_06_OVERVIEW = {
  goal: "Nghiên cứu chính sách sử dụng AI trong học thuật, thực hành hoàn thành một nhiệm vụ học tập có khai báo minh bạch, phân tích các vấn đề đạo đức, xây dựng bộ nguyên tắc cá nhân (6 nguyên tắc) và thiết kế infographic tuyên truyền sử dụng AI có trách nhiệm.",
};

export const ASSIGNMENT_06_PARTS: Assignment06Part[] = [
  {
    id: "phan-1-chinh-sach",
    number: "01",
    title: "Nghiên cứu chính sách sử dụng AI",
    subtitle: "RMIT Việt Nam · Đối chiếu ĐH Mở TP.HCM & VinUniversity",
    summaryPoints: [
      "RMIT Việt Nam xác định phạm vi dùng AI theo từng học phần và bài đánh giá (kể cả công cụ Val của trường), yêu cầu minh bạch, kiểm chứng nguồn gốc và lưu bản nháp để giải trình.",
      "Trường ĐH Mở TP.HCM (QĐ 623/QĐ-ĐHM) giới hạn tối đa 20% nội dung AI ở bậc sau đại học kèm xác nhận thư viện (và QĐ 2241/QĐ-ĐHM cho bậc đại học).",
      "VinUniversity áp dụng thang AI Assessment Scale (AIAS) gồm 5 mức từ không dùng AI đến khám phá với AI, không kết luận vi phạm chỉ dựa vào phần mềm phát hiện AI.",
    ],
    docs: [{ key: "phan1", label: "Báo cáo phân tích chính sách (PDF)" }],
  },
  {
    id: "phan-2-nhiem-vu",
    number: "02",
    title: "Thực hiện nhiệm vụ học tập với sự hỗ trợ của AI",
    subtitle: "Tạo đề cương ôn tập Đại số tuyến tính (6 chương) bằng ChatGPT",
    summaryPoints: [
      "Sử dụng ChatGPT kết hợp giáo trình Đại số tuyến tính (Phó Đức Tài) qua 2 vòng prompt để biên soạn đề cương ôn tập dài 17 trang (6 chương, mỗi chương 10 bài tập chính + lời giải cuối tài liệu).",
      "Đánh giá & chỉnh sửa: bổ sung mục lục, đánh số định nghĩa/định lý rõ ràng, thêm 3 bài nhận dạng và vẽ đường bậc hai ở Chương 6, rồi tự biên dịch LaTeX và rà soát độ chính xác toán học.",
      "Khai báo minh bạch công cụ duy nhất (ChatGPT), mục đích soạn đề cương và phần đóng góp kiểm chứng của sinh viên.",
    ],
    docs: [
      { key: "phan2BaoCao", label: "Báo cáo quá trình sử dụng AI (PDF)" },
      { key: "phan2SanPham", label: "Sản phẩm: Đề cương Đại số tuyến tính (PDF)" },
    ],
  },
  {
    id: "phan-3-dao-duc",
    number: "03",
    title: "Phân tích các vấn đề đạo đức trong học thuật",
    subtitle: "Ranh giới hỗ trợ/gian lận · Sở hữu trí tuệ · Tác động kỹ năng",
    summaryPoints: [
      "Ranh giới hỗ trợ hợp lý và gian lận (theo Điều 10 Thông tư 49/2026/TT-BGDĐT & RMIT): tự kiểm tra dựa trên phạm vi đề bài, ai thực hiện năng lực được chấm, và khả năng giải trình.",
      "Quyền sở hữu trí tuệ & trích dẫn (ICMJE, UNESCO): tách bạch bản quyền tài liệu đầu vào, trích dẫn nguồn gốc thật (tránh trích dẫn ảo) và không ghi AI là tác giả.",
      "Tác động đến học tập (nghiên cứu Bastani và Kestin 2025): lạm dụng chatbot làm giảm năng lực tự giải khi rút công cụ; cần tự làm bản đầu và chỉ dùng AI như gợi ý phản biện.",
    ],
    docs: [{ key: "phan3", label: "Bài phân tích đạo đức học thuật (PDF)" }],
  },
  {
    id: "phan-4-nguyen-tac",
    number: "04",
    title: "Bộ nguyên tắc cá nhân về sử dụng AI có trách nhiệm",
    subtitle: "6 nguyên tắc thực hành + 3 câu hỏi kiểm tra nhanh trước khi nộp",
    summaryPoints: [
      "Trước khi dùng AI: (1) Kiểm tra phạm vi được phép trong đề bài; (2) Tự thực hiện phần lập luận và phân tích cốt lõi.",
      "Trong khi làm bài: (3) Kiểm chứng số liệu, phép tính và tài liệu gốc; (4) Khai báo công cụ, lưu prompt/bản nháp và trích dẫn đúng nguồn; (5) Tôn trọng bản quyền và bảo mật dữ liệu.",
      "Trước khi nộp bài: (6) Tự kiểm tra kỹ năng bằng cách tự giải lại bài tương tự không cần AI, đối chiếu với checklist 3 câu hỏi.",
    ],
    docs: [{ key: "phan4", label: "Bộ nguyên tắc cá nhân (PDF)" }],
  },
  {
    id: "phan-5-infographic",
    number: "05",
    title: "Infographic: Sử dụng AI có trách nhiệm trong học thuật",
    subtitle: "Trực quan hóa theo Bộ nguyên tắc cá nhân ở Phần 4",
    summaryPoints: [
      "Infographic này được thiết kế bám sát trực tiếp Bộ nguyên tắc cá nhân ở Phần 4, hệ thống hóa 6 nguyên tắc theo 3 giai đoạn: Trước khi dùng AI, Trong khi làm bài, và Trước khi nộp bài.",
      "Nhấn mạnh phần Kiểm tra nhanh gồm 3 câu hỏi tự đối chiếu trước khi nộp sản phẩm học tập.",
    ],
    docs: [],
    imageSrc: "/images/assignment6/infographic.png",
  },
];

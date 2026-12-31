export interface GroupMember {
  studentId: string;
  name: string;
  role: string;
  task: string;
}

export interface VideoApplication {
  number: string;
  title: string;
  owners: string;
  summary: string;
}

export interface DigitalTool {
  name: string;
  purpose: string;
  evaluation: string;
}

export interface ChallengeItem {
  title: string;
  description: string;
}

export const VIDEO_GROUP_INFO = {
  groupName: "Nhóm 29",
  classCode: "QHT8",
  members: [
    {
      studentId: "26000014",
      name: "Ngô Quang Dương",
      role: "Trưởng nhóm",
      task: "Lên ý tưởng, phân công, dẫn chuyện, thu âm, làm slide & dựng video hoàn thiện.",
    },
    {
      studentId: "26000297",
      name: "Lê Tuấn Trọng Đạt",
      role: "Thành viên",
      task: "Kịch bản phần Xe tự hành trên Sao Hỏa (Perseverance).",
    },
    {
      studentId: "22000648",
      name: "Nguyễn Hoàng Đạt",
      role: "Thành viên",
      task: "Kịch bản phần Dự báo thời tiết toàn cầu (AIFS).",
    },
    {
      studentId: "26000298",
      name: "Nguyễn Quốc Đạt",
      role: "Thành viên",
      task: "Kịch bản phần Dự báo thời tiết toàn cầu (AIFS).",
    },
    {
      studentId: "26000015",
      name: "Đoàn Mạnh Đạt",
      role: "Thành viên",
      task: "Kịch bản phần AI trong Chứng minh Toán học & Lean.",
    },
  ] satisfies GroupMember[],
};

export const VIDEO_APPLICATIONS: VideoApplication[] = [
  {
    number: "01",
    title: "Xe tự hành trên Sao Hỏa (NASA Perseverance)",
    owners: "Lê Tuấn Trọng Đạt",
    summary:
      "AI hỗ trợ lập lộ trình từ ảnh quỹ đạo và dữ liệu độ dốc để đề xuất các điểm xe cần đi qua, giúp kỹ sư kiểm tra lệnh trên bản sao số trước khi kết hợp với khả năng quan sát tại chỗ.",
  },
  {
    number: "02",
    title: "Hệ thống dự báo thời tiết toàn cầu AIFS (ECMWF)",
    owners: "Nguyễn Hoàng Đạt & Nguyễn Quốc Đạt",
    summary:
      "Ứng dụng học máy dự báo theo từng bước 6 giờ và dự báo tổ hợp để đánh giá độ bất định; chạy song song với mô hình vật lý IFS (ví dụ bão Saudel) nhằm cải thiện dự báo hiện tượng cực đoan.",
  },
  {
    number: "03",
    title: "AI hỗ trợ Chứng minh Toán học & Lean",
    owners: "Đoàn Mạnh Đạt",
    summary:
      "AI gợi ý hướng tiếp cận cho các bài toán phức tạp (minh họa qua Navier–Stokes và giả thuyết Riemann), kết hợp công cụ Lean kiểm chứng từng bước suy luận hình thức.",
  },
];

export const VIDEO_TOOLS: DigitalTool[] = [
  {
    name: "ChatGPT",
    purpose: "Tìm ứng dụng AI, lên ý tưởng & chuẩn hóa lời dẫn (1,5–2 phút/phần).",
    evaluation: "Tiết kiệm đáng kể thời gian tìm kiếm thông tin và cấu trúc kịch bản.",
  },
  {
    name: "Canva AI",
    purpose: "Tạo slide thuyết trình, ghép audio và hiệu ứng chuyển tiếp.",
    evaluation: "Hình ảnh bắt mắt, chuyển cảnh mượt; có giới hạn số slide miễn phí.",
  },
  {
    name: "Kdenlive",
    purpose: "Ghép video giới thiệu nhóm với slide, chỉnh âm lượng và hoàn thiện.",
    evaluation: "Miễn phí, mã nguồn mở, dễ kiểm soát chi tiết bản dựng cuối.",
  },
  {
    name: "YouTube Studio",
    purpose: "Chia sẻ, lưu trữ video và tạo phụ đề tự động.",
    evaluation: "Tiện lợi cho việc chia sẻ và theo dõi bài thuyết trình.",
  },
];

export const VIDEO_CHALLENGES: ChallengeItem[] = [
  {
    title: "Giọng văn thiếu nhất quán giữa 3 phần",
    description:
      "Do chia làm 3 phần độc lập nên văn phong ban đầu khác nhau; trưởng nhóm đã chuẩn hóa bằng một mẫu prompt chung (template) về cấu trúc và độ dài.",
  },
  {
    title: "Khó sắp xếp lịch họp ghi hình chung",
    description:
      "Các thành viên có lịch học khác nhau; nhóm thống nhất quay tuần tự qua Zoom và một số bạn xin vào lớp online muộn 30 phút để hoàn thành đoạn giới thiệu.",
  },
];

export const VIDEO_LESSONS: string[] = [
  "Thống nhất khung nội dung (câu hỏi dẫn nhập, ví dụ, cách AI hỗ trợ, lợi ích, giới hạn) và thời lượng trước khi viết nháp.",
  "Giao đầu ra cụ thể và lưu minh chứng bản nháp có tên người thực hiện, nguồn tham khảo và phần đã chỉnh sửa.",
  "Luôn kiểm chứng lại thuật ngữ chuyên ngành, số liệu và mốc thời gian do AI sinh ra so với tài liệu gốc (NASA/JPL, ECMWF).",
  "Đọc thử kịch bản có bấm giờ, đánh dấu điểm chuyển slide trước khi thu âm và nhờ thành viên khác kiểm tra lại bản dựng.",
];

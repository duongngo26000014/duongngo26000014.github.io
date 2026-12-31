export interface SlideItem {
  number: string;
  title: string;
  highlights: string[];
  hasAiIllustration?: boolean;
}

export interface AiToolLog {
  id: string;
  name: string;
  category: string;
  purpose: string;
  promptUsed?: string;
  howAsked?: string;
  outputReceived: string;
  editingAndIntegration: string;
}

export interface ToolComparisonRow {
  criterion: string;
  chatgpt: string;
  dalle: string;
  canva: string;
}

export const ASSIGNMENT_05_OVERVIEW = {
  goal: "Sử dụng ba công cụ AI tạo sinh cho văn bản, hình ảnh, file thuyết trình để hỗ trợ quá trình tạo file thuyết trình về \"Nhận biết và phòng tránh lừa đảo trực tuyến\".",
  projectTitle: "Bài thuyết trình: Nhận biết và phòng tránh lừa đảo trực tuyến",
  targetAudience: "Sinh viên, gia đình và bạn bè",
  productFormat: "8 slide thuyết trình (Canva AI + DALL-E + ChatGPT)",
  humanVsAiRatio: "AI hỗ trợ + Đóng góp & kiểm chứng cá nhân",
};

export const ASSIGNMENT_05_SLIDES: SlideItem[] = [
  {
    number: "01",
    title: "Nhận biết và phòng tránh lừa đảo trực tuyến",
    highlights: [
      "Bảo vệ bản thân, gia đình và bạn bè",
      "Học phần Nhập môn công nghệ số và ứng dụng trí tuệ nhân tạo",
      "Ngô Quang Dương · 26000014 · QHT8",
    ],
  },
  {
    number: "02",
    title: "Vì sao cần quan tâm?",
    highlights: [
      "Câu hỏi mở: Nếu bạn thân gọi video nhờ chuyển tiền gấp, bạn sẽ kiểm tra bằng cách nào?",
      "Rủi ro: mất tiền, lộ thông tin cá nhân, mất quyền truy cập tài khoản.",
      "Một thói quen xác minh giúp bảo vệ mình và người thân.",
    ],
  },
  {
    number: "03",
    title: "Giả danh công an để dụ cài VNeID giả",
    hasAiIllustration: true,
    highlights: [
      "Vụ việc: Nạn nhân bị trừ gần 80 triệu đồng sau khi tải VNeID giả.",
      "Dấu hiệu: Số lạ báo lỗi định danh rồi gửi đường dẫn cài ứng dụng.",
      "Cách tránh: Bỏ qua đường dẫn; tự mở kho ứng dụng chính thức hoặc hỏi công an địa phương.",
    ],
  },
  {
    number: "04",
    title: "Việc nhẹ lương cao và bẫy chốt đơn ảo",
    hasAiIllustration: true,
    highlights: [
      "Vụ việc: Giao dịch đầu bình thường, sau đó nạn nhân nạp hơn 9 tỷ đồng khi giá trị đơn tăng.",
      "Dấu hiệu: Hứa hoa hồng cao, yêu cầu ứng tiền và nạp thêm để rút tiền.",
      "Cách tránh: Kiểm tra nhà tuyển dụng qua kênh chính thức; dừng ngay nếu bị đòi nạp tiền.",
    ],
  },
  {
    number: "05",
    title: "Mạo danh bạn bè qua video",
    hasAiIllustration: true,
    highlights: [
      "Vụ việc: Chuyển 75 triệu đồng sau khi thấy mặt bạn trong cuộc gọi video qua Facebook bị chiếm đoạt.",
      "Dấu hiệu: Nhờ vay tiền bất thường, thúc chuyển ngay hoặc chuyển vào tài khoản lạ.",
      "Cách tránh: Kết thúc cuộc gọi, gọi lại bằng số đã lưu hoặc xác minh qua kênh quen thuộc khác.",
    ],
  },
  {
    number: "06",
    title: "Cùng gia đình và bạn bè phòng tránh",
    highlights: [
      "Gia đình: Thống nhất gọi lại số đã lưu khi nhờ chuyển tiền; lưu số hỗ trợ chính thức của ngân hàng.",
      "Bạn bè: Gửi cảnh báo từ nguồn đáng tin và tập xử lý tình huống giả định.",
      "Nếu đã chuyển tiền: Dừng chuyển thêm, gọi ngay ngân hàng, lưu bằng chứng và trình báo công an.",
    ],
  },
  {
    number: "07",
    title: "Tổng kết các dấu hiệu lừa đảo",
    highlights: [
      "Giả danh cơ quan, doanh nghiệp hoặc người quen.",
      "Dọa hậu quả, thúc giục hoặc yêu cầu giữ bí mật.",
      "Gửi đường dẫn lạ, yêu cầu cài ứng dụng hoặc cung cấp mật khẩu, mã OTP.",
      "Hứa hoa hồng cao, đòi nạp tiền trước hoặc chuyển vào tài khoản lạ.",
    ],
  },
  {
    number: "08",
    title: "Tổng kết các cách phòng tránh",
    highlights: [
      "Dừng lại: Hoãn bấm link, cài ứng dụng hoặc chuyển tiền khi bị thúc giục.",
      "Xác minh độc lập: Gọi số đã lưu hoặc tự mở ứng dụng, trang web chính thức.",
      "Bảo vệ tài khoản: Giữ kín mật khẩu và mã OTP; chỉ tải ứng dụng từ nguồn chính thức.",
      "Xử lý sớm: Gọi ngay ngân hàng, lưu bằng chứng và trình báo công an.",
    ],
  },
];

export const ASSIGNMENT_05_TOOLS: AiToolLog[] = [
  {
    id: "chatgpt",
    name: "ChatGPT",
    category: "AI tạo văn bản",
    purpose: "Lên dàn ý bài thuyết trình 8 slide, rút gọn văn bản và gợi ý slide cần ảnh minh họa.",
    promptUsed:
      "Tôi là sinh viên, đang làm bài thuyết trình về các kỹ năng nhận biết, phòng tránh lừa đảo trực tuyến cho bản thân, gia đình, và bạn bè. Tôi chọn sử dụng ChatGPT để tạo văn bản, DALL-E để tạo hình ảnh minh họa, Canva AI để thiết kế slide. Hãy triển khai dàn ý gồm: (1) Đặt vấn đề, (2) Ba ví dụ lừa đảo hay gặp kèm dấu hiệu và cách phòng tránh, (3) Đề xuất việc cần làm cho gia đình/bạn bè, (4) Hai slide tổng kết dấu hiệu và cách phòng tránh. Xuất tiêu đề và nội dung súc tích cho từng slide và gợi ý slide nào cần ảnh minh họa từ DALL-E.",
    outputReceived:
      "Dàn ý hoàn chỉnh gồm 8 slide với tiêu đề, nội dung dạng gạch đầu dòng súc tích cho từng slide và gợi ý minh họa trực quan cho 3 slide tình huống (Slide 3, 4, 5).",
    editingAndIntegration:
      "Đối chiếu từng dữ kiện (80 triệu, 9 tỷ, 75 triệu) với bài báo gốc và cẩm nang do Bảo hiểm xã hội Việt Nam giới thiệu; tách bạch rõ chi tiết vụ việc với hành động xác minh đề xuất, chỉnh lại câu chữ trước khi đưa vào Canva AI.",
  },
  {
    id: "dalle",
    name: "DALL-E",
    category: "AI tạo hình ảnh",
    purpose: "Tạo hình minh họa hư cấu cho 3 slide tình huống lừa đảo trực tuyến (gói miễn phí 2 prompt).",
    howAsked:
      "Dựa trên gợi ý ý tưởng minh họa từ ChatGPT, yêu cầu DALL-E tạo hình ảnh nhân vật và màn hình giao dịch hư cấu cho các slide tình huống lừa đảo, tránh sử dụng ảnh thật của nạn nhân.",
    outputReceived:
      "Các hình minh họa tình huống trực quan giúp người xem nhận diện bối cảnh trước khi đọc hết phần chữ trên slide.",
    editingAndIntegration:
      "Kiểm tra theo 3 tiêu chí: tình huống dễ hiểu, nhân vật/màn hình đủ tính hư cấu (không gây hiểu nhầm là tư liệu thật) và khung hình đặt vừa cạnh phần chữ; gắn ghi chú \"Hình minh họa tạo bằng AI\".",
  },
  {
    id: "canva",
    name: "Canva AI",
    category: "AI hỗ trợ thiết kế",
    purpose: "Chuyển hóa văn bản đã biên tập thành bộ 8 slide thuyết trình có bố cục nhất quán.",
    howAsked:
      "Sử dụng trực tiếp phần văn bản 8 slide đã biên tập từ đầu ra của ChatGPT làm đầu vào để Canva AI tự động dàn trang và gợi ý bố cục trình chiếu.",
    outputReceived:
      "Bộ 8 slide hoàn chỉnh với bố cục lặp lại rõ ràng cho 3 slide tình huống (Vụ việc - Dấu hiệu - Cách tránh) và 2 slide tổng kết.",
    editingAndIntegration:
      "Giữ nguyên văn bản đã kiểm chứng, chèn ảnh minh họa từ DALL-E vào Slide 3, 4, 5 và kiểm tra ở chế độ trình chiếu để điều chỉnh cỡ chữ, khoảng trống và vị trí nguồn tham khảo.",
  },
];

export const ASSIGNMENT_05_COMPARISON: ToolComparisonRow[] = [
  {
    criterion: "Vai trò trong quy trình",
    chatgpt: "Phát triển dàn ý, cấu trúc hóa nội dung và rút gọn văn bản cho từng slide.",
    dalle: "Chuyển hóa tình huống lừa đảo thành hình ảnh minh họa hư cấu dễ nhận diện.",
    canva: "Sắp xếp bố cục, phân cấp thị giác và tạo bộ slide trình chiếu đồng nhất.",
  },
  {
    criterion: "Điểm mạnh nổi bật",
    chatgpt: "Tạo cấu trúc lặp lại (Vụ việc - Dấu hiệu - Cách tránh) giúp người nghe dễ theo dõi.",
    dalle: "Giúp khán giả nắm bắt bối cảnh tình huống ngay trước khi đọc hết phần chữ.",
    canva: "Tạo nhanh bố cục lặp lại trên 3 slide tình huống, dễ nhận diện vị trí thông tin.",
  },
  {
    criterion: "Hạn chế & Rủi ro",
    chatgpt: "Có thể gộp lẫn chi tiết bài báo với lời khuyên giáo dục nếu không rà soát kỹ.",
    dalle: "Giới hạn lượt miễn phí (2 prompt); ảnh có thể bị méo chi tiết gây mất tập trung.",
    canva: "Mẫu nhiều chi tiết trang trí có thể thu hẹp phần chữ hoặc làm nguồn bị quá nhỏ.",
  },
  {
    criterion: "Cách kiểm tra & chỉnh sửa",
    chatgpt: "So sánh từng số liệu với bài báo gốc và cẩm nang BHXH Việt Nam để sửa câu chữ.",
    dalle: "Lọc theo 3 tiêu chí (dễ hiểu, hư cấu rõ ràng, vừa khung chữ) và ghi chú ảnh AI.",
    canva: "Kiểm tra ở chế độ trình chiếu, chỉnh cỡ chữ và giữ nguyên văn bản đã xác minh.",
  },
];

export const ASSIGNMENT_05_REFLECTION = {
  workflowChange:
    "Việc có dàn ý ngay từ đầu nhờ ChatGPT giúp tôi dành phần lớn thời gian cho khâu chọn tình huống thực tế và kiểm tra tính khả thi của lời khuyên (chuyển từ nhắc chung \"hãy xác minh\" thành thao tác cụ thể như gọi lại số đã lưu hoặc tự mở kho ứng dụng chính thức). Quy trình sáng tạo được chuẩn hóa theo 4 bước: (1) Kiểm chứng vụ việc -> (2) Chốt lời khuyên cần nhớ -> (3) Tạo ảnh minh họa -> (4) Thử thiết kế và đọc lại slide như người xem lần đầu.",
  ethicsAndResponsibility:
    "Khi trình bày vụ việc thật, tôi chỉ giữ các chi tiết phục vụ mục tiêu học tập, sử dụng nhân vật hư cấu kèm ghi chú \"Hình minh họa tạo bằng AI\" để phân biệt với tư liệu báo chí, và che mọi thông tin cá nhân nếu xuất hiện trong ảnh chụp màn hình. Đồng thời, nội dung tránh quy kết nạn nhân mà tập trung phân tích thủ đoạn tạo áp lực và lòng tin. Trách nhiệm về lời khuyên cuối cùng thuộc về người thực hiện: đặc biệt với deepfake, hình ảnh và giọng nói giống thật vẫn có thể đánh lừa, nên luôn ưu tiên hướng dẫn xác minh qua kênh độc lập.",
};

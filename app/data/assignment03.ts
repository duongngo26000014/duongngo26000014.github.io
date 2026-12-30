export type PromptTier = "basic" | "improved" | "advanced";

export interface PromptVersion {
  tier: PromptTier;
  label: string;
  subtitle: string;
  techniques: string[];
  promptText: string;
  aiOutput: string;
  nuanceNote: string;
}

export interface ComparisonRow {
  criterion: string;
  basicNote: string;
  improvedNote: string;
  advancedNote: string;
}

export interface LearningTask {
  id: string;
  number: string;
  title: string;
  topicExample: string;
  learningGoal: string;
  aiChallenge: string;
  versions: [PromptVersion, PromptVersion, PromptVersion];
  comparisonRows: ComparisonRow[];
  effectivenessAnalysis: string;
}

export interface PromptPrinciple {
  number: string;
  title: string;
  description: string;
  exampleFromAssignment: string;
}

export interface PromptTip {
  number: string;
  title: string;
  description: string;
}

export const ASSIGNMENT_03_OVERVIEW = {
  goal: "Phát triển kỹ năng viết prompt hiệu quả để tận dụng tối đa khả năng của các mô hình ngôn ngữ lớn (LLM) trong học tập và nghiên cứu.",
  aiTool: "ChatGPT (9 lượt thử nghiệm trên 3 tác vụ)",
};

export const ASSIGNMENT_03_TASKS: LearningTask[] = [
  {
    id: "task-1",
    number: "01",
    title: "Tóm tắt một bài đọc / tài liệu học thuật",
    topicExample: "Linear Algebra Done Right (4th ed.) — Sheldon Axler",
    learningGoal:
      "Nắm bắt tổng quan cấu trúc 9 chương, các khái niệm và định lý cốt lõi của giáo trình Đại số tuyến tính theo hướng lý thuyết, đồng thời nhận diện điểm mới của ấn bản thứ tư (2024).",
    aiChallenge:
      "Sách của Axler tiếp cận trừu tượng (ưu tiên không gian vector và toán tử tuyến tính, trì hoãn định thức đến chương cuối). Nếu prompt quá ngắn hoặc ép dung lượng quá chặt, AI dễ liệt kê dàn trải, bỏ qua đối tượng người học mới hoặc nhầm lẫn giữa các ấn bản.",
    versions: [
      {
        tier: "basic",
        label: "Prompt đơn giản",
        subtitle: "Ngắn gọn, mở hoàn toàn",
        techniques: ["Zero-shot"],
        promptText:
          "Hãy tóm tắt cuốn sách Linear Algebra Done Right của tác giả Sheldon Axler, lần in thứ tư.",
        aiOutput:
          "ChatGPT trình bày tổng quan triết lý của sách (lấy không gian vector và ánh xạ tuyến tính làm trung tâm, trì hoãn định thức), bảng tóm tắt 9 chương (từ Vector Spaces đến Multilinear Algebra and Determinants), nêu 5 kết quả lớn như định lý số chiều ($\\dim V = \\dim \\ker T + \\dim \\operatorname{range} T$), định lý phổ ($A = QDQ^{\\mathsf{T}}$), phân tích SVD ($A = U\\Sigma V^{*}$), dạng Jordan, và liệt kê điểm mới của ấn bản thứ tư.",
        nuanceNote:
          "Ưu điểm là ngắn gọn, bao quát được cấu trúc 9 chương và các định lý lớn; nhưng mô hình tự quyết định độ dài và mức độ kỹ thuật nên thiên về liệt kê thuật ngữ, chưa tối ưu cho người mới học lần đầu.",
      },
      {
        tier: "improved",
        label: "Prompt cải tiến",
        subtitle: "Có cấu trúc & giới hạn độ dài",
        techniques: ["Structured Output", "Length Constraint"],
        promptText:
          "Hãy tóm tắt nội dung cuốn sách Linear Algebra Done Right (lần in thứ tư) của Sheldon Axler. Trình bày tóm tắt theo từng chương: mục tiêu chính, các khái niệm và định lý cốt lõi. Giới hạn độ dài khoảng 500-700 từ, dùng gạch đầu dòng cho dễ đọc.",
        aiOutput:
          "ChatGPT chia đều 9 chương theo đúng 4 gạch đầu dòng cố định: Mục tiêu, Khái niệm, Định lý cốt lõi và Hệ quả quan trọng (ví dụ Chương 2 nêu $\\dim(U_1 + U_2) = \\dim U_1 + \\dim U_2 - \\dim(U_1 \\cap U_2)$, Chương 3 nêu định lý số chiều, Chương 9 nêu $\\det(AB) = \\det(A)\\det(B)$), kèm phần Tổng kết 3 giai đoạn phát triển của cuốn sách.",
        nuanceNote:
          "Cấu trúc đồng nhất và rất dễ kiểm tra mức độ đáp ứng yêu cầu. Tuy nhiên, việc ép toàn bộ cuốn sách 9 chương vào 500–700 từ tạo ra sự đánh đổi: phần nhận xét sâu về điểm hay/khó bị lược bớt để nhường chỗ cho danh sách định lý.",
      },
      {
        tier: "advanced",
        label: "Prompt nâng cao",
        subtitle: "Vai trò + Ngữ cảnh + Kiểm tra",
        techniques: [
          "Role Prompting",
          "Audience Framing",
          "Constraints",
          "Self-Verification",
        ],
        promptText:
          "Vai trò: Coi bạn là một giảng viên đại học dạy đại số tuyến tính, có kinh nghiệm giảng dạy từ giáo trình của Sheldon Axler.\nNhiệm vụ: Tóm tắt cuốn Linear Algebra Done Right của Sheldon Axler, lần in thứ tư.\nNgữ cảnh: Người hỏi là sinh viên đại học năm thứ nhất, học đại số tuyến tính lần đầu.\nYêu cầu: Trình bày tổng quan nội dung cuốn sách, tóm tắt từng chương sách, trong đó nêu rõ các khái niệm và kết quả trọng tâm. Hãy cho biết những điểm hay, điểm khó khi học từ cuốn sách này đối với người mới.\nRàng buộc: Trả lời dưới 1000 từ, dùng định dạng Markdown, có gạch đầu dòng, không bịa thêm nếu không rõ, giữ giọng văn nghiêm túc và dùng từ dễ hiểu.\nKiểm tra: Không được nhầm lẫn bản in thứ tư với các bản in trước đó.",
        aiOutput:
          "ChatGPT bổ sung mục \"Điều cần hiểu\" ở mỗi chương (ví dụ Chương 1 nhấn mạnh đa thức và hàm số cũng là vector; Chương 3 làm rõ ma trận chỉ là biểu diễn khi đã chọn cơ sở), thêm 2 mục chuyên sâu: \"Những điểm hay\", \"Những khó khăn đối với sinh viên năm nhất\" (chuyển từ $\\mathbb{R}^2, \\mathbb{R}^3$ sang không gian trừu tượng) và lộ trình 5 lời khuyên học tập cụ thể.",
        nuanceNote:
          "Mang tính sư phạm rõ rệt nhất: vừa giữ chính xác nội dung ấn bản thứ tư (có Chương 9 mới), vừa chỉ ra điểm dễ vấp cho sinh viên năm nhất. Dù vậy, vai trò giảng viên không tự đảm bảo độ chính xác mà cần kết hợp với ràng buộc chống suy diễn.",
      },
    ],
    comparisonRows: [
      {
        criterion: "Định hướng đối tượng người học",
        basicNote: "Không xác định; viết theo góc nhìn tổng quan chung.",
        improvedNote: "Có cấu trúc gạch đầu dòng nhưng vẫn thiên về liệt kê kiến thức.",
        advancedNote: "Rõ ràng cho sinh viên năm nhất lần đầu tiếp cận, kèm mục \"Điều cần hiểu\".",
      },
      {
        criterion: "Khả năng kiểm soát độ dài & cấu trúc",
        basicNote: "Thấp; mô hình tự quyết định độ dài và các đề mục.",
        improvedNote: "Cao; bám sát 4 ý/chương trong khung 500–700 từ.",
        advancedNote: "Tốt (< 1000 từ); cân bằng giữa tóm tắt chương và đánh giá ưu/nhược điểm.",
      },
      {
        criterion: "Kiểm soát sai lệch ấn bản (Edition)",
        basicNote: "Có nhắc ấn bản 4 nhưng không có bước tự kiểm tra.",
        improvedNote: "Đúng 9 chương nhưng chưa nhấn mạnh điểm khác biệt sư phạm.",
        advancedNote: "Chốt rõ Chương 9 là nội dung mới của ấn bản 4 nhờ bước Kiểm tra.",
      },
    ],
    effectivenessAnalysis:
      "Ba phiên bản thể hiện ba mức độ kiểm soát khác nhau: Prompt đơn giản tối ưu sự nhanh gọn; Prompt cải tiến tối ưu cấu trúc và tính đồng đều khi đọc lướt; còn Prompt nâng cao phát huy giá trị sư phạm cao nhất nhờ kết hợp Vai trò + Ngữ cảnh người học + Ràng buộc chống suy diễn + Bước tự kiểm tra ấn bản.",
  },
  {
    id: "task-2",
    number: "02",
    title: "Giải thích một khái niệm phức tạp",
    topicExample: "Khái niệm Entropy trong Nhiệt động lực học",
    learningGoal:
      "Hiểu bản chất trực giác của entropy, phân biệt rõ vai trò của Định luật I (bảo toàn năng lượng) và Định luật II (chiều diễn biến tự nhiên), nắm công thức cơ bản và tránh các hiểu lầm phổ biến.",
    aiChallenge:
      "Nếu không giới hạn kiến thức nền, AI dễ đưa công thức giải tích hoặc vật lý thống kê vượt quá khả năng tiếp nhận của người học, hoặc lặp lại cách ví von \"entropy là độ hỗn loạn\" dễ gây hiểu sai.",
    versions: [
      {
        tier: "basic",
        label: "Prompt đơn giản",
        subtitle: "Tự nhiên, nêu khó khăn",
        techniques: ["Zero-shot"],
        promptText:
          "Khái niệm entropy trong nhiệt động lực học khó quá. Hãy giải thích nó cho tôi với.",
        aiOutput:
          "ChatGPT mở đầu bằng ví dụ cốc nước nóng nguội dần trong phòng mát, giới thiệu công thức $dS = \\frac{\\delta Q_{\\text{rev}}}{T}$, tính thử $\\Delta S = \\frac{100}{300} \\approx 0.333\\,\\text{J/K}$, nhắc nhanh công thức Boltzmann $S = k_B \\ln \\Omega$ và Định luật II $\\Delta S_{\\text{hệ cô lập}} \\ge 0$.",
        nuanceNote:
          "Tự nhiên và dễ tiếp cận nhờ ví dụ trực quan, nhưng người học vẫn dễ băn khoăn vì sao cần đến entropy khi đã có nhiệt lượng và nhiệt độ, đồng thời xuất hiện công thức vật lý thống kê chưa cần thiết.",
      },
      {
        tier: "improved",
        label: "Prompt cải tiến",
        subtitle: "Quy định 5 thành phần cụ thể",
        techniques: ["Structured Output", "Worked Examples"],
        promptText:
          "Hãy giải thích khái niệm entropy trong nhiệt động lực học cho người mới học. Trình bày (1) định nghĩa trực giác bằng lời, (2) ý nghĩa vật lý, (3) các công thức và định luật cơ bản kèm giải thích từng đại lượng, (4) hai ví dụ đời thường, và (5) hai ví dụ tính toán đơn giản. Trả lời trong khoảng 400 đến 600 từ, dùng gạch đầu dòng và công thức rõ ràng.",
        aiOutput:
          "Câu trả lời theo sát 5 mục: trực giác (thả viên đá vào nước ấm), ý nghĩa vật lý, các công thức $dS = \\frac{\\delta Q_{\\text{rev}}}{T}$, $S = k_B \\ln \\Omega$, $\\Delta S_{\\text{hệ cô lập}} \\ge 0$, 2 ví dụ đời thường (cà phê nguội, mực khuếch tán) và 2 bài tính toán ($\Delta S = 2\\,\\text{J/K}$ và truyền nhiệt giữa nguồn $400\\,\\text{K}$ sang $300\\,\\text{K}$ cho $\\Delta S_{\\text{total}} \\approx 0.083\\,\\text{J/K} > 0$).",
        nuanceNote:
          "Bài toán truyền nhiệt giữa hai nguồn giúp thấy rõ entropy của vật nóng giảm nhưng tổng entropy vẫn tăng. Tuy vậy, do chưa khai báo kiến thức nền của người học, phần công thức vẫn hơi nặng (vẫn giữ $dS$ vi phân và Boltzmann).",
      },
      {
        tier: "advanced",
        label: "Prompt nâng cao",
        subtitle: "Ngữ cảnh nền + Chống hiểu lầm",
        techniques: [
          "Role Prompting",
          "Audience Framing",
          "Chain-of-Thought Pedagogy",
          "Negative Constraints",
        ],
        promptText:
          "Vai trò: Bạn là giảng viên vật lý đại cương, giỏi diễn đạt trực giác trước khi đi vào công thức, có kinh nghiệm dạy sinh viên năm nhất không chuyên vật lý.\nNhiệm vụ: Giải thích khái niệm entropy trong nhiệt động lực học cho người đang thấy khó hiểu.\nNgữ cảnh: Người học đã biết về khái niệm nhiệt độ, nhiệt năng, định luật 1 của nhiệt động lực học, chưa biết gì về calculus và vật lý thống kê, muốn hiểu bản chất, chưa cần giải quyết các bài toán phức tạp.\nYêu cầu nội dung: Theo thứ tự, (1) hãy giải thích entropy bằng trực giác và những khái niệm quen thuộc, (2) nêu định nghĩa vật lý, đưa ra các định luật, công thức kèm theo giải thích, (3) nêu ý nghĩa vật lý, (4) những hiểu lầm hay gặp, rồi cung cấp (5) ví dụ trong đời sống và (6) ví dụ bài tập tính toán kèm lời giải.\nRàng buộc: Trả lời dưới 1000 từ, dùng định dạng Markdown, rõ tiêu đề từng ý trả lời theo sáu yêu cầu trên, chú thích rõ phần nào là đơn giản hóa.\nKiểm tra: Đừng nhầm lẫn entropy nhiệt động lực học với entropy thông tin.",
        aiOutput:
          "ChatGPT dẫn dắt từ hiện tượng cốc nước nóng -> đặt câu hỏi \"Vì sao nước không tự nóng lên?\" để phân biệt Định luật I ($\\Delta U = Q - W$, bảo toàn năng lượng) và Định luật II (chiều tự nhiên), dùng công thức đẳng nhiệt $\\Delta S = \\frac{Q_{\\text{rev}}}{T}$ (tránh calculus và Boltzmann), lập bảng 5 hiểu lầm thường gặp (ví dụ \"entropy không chỉ là sự hỗn loạn\", \"entropy vật riêng lẻ có thể giảm\"), kèm bài tập tính $\\Delta S_{\\text{tổng}} \\approx 0.167\\,\\text{J/K} > 0$.",
        nuanceNote:
          "Khác biệt rõ nhất về chất lượng sư phạm: tránh hoàn toàn giải tích/vật lý thống kê đúng theo ngữ cảnh người học, chú thích rõ chỗ đơn giản hóa và xử lý triệt để các ngộ nhận kinh điển.",
      },
    ],
    comparisonRows: [
      {
        criterion: "Phù hợp với nền tảng (chưa học giải tích)",
        basicNote: "Dùng cả vi phân $dS$ và Boltzmann $k_B \\ln \\Omega$.",
        improvedNote: "Vẫn xuất hiện $dS$ và Boltzmann vì chưa nêu nền tảng người học.",
        advancedNote: "Loại bỏ hoàn toàn calculus & thống kê, chỉ dùng $\\Delta S = Q_{\\text{rev}}/T$.",
      },
      {
        criterion: "Làm rõ lý do tồn tại của Entropy",
        basicNote: "Giới thiệu trực tiếp qua cốc nước nóng, chưa đối chiếu Định luật I.",
        improvedNote: "Minh họa bằng bài toán truyền nhiệt nhưng chưa nhấn mạnh Định luật I vs II.",
        advancedNote: "Đối chiếu trực tiếp Định luật I (bảo toàn) và Định luật II (chiều quá trình).",
      },
      {
        criterion: "Phòng tránh ngộ nhận phổ biến",
        basicNote: "Có nhắc ngắn \"hỗn loạn\" chưa hoàn toàn chính xác.",
        improvedNote: "Chỉ có 1 dòng lưu ý ngắn.",
        advancedNote: "Có hẳn bảng 5 hiểu lầm thường gặp và phân biệt với entropy thông tin.",
      },
    ],
    effectivenessAnalysis:
      "Với các khái niệm trừu tượng, việc khai báo chính xác \"người học đã biết gì và CHƯA biết gì\" ở Prompt nâng cao là yếu tố quyết định: nó giúp AI chủ động loại bỏ các công thức vượt cấp và xây dựng cầu nối trực giác từ Định luật I sang Định luật II.",
  },
  {
    id: "task-3",
    number: "03",
    title: "Tạo bộ câu hỏi ôn tập cho một chủ đề",
    topicExample: "Bộ đề ôn tập cuối kỳ môn Đại số tuyến tính (không chuyên Toán)",
    learningGoal:
      "Xây dựng bộ câu hỏi bám sát đề cương thực tế, thiên về kỹ năng tính toán với số liệu đẹp (làm được không cần máy tính), phân tầng độ khó và tách lời giải để tự luyện.",
    aiChallenge:
      "Nếu không cung cấp phạm vi chương trình và hình thức thi, AI sẽ tự bịa đề cương, trộn quá nhiều bài chứng minh trừu tượng và không kiểm tra tính gọn đẹp của số liệu tính toán.",
    versions: [
      {
        tier: "basic",
        label: "Prompt đơn giản",
        subtitle: "Yêu cầu chung không ràng buộc",
        techniques: ["Zero-shot"],
        promptText:
          "Tạo bộ câu hỏi ôn tập cho bài thi cuối học kì môn đại số tuyến tính.",
        aiOutput:
          "ChatGPT tự chia 4 phần (Lý thuyết, Tính toán 5 bài, 5 câu Chứng minh, 3 câu Vận dụng nâng cao) với các câu hỏi phổ thông (khử Gauss, ma trận $A = \\begin{pmatrix} 2 & 1 \\\\ 1 & 2 \\end{pmatrix}$, Gram–Schmidt, chứng minh hạt nhân $\\ker T$ là không gian con) và không có đáp án kèm theo.",
        nuanceNote:
          "Nhanh để lấy ý tưởng sơ bộ, nhưng thiếu đáp án để tự kiểm tra, không biết học phần có thi chứng minh nhiều hay không, và thiếu các chủ đề cụ thể như dạng toàn phương.",
      },
      {
        tier: "improved",
        label: "Prompt cải tiến",
        subtitle: "Chốt số lượng & phân bổ chủ đề",
        techniques: ["Fixed Count", "Topic Breakdown", "Answer Keys"],
        promptText:
          "Hãy tạo một bộ câu hỏi ôn tập gồm 30 câu cho bài thi tự luận cuối kì môn đại số tuyến tính cho sinh viên năm nhất. Phân loại câu hỏi theo chủ đề (không gian vector, ánh xạ tuyến tính, ma trận, định thức, giá trị riêng và vector riêng, chéo hóa). Mỗi câu có đáp án hoặc gợi ý ngắn.",
        aiOutput:
          "ChatGPT xuất đúng 30 câu chia đều 6 chủ đề (mỗi chủ đề 5 câu), mỗi câu kèm đáp án hoặc gợi ý ngắn ngay bên dưới (ví dụ tính $A^n = \\begin{pmatrix} 2^n & 3^n - 2^n \\\\ 0 & 3^n \\end{pmatrix}$), kèm bảng gợi ý phân bổ thời gian ôn tập.",
        nuanceNote:
          "Kiểm soát cấu trúc rất tốt (đủ 30 câu, đủ 6 mục). Tuy nhiên, vẫn lẫn nhiều câu chứng minh lý thuyết (định lý rank-nullity, chứng minh độc lập tuyến tính), đáp án nằm ngay dưới đề dễ làm mất tính tự luyện và chưa bao phủ không gian tích vô hướng / dạng toàn phương.",
      },
      {
        tier: "advanced",
        label: "Prompt nâng cao",
        subtitle: "Thực tế + Số liệu đẹp + Đáp án",
        techniques: [
          "Role Prompting",
          "Syllabus Grounding",
          "Difficulty Tagging",
          "Self-Verification",
        ],
        promptText:
          "Vai trò: Bạn là giảng viên đại số tuyến tính cho sinh viên năm thứ nhất nhưng không thuộc chuyên ngành Toán học.\nNhiệm vụ: Tạo một bộ câu hỏi ôn tập cho bài thi cuối kì môn đại số tuyến tính, cùng với đáp án và gợi ý.\nNgữ cảnh: Sinh viên đã học các chủ đề: hệ phương trình tuyến tính và phương pháp khử Gauss-Jordan, ma trận và các phép toán với ma trận, không gian vector hữu hạn chiều, ánh xạ tuyến tính, giá trị riêng và vector riêng, không gian tích vô hướng, dạng song tuyến tính và dạng toàn phương. Tuy nhiên, sinh viên không được dạy sâu về lý thuyết mà tập trung vào các bài tập tính toán, chỉ dùng các suy luận không phức tạp.\nYêu cầu nội dung: Với mỗi chủ đề, hãy cung cấp 3 đến 5 bài tập cùng gợi ý và lời giải chi tiết, bao gồm cả bài tập tính toán là chính và một bài tập suy luận lý thuyết. Hãy phân loại theo chương và đánh dấu độ khó cho từng câu hỏi. Đáp án và gợi ý nên ngắn gọn, không cần trình bày đầy đủ. Đừng quên nêu các lưu ý cho từng chương.\nRàng buộc: Không quá 30 câu hỏi. Sử dụng định dạng Markdown và Latex, không được trùng lặp ý, đảm bảo câu hỏi chính xác, không mù mờ, nêu rõ giả thiết từng bài toán. Lời giải được trình bày ở phần sau cùng. Số liệu trong bài tập tính toán cần cho ra kết quả đẹp, theo nghĩa thuận tiện với người không dùng máy tính bỏ túi.\nKiểm tra: Hãy rà soát lại từng đáp án, không đưa ra bài toán hay câu hỏi mơ hồ.",
        aiOutput:
          "ChatGPT tạo bộ đề 28 câu (4 câu/chương cho 7 chương), gắn nhãn độ khó (Dễ / Trung bình), thêm \"Lưu ý chương\" chỉ ra lỗi hay sai (ví dụ: mẫu số của $\\operatorname{proj}_u(v) = \\frac{\\langle v, u \\rangle}{\\langle u, u \\rangle} u$ là bình phương chuẩn), chọn số liệu tính tay đẹp (ví dụ $\\|u\\| = \\sqrt{1+4+4} = 3$, $\\frac{7}{2}$), tách toàn bộ \"Phần B. Lời giải và đáp án\" xuống cuối kèm checklist \"Tiến độ ôn tập 0/7 chương\".",
        nuanceNote:
          "Thay đổi hẳn bản chất bộ đề để dùng luyện thi thực tế: đúng chương trình, số liệu đẹp, lời giải tách riêng. Điểm cần tự rút kinh nghiệm trong prompt này là yêu cầu \"lời giải chi tiết\" và \"đáp án, gợi ý ngắn gọn\" hơi mâu thuẫn nhau nên cần làm rõ hơn.",
      },
    ],
    comparisonRows: [
      {
        criterion: "Độ bám sát đề cương & đối tượng",
        basicNote: "Tự chọn nội dung, nhiều bài chứng minh khó.",
        improvedNote: "Thiếu không gian tích vô hướng & dạng toàn phương.",
        advancedNote: "Phủ đủ 7 chương theo đúng ngữ cảnh sinh viên không chuyên Toán.",
      },
      {
        criterion: "Tính thực tế khi làm bài (không máy tính)",
        basicNote: "Không kiểm soát độ đẹp của số liệu.",
        improvedNote: "Số liệu khá ổn nhưng chưa yêu cầu rõ.",
        advancedNote: "Số liệu được thiết kế ra kết quả nguyên / phân số gọn đẹp.",
      },
      {
        criterion: "Thiết kế hỗ trợ tự học",
        basicNote: "Không có đáp án.",
        improvedNote: "Đáp án đặt ngay dưới câu hỏi, dễ bị lộ khi tự làm.",
        advancedNote: "Gắn nhãn Dễ/Trung bình, có Lưu ý chương và tách lời giải xuống cuối.",
      },
    ],
    effectivenessAnalysis:
      "Prompt nâng cao chứng minh rằng: cung cấp đề cương thực tế, chỉ rõ đối tượng (không chuyên Toán, thiên về tính toán) và tách phần lời giải xuống cuối biến đầu ra từ một danh sách câu hỏi tham khảo thành một bộ đề luyện thi hoàn chỉnh. Đồng thời, thử nghiệm cũng cho thấy cần tránh các yêu cầu tự mâu thuẫn như vừa đòi \"chi tiết\" vừa đòi \"ngắn gọn\".",
  },
];

export const ASSIGNMENT_03_PRINCIPLES: PromptPrinciple[] = [
  {
    number: "01",
    title: "Xác định rõ nhiệm vụ và mục đích",
    description:
      "Thay vì chỉ yêu cầu \"tóm tắt một cuốn sách\" hay \"giải thích entropy\", cần làm rõ mục đích sử dụng (nắm cấu trúc, hiểu trực giác hay luyện tập tính toán) để AI chọn cách triển khai phù hợp.",
    exampleFromAssignment:
      "Tác vụ 1 phân biệt rõ tóm tắt để nắm cấu trúc (Cải tiến) với tóm tắt để hỗ trợ người mới tự học (Nâng cao).",
  },
  {
    number: "02",
    title: "Cung cấp ngữ cảnh và xác định đối tượng tiếp nhận",
    description:
      "Đặc biệt quan trọng trong học tập: cho biết người học đã biết gì và chưa biết gì giúp AI hiệu chỉnh độ sâu thuật ngữ và công cụ toán học phù hợp.",
    exampleFromAssignment:
      "Tác vụ 2 nêu rõ người học đã biết Định luật I nhưng chưa học giải tích -> AI bỏ qua vi phân dS và công thức Boltzmann.",
  },
  {
    number: "03",
    title: "Cụ thể hóa yêu cầu nội dung theo từng thành phần",
    description:
      "Liệt kê rõ các thành phần cần xuất hiện thay vì nói chung chung, nhưng chỉ giữ những phần thực sự phục vụ mục tiêu để tránh loãng nội dung.",
    exampleFromAssignment:
      "Tác vụ 2 yêu cầu đủ 6 phần theo thứ tự từ trực giác, định nghĩa, hiểu lầm đến bài tập tính toán.",
  },
  {
    number: "04",
    title: "Đặt ra các ràng buộc hợp lý và nhất quán",
    description:
      "Giới hạn số câu, độ dài, định dạng và vị trí đáp án giúp kiểm soát đầu ra. Cần tránh các ràng buộc xung đột nhau về độ dài hoặc mức độ chi tiết.",
    exampleFromAssignment:
      "Tác vụ 3 rút kinh nghiệm: không nên yêu cầu đồng thời \"lời giải chi tiết\" và \"gợi ý ngắn gọn\" mà chưa phân tách rõ.",
  },
  {
    number: "05",
    title: "Quy định tiêu chí chất lượng và tự kiểm tra",
    description:
      "Thêm mục \"Kiểm tra\" để nhắc AI tự rà soát các lỗi đặc thù của nhiệm vụ trước khi kết thúc câu trả lời.",
    exampleFromAssignment:
      "Không nhầm ấn bản thứ 4 của Axler (Tác vụ 1); không nhầm entropy nhiệt động lực học với entropy thông tin (Tác vụ 2).",
  },
];

export const ASSIGNMENT_03_TIPS: PromptTip[] = [
  {
    number: "01",
    title: "Chỉ dùng vai trò (Role) khi thực sự cần thiết",
    description:
      "Chỉ định AI là giảng viên giúp định hướng giọng văn sư phạm, nhưng vai trò không thể thay thế cho các yêu cầu nội dung cụ thể.",
  },
  {
    number: "02",
    title: "Nêu rõ cả những điều KHÔNG mong muốn",
    description:
      "Ví dụ: \"không sử dụng giải tích\", \"không đưa ra bài chứng minh phức tạp\" hoặc \"không tiết lộ đáp án ngay sau câu hỏi\".",
  },
  {
    number: "03",
    title: "Ưu tiên yêu cầu có thể kiểm tra được",
    description:
      "\"28 câu, mỗi chương 4 câu\" rõ ràng hơn \"một bộ câu hỏi đầy đủ\"; \"giải thích từng ký hiệu\" cụ thể hơn \"giải thích dễ hiểu\".",
  },
  {
    number: "04",
    title: "Sắp xếp yêu cầu theo đúng trình tự sử dụng",
    description:
      "Với đề ôn tập: đặt đề bài trước, gợi ý sau, lời giải cuối cùng. Với giảng giải khái niệm: đi từ trực giác đến định nghĩa, công thức và ví dụ.",
  },
  {
    number: "05",
    title: "Tránh quy định quá mức (Over-constraining)",
    description:
      "Không phải nhiệm vụ nào cũng cần ép giới hạn từ hay chia quá nhiều mục nhỏ; các ràng buộc thừa có thể làm giảm độ sâu câu trả lời.",
  },
  {
    number: "06",
    title: "Tinh chỉnh prompt qua nhiều vòng thử",
    description:
      "Sau mỗi lần thử, xác định chính xác phần nào còn thiếu, quá khó hoặc sai sót rồi bổ sung đúng ràng buộc tương ứng thay vì chỉ viết dài hơn.",
  },
];

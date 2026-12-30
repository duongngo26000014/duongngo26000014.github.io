export type SourceCategory =
  | "Cơ sở dữ liệu học thuật"
  | "Tạp chí chuyên ngành"
  | "Sách chuyên khảo"
  | "Nguồn mở"
  | "Kho lưu trữ tiền ấn phẩm & CSDL bổ sung";

export interface SearchQueryItem {
  database: string;
  query: string;
}

export interface SourceEvaluationSummary {
  category: SourceCategory;
  count: number;
  reliabilityTier: string;
  pros: string;
  cons: string;
}

export interface AcademicReference {
  id: string;
  number: string;
  sourceCategory: SourceCategory;
  type: "Bài báo khoa học" | "Sách chuyên khảo" | "Tiền ấn phẩm";
  citation: string;
  year: number;
  authorsSummary: string;
  publisherOrJournal: string;
  methodology: string;
  citationImpact: string;
  recencyNote: string;
}

export const ASSIGNMENT_02_TOPIC = {
  title:
    "Các xu hướng nghiên cứu trong lĩnh vực Giải Tích Hình Học (Geometric Analysis) trong 5 năm trở lại đây trên thế giới (2021-2026)",
  scopeRationale:
    "Chủ đề gắn trực tiếp với ngành Toán học, nằm ở giao điểm của bộ môn Giải tích và bộ môn Phương trình vi phân và hệ động lực tại Khoa Toán - Cơ - Tin học (Đại học Khoa học Tự Nhiên Hà Nội). Phạm vi tìm kiếm được giới hạn trong giai đoạn 2021-2026, tập trung vào bốn hướng mũi nhọn: dòng Ricci và điểm kỳ dị, mặt cực tiểu (minimal hypersurfaces), độ cong vô hướng (scalar curvature), và giải tích phổ - phương trình Monge-Ampère.",
};

export interface TrendDiscoveryStep {
  tool: string;
  method: string;
  extractedTrends: string;
}

export const ASSIGNMENT_02_TREND_DISCOVERY: TrendDiscoveryStep[] = [
  {
    tool: "zbMATH Open & MathSciNet (MSC 2020: 53Cxx, 53E20, 58Jxx)",
    method:
      "Khảo sát phân loại chuyên ngành MSC 2020 và các bài tổng quan (survey / ICM talks) giai đoạn 2021-2026 để nhận diện những bài toán mở vừa được giải quyết.",
    extractedTrends:
      "Xác định 3 mũi nhọn đột phá: luồng Ricci & kỳ dị, mặt cực tiểu (giả thuyết Yau / Bernstein), và độ cong vô hướng dương.",
  },
  {
    tool: "Semantic Scholar & OpenAlex (Đồ thị trích dẫn)",
    method:
      "Phân tích mạng lưới đồng trích dẫn (co-citation) và tốc độ tăng trích dẫn từ các bài đăng Annals / Acta để trích xuất cụm từ khóa chuyên ngành chính xác.",
    extractedTrends:
      "Bổ sung các cụm từ khóa liên ngành: Mean Curvature Flow, Monge-Ampère, và Spectral Geometry vào bộ truy vấn chung.",
  },
];

export interface TrendDiscoveryStep {
  tool: string;
  method: string;
  extractedTrends: string;
}

const GEOMETRIC_ANALYSIS_KEYWORDS =
  '("Geometric Analysis" OR "Ricci flow" OR "minimal hypersurfaces" OR "scalar curvature" OR "mean curvature flow" OR "Monge-Ampère" OR "Spectral Geometry")';

export const ASSIGNMENT_02_SEARCH_QUERIES: SearchQueryItem[] = [
  {
    database: "Google Scholar",
    query: `${GEOMETRIC_ANALYSIS_KEYWORDS} after:2021-01-01 before:2026-12-31`,
  },
  {
    database: "Tạp chí chuyên ngành (Annals / Acta / JEMS)",
    query: `(site:annals.math.princeton.edu OR site:ems.press) ${GEOMETRIC_ANALYSIS_KEYWORDS} after:2022-01-01 before:2026-12-31`,
  },
  {
    database: "Sách chuyên khảo (AMS / Cambridge University Press)",
    query: `("Graduate Studies in Mathematics" OR "Cambridge University Press") ${GEOMETRIC_ANALYSIS_KEYWORDS} after:2023-01-01 before:2026-12-31`,
  },
  {
    database: "Nguồn mở (Springer Open / Inventiones OA)",
    query: `${GEOMETRIC_ANALYSIS_KEYWORDS} "Open Access" after:2023-01-01 before:2026-12-31`,
  },
  {
    database: "Nguồn bổ sung ngoài yêu cầu (arXiv / zbMATH)",
    query: `site:arxiv.org "math.DG" ${GEOMETRIC_ANALYSIS_KEYWORDS} after:2023-01-01 before:2026-12-31`,
  },
];

export const ASSIGNMENT_02_SOURCE_EVALUATIONS: SourceEvaluationSummary[] = [
  {
    category: "Cơ sở dữ liệu học thuật",
    count: 2,
    reliabilityTier: "Khá - Rất tin cậy",
    pros: "Độ phủ rộng, dễ lọc theo năm (2021-2026) và thống kê nhanh số lượng trích dẫn.",
    cons: "Có thể lẫn bản nháp hoặc phiên bản chưa bình duyệt; luôn cần đối chiếu lại qua DOI hoặc trang tạp chí.",
  },
  {
    category: "Tạp chí chuyên ngành",
    count: 3,
    reliabilityTier: "Tin cậy tuyệt đối",
    pros: "Quy trình phản biện (peer-review) hàng đầu thế giới (Annals, Acta, JEMS); nguồn trích dẫn chuẩn xác tuyệt đối.",
    cons: "Thời gian từ khi có kết quả đến khi in chính thức thường chậm hơn tiền ấn phẩm 1-2 năm; một số bài bị giới hạn truy cập.",
  },
  {
    category: "Sách chuyên khảo",
    count: 3,
    reliabilityTier: "Rất tin cậy",
    pros: "Hệ thống hóa đầy đủ chứng minh, ngữ cảnh lịch sử và liên hệ giữa các nhánh (PDE, hình học phổ, hình học ngược).",
    cons: "Ít cập nhật các kết quả rời rạc mới công bố trong vài tháng gần nhất.",
  },
  {
    category: "Nguồn mở",
    count: 2,
    reliabilityTier: "Tin cậy khi là OA bình duyệt",
    pros: "Truy cập toàn văn miễn phí, dễ tải PDF để kiểm tra chi tiết từng bổ đề và ước lượng giải tích.",
    cons: "Trên internet có nhiều nguồn mở không qua bình duyệt; cần kiểm tra rõ giấy phép Open Access và tạp chí chủ quản.",
  },
  {
    category: "Kho lưu trữ tiền ấn phẩm & CSDL bổ sung",
    count: 2,
    reliabilityTier: "Rất cập nhật, cần theo dõi bình duyệt",
    pros: "Cập nhật xu hướng nghiên cứu theo thời gian thực (arXiv math.DG) và tra cứu tóm tắt bình duyệt qua zbMATH.",
    cons: "Bản tiền ấn phẩm trên arXiv chưa hoàn tất phản biện chính thức nên có thể còn chỉnh sửa kỹ thuật.",
  },
];

export const ASSIGNMENT_02_REFERENCES: AcademicReference[] = [
  {
    id: "ref-01",
    number: "01",
    sourceCategory: "Cơ sở dữ liệu học thuật",
    type: "Bài báo khoa học",
    citation:
      "Bamler, R. H., & Kleiner, B. (2022). Uniqueness and stability of Ricci flow through singularities. Acta Mathematica, 228(1), 1-215.",
    year: 2022,
    authorsSummary: "R. H. Bamler (UC Berkeley) & B. Kleiner (NYU Courant) — chuyên gia hàng đầu về Ricci flow.",
    publisherOrJournal: "Acta Mathematica (Institut Mittag-Leffler, Q1 top-tier).",
    methodology: "Chứng minh giải tích hình học chặt chẽ, mở rộng lý thuyết luồng Ricci qua điểm kỳ dị.",
    citationImpact: "Công trình nền tảng được trích dẫn rộng rãi trong các nghiên cứu dòng Ricci 2022-2026.",
    recencyNote: "Xuất bản năm 2022 (nằm trong khung 5 năm gần đây).",
  },
  {
    id: "ref-02",
    number: "02",
    sourceCategory: "Cơ sở dữ liệu học thuật",
    type: "Bài báo khoa học",
    citation:
      "Chodosh, O., & Li, C. (2024a). Generalized soap bubbles and the topology of manifolds with positive scalar curvature. Annals of Mathematics, 199(2), 707-740.",
    year: 2024,
    authorsSummary: "O. Chodosh (Stanford) & C. Li (NYU) — nhóm tác giả nổi bật về độ cong vô hướng.",
    publisherOrJournal: "Annals of Mathematics (Princeton University & IAS).",
    methodology: "Kỹ thuật $\\mu$-bubbles kết hợp lý thuyết độ đo hình học.",
    citationImpact: "Giải quyết bài toán mở lâu năm về cấu trúc tôpô đa tạp có độ cong vô hướng dương.",
    recencyNote: "Xuất bản năm 2024 (rất cập nhật).",
  },
  {
    id: "ref-03",
    number: "03",
    sourceCategory: "Tạp chí chuyên ngành",
    type: "Bài báo khoa học",
    citation:
      "Chodosh, O., & Li, C. (2024b). Stable minimal hypersurfaces in $\\mathbb{R}^{4}$. Acta Mathematica, 233(1), 1-31.",
    year: 2024,
    authorsSummary: "O. Chodosh & C. Li — uy tín cao trong lý thuyết mặt cực tiểu.",
    publisherOrJournal: "Acta Mathematica (đã qua bình duyệt độc lập).",
    methodology: "Phân tích ổn định biến phân và ước lượng độ cong trên siêu mặt cực tiểu.",
    citationImpact: "Giải quyết giả thuyết Bernstein ổn định trong không gian 4 chiều $\\mathbb{R}^{4}$.",
    recencyNote: "Xuất bản năm 2024 (rất cập nhật).",
  },
  {
    id: "ref-04",
    number: "04",
    sourceCategory: "Tạp chí chuyên ngành",
    type: "Bài báo khoa học",
    citation:
      "Choi, B., & Haslhofer, R. (2025). Ricci limit flows and weak solutions. Journal of the European Mathematical Society, 27(12), 5155-5171.",
    year: 2025,
    authorsSummary: "B. Choi (POSTECH) & R. Haslhofer (Toronto) — chuyên sâu về dòng hình học yếu.",
    publisherOrJournal: "Journal of the European Mathematical Society (EMS Press).",
    methodology: "Xây dựng nghiệm yếu và giới hạn Gromov-Hausdorff cho dòng Ricci.",
    citationImpact: "Mở rộng khung lý thuyết hội tụ của không gian giới hạn Ricci.",
    recencyNote: "Xuất bản năm 2025 (cực kỳ cập nhật).",
  },
  {
    id: "ref-05",
    number: "05",
    sourceCategory: "Tạp chí chuyên ngành",
    type: "Bài báo khoa học",
    citation:
      "Song, A. (2023). Existence of infinitely many minimal hypersurfaces in closed manifolds. Annals of Mathematics, 197(3), 859-895.",
    year: 2023,
    authorsSummary: "A. Song (Caltech) - nổi tiếng với chứng minh giả thuyết Yau.",
    publisherOrJournal: "Annals of Mathematics.",
    methodology: "Lý thuyết min-max Almgren-Pitts kết hợp phân tích đa tạp đóng.",
    citationImpact: "Khẳng định sự tồn tại vô hạn siêu mặt cực tiểu trơn trên mọi đa tạp đóng với số chiều 3 đến 7.",
    recencyNote: "Xuất bản năm 2023 (trong khung 5 năm).",
  },
  {
    id: "ref-06",
    number: "06",
    sourceCategory: "Sách chuyên khảo",
    type: "Sách chuyên khảo",
    citation:
      "Le, N. Q. (2024). Analysis of Monge-Ampère Equations (Graduate Studies in Mathematics, Vol. 240). American Mathematical Society.",
    year: 2024,
    authorsSummary: "Nam Q. Le (Indiana University) — chuyên gia về PDE phi tuyến và Monge-Ampère.",
    publisherOrJournal: "American Mathematical Society (AMS).",
    methodology: "Trình bày có hệ thống lý thuyết chính quy, nguyên lý cực đại và ứng dụng hình học.",
    citationImpact: "Tài liệu tham khảo chuẩn mực ở bậc cao học và nghiên cứu sinh.",
    recencyNote: "Xuất bản năm 2024.",
  },
  {
    id: "ref-07",
    number: "07",
    sourceCategory: "Sách chuyên khảo",
    type: "Sách chuyên khảo",
    citation:
      "Paternain, G. P., Salo, M., & Uhlmann, G. (2023). Geometric Inverse Problems. Cambridge University Press.",
    year: 2023,
    authorsSummary: "G. P. Paternain, M. Salo & G. Uhlmann — các tác giả đầu ngành về bài toán ngược hình học.",
    publisherOrJournal: "Cambridge University Press.",
    methodology: "Biến đổi X-quang trắc địa, hình học Riemann và phân tích vi phân trên đa tạp.",
    citationImpact: "Chuyên khảo chuẩn cho hướng bài toán ngược trong Giải tích Hình học.",
    recencyNote: "Xuất bản năm 2023.",
  },
  {
    id: "ref-08",
    number: "08",
    sourceCategory: "Sách chuyên khảo",
    type: "Sách chuyên khảo",
    citation:
      "Levitin, M., Mangoubi, D., & Polterovich, I. (2023). Topics in Spectral Geometry (Graduate Studies in Mathematics, Vol. 237). American Mathematical Society.",
    year: 2023,
    authorsSummary: "M. Levitin, D. Mangoubi & I. Polterovich — chuyên gia về hình học phổ.",
    publisherOrJournal: "American Mathematical Society (AMS).",
    methodology: "Nghiên cứu phổ toán tử Laplace-Beltrami, bất đẳng thức đẳng chu và tập nút.",
    citationImpact: "Kết nối bài toán phổ cổ điển với các tiến bộ hiện đại.",
    recencyNote: "Xuất bản năm 2023.",
  },
  {
    id: "ref-09",
    number: "09",
    sourceCategory: "Nguồn mở",
    type: "Bài báo khoa học",
    citation:
      "Chodosh, O., Daniels-Holgate, J. M., & Schulze, F. (2024). Mean curvature flow from conical singularities. Inventiones Mathematicae, 238, 1041-1066.",
    year: 2024,
    authorsSummary: "O. Chodosh, J. M. Daniels-Holgate & F. Schulze (Warwick).",
    publisherOrJournal: "Inventiones Mathematicae (Springer Open Access).",
    methodology: "Phân tích kỳ dị hình nón trong dòng độ cong trung bình (Mean Curvature Flow).",
    citationImpact: "Công bố mở toàn văn trên tạp chí hàng đầu, thuận tiện đối chiếu chứng minh.",
    recencyNote: "Xuất bản năm 2024.",
  },
  {
    id: "ref-10",
    number: "10",
    sourceCategory: "Nguồn mở",
    type: "Bài báo khoa học",
    citation:
      "Aiex, N. S., McCurdy, S., & Minter, P. (2024). Quantitative estimates on the singular set of minimal hypersurfaces with bounded index. The Journal of Geometric Analysis, 34, Article 372.",
    year: 2024,
    authorsSummary: "N. S. Aiex, S. McCurdy & P. Minter (Princeton).",
    publisherOrJournal: "The Journal of Geometric Analysis (Springer Open Access).",
    methodology: "Ước lượng định lượng kích thước tập kỳ dị dựa trên chỉ số Morse bị chặn.",
    citationImpact: "Cung cấp công cụ định lượng mới cho nghiên cứu cấu trúc kỳ dị.",
    recencyNote: "Xuất bản năm 2024.",
  },
  {
    id: "ref-11",
    number: "11",
    sourceCategory: "Kho lưu trữ tiền ấn phẩm & CSDL bổ sung",
    type: "Tiền ấn phẩm",
    citation:
      "Bamler, R. H., & Kleiner, B. (2024). On the multiplicity one conjecture for mean curvature flows of surfaces. arXiv:2312.02106 [math.DG].",
    year: 2024,
    authorsSummary: "R. H. Bamler & B. Kleiner — cùng nhóm tác giả của công trình Acta Mathematica 2022.",
    publisherOrJournal: "arXiv (Cornell University) — tiền ấn phẩm chưa qua phản biện chính thức.",
    methodology: "Phân tích điểm kỳ dị và tính bội một (multiplicity one) cho dòng độ cong trung bình.",
    citationImpact: "Giải quyết giả thuyết quan trọng trong lý thuyết MCF hai chiều.",
    recencyNote: "Cập nhật năm 2024 (rất mới, cần theo dõi bản công bố chính thức).",
  },
  {
    id: "ref-12",
    number: "12",
    sourceCategory: "Kho lưu trữ tiền ấn phẩm & CSDL bổ sung",
    type: "Bài báo khoa học",
    citation:
      "Brendle, S. (2023). Sobolev inequalities in manifolds with nonnegative curvature. Communications on Pure and Applied Mathematics, 76(9), 2192-2218. (zbMATH Zbl 1525.53048).",
    year: 2023,
    authorsSummary: "S. Brendle (Columbia University) — nhà toán học hàng đầu về bất đẳng thức hình học.",
    publisherOrJournal: "Communications on Pure and Applied Mathematics (CPAM) / đối chiếu zbMATH.",
    methodology: "Phương pháp vận chuyển tối ưu (optimal transport / ABP) chứng minh bất đẳng thức Sobolev chặt.",
    citationImpact: "Đạt hằng số tối ưu sắc nét cho bất đẳng thức Sobolev trên đa tạp độ cong không âm.",
    recencyNote: "Xuất bản năm 2023.",
  },
];

// Academic transcript, transcribed from the "Phụ lục văn bằng tốt nghiệp đại học"
// (diploma supplement) issued by Can Tho University on 20/11/2026.
// Check: the credit-weighted average of the 4-point column over graded courses, excluding the
// conditional (*) courses, is 3.7321 -> 3.73; all credits add up to 161. Both match the document.
//
// Personal identifiers on the paper copy (date of birth, student ID, class code, diploma serial
// number) are intentionally left out because this site is public.

import type { Text } from "../i18n/lang";

export interface Course {
  code: string;
  name: Text;
  credits: number;
  /** 10-point score, or null when exempt ("Miễn"). */
  score10: number | null;
  /** Letter grade: A, B+, B, C+, C, D+, D, F, or M (exempt, credits recognised). */
  letter: string;
  /** 4-point grade, or null when exempt. */
  score4: number | null;
  /** Conditional course marked (*): not counted in the GPA. */
  conditional?: boolean;
}

const c = (
  code: string,
  vi: string,
  en: string,
  credits: number,
  score10: number | null,
  letter: string,
  score4: number | null,
  conditional = false,
): Course => ({ code, name: { vi, en }, credits, score10, letter, score4, conditional });

export const courses: Course[] = [
  c("CC009", "TOEIC 530", "TOEIC 530 (English requirement)", 10, null, "M", null),
  c("CT100", "Kỹ năng học đại học", "University Study Skills", 2, 9.4, "A", 4.0),
  c("QP010E", "Giáo dục quốc phòng và An ninh 1", "National Defence and Security Education 1", 2, 9.7, "A", 4.0, true),
  c("QP011E", "Giáo dục quốc phòng và An ninh 2", "National Defence and Security Education 2", 2, 9.5, "A", 4.0, true),
  c("QP012", "Giáo dục quốc phòng và An ninh 3", "National Defence and Security Education 3", 2, 8.6, "B+", 3.5, true),
  c("QP013", "Giáo dục quốc phòng và An ninh 4", "National Defence and Security Education 4", 2, 8.0, "B+", 3.5, true),
  c("TN010", "Xác suất thống kê", "Probability and Statistics", 3, 10.0, "A", 4.0),
  c("CT101", "Lập trình căn bản A", "Programming Fundamentals A", 4, 9.9, "A", 4.0),
  c("CT172", "Toán rời rạc", "Discrete Mathematics", 4, 8.7, "B+", 3.5),
  c("CT200", "Nền tảng công nghệ thông tin", "Foundations of Information Technology", 4, 9.2, "A", 4.0),
  c("KN001", "Kỹ năng mềm", "Soft Skills", 2, 8.8, "B+", 3.5),
  c("ML014", "Triết học Mác - Lênin", "Marxist-Leninist Philosophy", 3, 7.2, "B", 3.0),
  c("TC025", "Cờ vua 1", "Chess 1 (Physical Education)", 1, 10.0, "A", 4.0, true),
  c("ML016", "Kinh tế chính trị Mác - Lênin", "Marxist-Leninist Political Economy", 2, 9.0, "A", 4.0),
  c("TN001", "Vi - Tích phân A1", "Calculus A1", 3, 9.5, "A", 4.0),
  c("CT173", "Kiến trúc máy tính", "Computer Architecture", 3, 7.8, "B", 3.0),
  c("CT177", "Cấu trúc dữ liệu", "Data Structures", 3, 9.6, "A", 4.0),
  c("CT190", "Nhập môn trí tuệ nhân tạo", "Introduction to Artificial Intelligence", 2, 9.0, "A", 4.0),
  c("ML018", "Chủ nghĩa xã hội khoa học", "Scientific Socialism", 2, 8.5, "B+", 3.5),
  c("TC026", "Cờ vua 2", "Chess 2 (Physical Education)", 1, 8.0, "B+", 3.5, true),
  c("TN002", "Vi - Tích phân A2", "Calculus A2", 4, 9.3, "A", 4.0),
  c("CT174", "Phân tích và thiết kế thuật toán", "Algorithm Analysis and Design", 3, 9.0, "A", 4.0),
  c("CT175", "Lý thuyết đồ thị", "Graph Theory", 3, 9.0, "A", 4.0),
  c("CT176", "Lập trình hướng đối tượng", "Object-Oriented Programming", 3, 8.8, "B+", 3.5),
  c("CT178", "Nguyên lý hệ điều hành", "Principles of Operating Systems", 3, 8.5, "B+", 3.5),
  c("CT188", "Nhập môn lập trình Web", "Introduction to Web Programming", 3, 9.2, "A", 4.0),
  c("ML019", "Lịch sử Đảng Cộng sản Việt Nam", "History of the Communist Party of Vietnam", 2, 7.1, "B", 3.0),
  c("TC027", "Cờ vua 3", "Chess 3 (Physical Education)", 1, 8.0, "B+", 3.5, true),
  c("KL001E", "Pháp luật đại cương", "Introduction to Law", 2, 8.3, "B+", 3.5),
  c("ML021", "Tư tưởng Hồ Chí Minh", "Ho Chi Minh Ideology", 2, 7.4, "B", 3.0),
  c("TN012", "Đại số tuyến tính và hình học", "Linear Algebra and Geometry", 4, 9.3, "A", 4.0),
  c("CT112", "Mạng máy tính", "Computer Networks", 3, 6.0, "C", 2.0),
  c("CT180", "Cơ sở dữ liệu", "Databases", 3, 8.6, "B+", 3.5),
  c("CT182", "Ngôn ngữ mô hình hóa", "Modeling Languages", 3, 9.3, "A", 4.0),
  c("CT294", "Máy học ứng dụng", "Applied Machine Learning", 3, 7.2, "B", 3.0),
  c("CT332", "Trí tuệ nhân tạo", "Artificial Intelligence", 3, 9.2, "A", 4.0),
  c("CT449", "Phát triển ứng dụng Web", "Web Application Development", 3, 8.8, "B+", 3.5),
  c("CT201", "Niên luận cơ sở ngành Khoa học máy tính", "Computer Science Foundation Project", 3, 9.0, "A", 4.0),
  c("CT292", "Lý thuyết thông tin", "Information Theory", 3, 8.0, "B+", 3.5),
  c("CT296", "Phân tích và thiết kế hệ thống thông tin", "Information Systems Analysis and Design", 3, 7.5, "B", 3.0),
  c("CT316", "Xử lý ảnh", "Image Processing", 3, 9.3, "A", 4.0),
  c("CT202", "Nguyên lý máy học", "Principles of Machine Learning", 3, 9.7, "A", 4.0),
  c("CT312", "Khai khoáng dữ liệu", "Data Mining", 3, 9.4, "A", 4.0),
  c("CT467", "Quản trị dữ liệu", "Data Administration", 3, 8.6, "B+", 3.5),
  c("CT121", "Tin học lý thuyết", "Theoretical Computer Science", 3, 9.9, "A", 4.0),
  c("CT179", "Quản trị hệ thống", "System Administration", 3, 9.0, "A", 4.0),
  c("CT204", "An toàn và bảo mật thông tin", "Information Security", 3, 9.3, "A", 4.0),
  c("CT208", "Niên luận ngành Khoa học máy tính", "Computer Science Major Project", 3, 9.8, "A", 4.0),
  c("CT282", "Học sâu", "Deep Learning", 3, 8.7, "B+", 3.5),
  c("CT516", "Thực tập doanh nghiệp - KHMT", "Industry Internship (Computer Science)", 5, 9.5, "A", 4.0),
  c("CT552", "Luận văn tốt nghiệp - KHMT", "Graduation Thesis (Computer Science)", 15, 9.3, "A", 4.0),
];

export const transcript = {
  school: { en: "Can Tho University", vi: "Trường Đại học Cần Thơ" },
  program: {
    en: "Computer Science (AUN-QA accredited program)",
    vi: "Khoa học máy tính (chương trình đạt chuẩn AUN-QA)",
  },
  level: {
    en: "Engineer's degree · 4.5-year full-time program · taught in Vietnamese",
    vi: "Kỹ sư · chính quy, 4,5 năm · đào tạo bằng tiếng Việt",
  },
  intake: { en: "Intake 48 (2022)", vi: "Khóa 48 (2022)" },
  issued: "20/11/2026",
  totalCredits: 161,
  gpa4: "3.73",
  gpa10: "9.33",
  classification: { en: "Excellent", vi: "Xuất sắc" },
  conduct: { en: "87 (Good)", vi: "87 (Tốt)" },
  thesis: {
    en: "A system for real-time conversion of English speech into Vietnamese text",
    vi: "Xây dựng hệ thống hỗ trợ chuyển đổi giọng nói tiếng Anh sang văn bản tiếng Việt theo thời gian thực",
  },
  /** CTU classification bands on the 4-point scale. */
  bands: [
    { en: "Excellent 3.60–4.00", vi: "Xuất sắc 3.60–4.00" },
    { en: "Very good 3.20–3.59", vi: "Giỏi 3.20–3.59" },
    { en: "Good 2.50–3.19", vi: "Khá 2.50–3.19" },
    { en: "Average 2.00–2.49", vi: "Trung bình 2.00–2.49" },
  ],
};

/** Credit-weighted GPA over graded, non-conditional courses (used to cross-check the data). */
export function computedGpa(list: Course[] = courses) {
  const graded = list.filter((x) => x.score4 !== null && !x.conditional);
  const credits = graded.reduce((s, x) => s + x.credits, 0);
  return graded.reduce((s, x) => s + x.credits * x.score4!, 0) / credits;
}

export const transcriptPdf = {
  en: "Ly-Tri-Khai-Transcript.pdf",
  vi: "Ly-Tri-Khai-Bang-diem.pdf",
};

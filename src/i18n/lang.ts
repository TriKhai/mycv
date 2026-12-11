import { createContext, useContext } from "react";

export type Lang = "en" | "vi";
export type Text = string | Record<Lang, string>;

export const tr = (text: Text, lang: Lang) =>
  typeof text === "string" ? text : text[lang];

const STORAGE_KEY = "cv-lang";

/** ?lang=vi in the URL wins, then the saved choice, then the browser language. */
export function initialLang(): Lang {
  const fromUrl = new URLSearchParams(window.location.search).get("lang");
  if (fromUrl === "en" || fromUrl === "vi") return fromUrl;
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved === "en" || saved === "vi") return saved;
  return navigator.language.toLowerCase().startsWith("vi") ? "vi" : "en";
}

export function saveLang(lang: Lang) {
  localStorage.setItem(STORAGE_KEY, lang);
}

export const ui = {
  skip: { en: "Skip to projects", vi: "Đến phần dự án" },
  download: { en: "Download CV (PDF)", vi: "Tải CV (PDF)" },
  print: { en: "Print", vi: "In" },
  downloadSelected: { en: "Save selected CV (PDF)", vi: "Lưu CV đã chọn (PDF)" },
  settings: { en: "CV settings", vi: "Cài đặt CV" },
  pickerTitle: { en: "Projects in the CV", vi: "Dự án đưa vào CV" },
  pickerAll: { en: "Select all", vi: "Chọn tất cả" },
  pickerReset: { en: "Default", vi: "Mặc định" },
  pickerHint: {
    en: "Your selection differs from the ready-made PDF: choose “Save as PDF” in the print dialog.",
    vi: "Lựa chọn khác bản PDF có sẵn: hãy chọn “Lưu dưới dạng PDF” trong hộp thoại in.",
  },
  sections: { en: "Sections", vi: "Mục" },
  projects: { en: "Projects", vi: "Dự án" },
  smallerProjects: { en: "Smaller projects", vi: "Dự án nhỏ khác" },
  skills: { en: "Skills", vi: "Kỹ năng" },
  education: { en: "Education", vi: "Học vấn" },
  summary: { en: "Summary", vi: "Giới thiệu" },
  university: { en: "University", vi: "Trường" },
  technologies: { en: "Technologies", vi: "Công nghệ" },
  sourceCode: { en: "Source code", vi: "Mã nguồn" },
  liveDemo: { en: "Live demo", vi: "Bản demo" },
  country: { en: "Vietnam", vi: "Việt Nam" },
  portrait: { en: "Portrait of", vi: "Ảnh chân dung" },
  screenshots: { en: "Screenshots of", vi: "Ảnh chụp màn hình" },
  screenshot: { en: "screenshot", vi: "ảnh" },
  of: { en: "of", vi: "/" },
  more: { en: "more", vi: "ảnh khác" },
  previous: { en: "Previous screenshot", vi: "Ảnh trước" },
  next: { en: "Next screenshot", vi: "Ảnh sau" },
  close: { en: "Close", vi: "Đóng" },
  footerAsk: { en: "Prefer a document?", vi: "Cần bản tài liệu?" },
  footerLink: { en: "Download the CV as a PDF", vi: "Tải CV dạng PDF" },
  language: { en: "Language", vi: "Ngôn ngữ" },
  // PDF section headings (TopCV template)
  pdfSummary: { en: "Summary", vi: "Mục tiêu nghề nghiệp" },
  pdfEducation: { en: "Education", vi: "Học vấn" },
  pdfSkills: { en: "Technical skills", vi: "Kỹ năng chuyên môn" },
  pdfProjects: { en: "Projects", vi: "Dự án" },
  // Transcript
  transcriptOpen: { en: "View transcript", vi: "Xem bảng điểm" },
  transcriptTitle: { en: "Academic transcript", vi: "Bảng điểm" },
  transcriptKicker: { en: "Academic transcript", vi: "Bảng điểm toàn khóa" },
  transcriptIssued: { en: "Diploma supplement issued", vi: "Phụ lục văn bằng cấp ngày" },
  transcriptGpa: { en: "GPA", vi: "Điểm TB tích lũy" },
  transcriptGpa10: { en: "On a 10-point scale", vi: "Quy đổi thang 10" },
  transcriptCredits: { en: "Credits earned", vi: "Tín chỉ tích lũy" },
  transcriptRank: { en: "Classification", vi: "Xếp loại" },
  transcriptShown: { en: "Courses shown", vi: "Đang hiển thị" },
  transcriptGpaShown: { en: "GPA of these courses", vi: "Điểm TB các môn này" },
  transcriptDist: { en: "Grade distribution by credits", vi: "Phân bố điểm chữ theo tín chỉ" },
  transcriptCode: { en: "Code", vi: "Mã HP" },
  transcriptCourse: { en: "Course", vi: "Tên học phần" },
  transcriptCr: { en: "Cr.", vi: "TC" },
  transcriptLetter: { en: "Grade", vi: "Điểm chữ" },
  transcriptExempt: { en: "Exempt", vi: "Miễn" },
  transcriptCondNote: { en: "conditional course, not counted in the GPA", vi: "học phần điều kiện, không tính vào điểm trung bình" },
  transcriptExemptNote: { en: "exempt, credits recognised", vi: "miễn học, được công nhận tín chỉ" },
  transcriptConduct: { en: "Conduct score", vi: "Điểm rèn luyện" },
  transcriptBands: { en: "Classification bands (4-point scale)", vi: "Thang xếp loại (thang 4)" },
  transcriptSource: {
    en: "Transcribed from the diploma supplement issued by Can Tho University on {date}. The original document is available on request.",
    vi: "Chép lại từ Phụ lục văn bằng tốt nghiệp do Trường Đại học Cần Thơ cấp ngày {date}. Có thể xuất trình bản gốc khi được yêu cầu.",
  },
  transcriptFilter: { en: "Filter courses", vi: "Lọc học phần" },
  transcriptAll: { en: "All", vi: "Tất cả" },
  transcriptMajor: { en: "Computer science (CT)", vi: "Chuyên ngành (CT)" },
  transcriptGeneral: { en: "General education", vi: "Đại cương" },
  transcriptPdf: { en: "Download PDF", vi: "Tải PDF" },
} satisfies Record<string, Record<Lang, string>>;

export interface LangContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  /** Translate a UI string key or a data Text value. */
  t: (key: keyof typeof ui) => string;
  tx: (text: Text) => string;
}

export const LangContext = createContext<LangContextValue | null>(null);

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used inside <LangProvider>");
  return ctx;
}

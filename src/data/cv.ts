// Single source of truth for both the website and the PDF resume, in English and Vietnamese.
// Edit this file, then run `npm run pdf` to regenerate both PDFs in public/.
//
// Text fields are either a plain string (same in both languages) or { en, vi }.
// In `bullets`, wrap text in **double asterisks** to make it bold (used for tech names).

import type { Lang, Text } from "../i18n/lang";

const images = (modules: Record<string, string>) =>
  Object.keys(modules)
    .sort()
    .map((key) => modules[key]);

const toyImages = images(
  import.meta.glob("../assets/projects/web_do_choi/*.png", { eager: true, import: "default" }),
);
const pharmacyImages = images(
  import.meta.glob("../assets/projects/phamercy/*.png", { eager: true, import: "default" }),
);
const trueTissueImages = images(
  import.meta.glob("../assets/projects/truetissue/*.jpg", { eager: true, import: "default" }),
);
const hospitalImages = images(
  import.meta.glob("../assets/projects/hospital/*.jpg", { eager: true, import: "default" }),
);
const ticketBookingImages = images(
  import.meta.glob("../assets/projects/ticket-booking/*.jpg", { eager: true, import: "default" }),
);
const speechImages = images(
  import.meta.glob("../assets/projects/speech-translator/*.jpg", { eager: true, import: "default" }),
);

export interface Profile {
  name: string;
  title: Text;
  location: Text;
  phone: string;
  email: string;
  github: string;
  summary: Text;
}

export interface Education {
  school: Text;
  major: Text;
  period: string;
  gpa: string;
  toeic: string;
  details: Text[];
}

export interface SkillGroup {
  label: Text;
  items: string;
}

export interface Project {
  id: string;
  title: Text;
  /** Short name for the "projects in the CV" checklist; defaults to the title before ":". */
  shortTitle?: Text;
  role: Text;
  /** "MM/YYYY - MM/YYYY"; use { en, vi } for an ongoing project ("Present" / "nay"). */
  period: Text;
  /** One sentence shown on the website above the bullets. */
  summary: Text;
  bullets: Text[];
  tech: string[];
  source?: string;
  demo?: string;
  images: string[];
  /** Included in the PDF resume by default (visitors can change the selection on the website). */
  inPdf: boolean;
}

export interface OtherProject {
  title: Text;
  summary: Text;
  tech: string;
  link?: string;
}

export const profile: Profile = {
  name: "Lý Trí Khải",
  title: { en: "Computer Science Engineer", vi: "Kỹ sư Khoa học máy tính" },
  location: "An Giang",
  phone: "0848041482",
  email: "trikhaikhmt@gmail.com",
  github: "https://github.com/TriKhai",
  summary: {
    en: "Computer Science graduate, Can Tho University (2026, GPA 3.73/4.0). Passionate about Java programming, technology and artificial intelligence, with projects in Spring Boot backends, React web apps and AI. Seeking a Fresher Java Developer or AI Engineer position.",
    vi: "Tốt nghiệp ngành Khoa học máy tính, Trường Đại học Cần Thơ (2026, GPA 3.73/4.0). Có đam mê với lập trình Java, công nghệ và trí tuệ nhân tạo; đã làm các dự án backend Spring Boot, web React và AI. Mong muốn ứng tuyển vị trí Fresher Java Developer hoặc AI Engineer.",
  },
};

export const education: Education = {
  school: { en: "Can Tho University", vi: "Trường Đại học Cần Thơ" },
  major: { en: "Computer Science (Engineer's degree)", vi: "Khoa học máy tính (bằng Kỹ sư)" },
  period: "2022 - 2026",
  gpa: "3.73 / 4.0",
  toeic: "530",
  details: [
    {
      en: "Graduated 11/2026 with an Excellent classification",
      vi: "Tốt nghiệp 11/2026, xếp loại Xuất sắc",
    },
    "GPA: 3.73/4.0 (9.33/10)",
    {
      en: "Thesis: real-time English speech to Vietnamese text system (9.3/10)",
      vi: "Luận văn: hệ thống chuyển giọng nói tiếng Anh sang văn bản tiếng Việt theo thời gian thực (9.3/10)",
    },
    {
      en: "English: able to read technical documentation",
      vi: "Tiếng Anh: đọc hiểu tài liệu kỹ thuật",
    },
    "TOEIC: 530",
  ],
};

export const skills: SkillGroup[] = [
  { label: { en: "Languages", vi: "Ngôn ngữ" }, items: "Java, JavaScript, TypeScript, Python" },
  {
    label: "AI / ML",
    items: "PyTorch, torchvision, OpenCV, scikit-learn, Hugging Face Transformers, faster-whisper, LLM APIs (Gemini, Groq)",
  },
  { label: { en: "Database", vi: "Cơ sở dữ liệu" }, items: "PostgreSQL, MySQL, MongoDB, SQLite, Flyway" },
  {
    label: "Backend",
    items: "Spring Boot, Spring Security (JWT), Spring Data JPA / Hibernate, FastAPI",
  },
  { label: "Frontend", items: "React, Vue" },
  // { label: { en: "Testing", vi: "Kiểm thử" }, items: "JUnit 5, Mockito, Testcontainers" },
  {
    label: { en: "Tools", vi: "Công cụ" },
    items: "Git, Docker, Postman, Bruno, GitLab",
  },
];

export const projects: Project[] = [
  {
    id: "ticket-booking",
    shortTitle: { en: "Event ticket booking backend", vi: "Backend bán vé sự kiện" },
    title: {
      en: "Ticket Booking: Event Ticketing Backend",
      vi: "Ticket Booking: Backend bán vé sự kiện",
    },
    role: { en: "Backend Developer (Personal project)", vi: "Backend Developer (Dự án cá nhân)" },
    period: { en: "10/2026 - Present", vi: "10/2026 - nay" },
    summary: {
      en: "REST API for selling concert and event tickets: seat holding, VNPay payment, QR e-tickets and check-in, safe under concurrent purchases.",
      vi: "REST API bán vé concert / sự kiện: giữ chỗ, thanh toán VNPay, vé QR và soát vé, đảm bảo đúng khi nhiều người mua cùng lúc.",
    },
    bullets: [
      {
        en: "Built a REST API with **Spring Boot**, **Spring Security (JWT)**, JPA, **PostgreSQL** and **Flyway** for events, ticket types, seat holding, **VNPay** payment, QR e-tickets and check-in; organized as a modular monolith (one package per business domain).",
        vi: "Xây dựng REST API bằng **Spring Boot**, **Spring Security (JWT)**, JPA, **PostgreSQL** và **Flyway** cho sự kiện, hạng vé, giữ chỗ, thanh toán **VNPay**, vé QR và soát vé; tổ chức theo modular monolith (mỗi nghiệp vụ một package).",
      },
      {
        en: "Prevented overselling under concurrent purchases with a single conditional SQL UPDATE plus a database CHECK constraint; verified by concurrent integration tests (200 users competing for 100 tickets).",
        vi: "Chống bán lố vé khi nhiều người mua cùng lúc bằng một câu UPDATE có điều kiện và ràng buộc CHECK trong DB; kiểm chứng bằng integration test đồng thời (200 người tranh 100 vé).",
      },
      {
        en: "Made booking and payment safe against duplicates: **Idempotency-Key** header with a unique constraint; VNPay IPN verified by **HMAC-SHA512** signature and amount, and recorded only once.",
        vi: "Chống tạo trùng đơn và ghi nhận thanh toán hai lần: header **Idempotency-Key** + UNIQUE; IPN của VNPay được kiểm chữ ký **HMAC-SHA512** và số tiền, chỉ ghi nhận một lần.",
      },
      {
        en: "Released expired 10-minute seat holds with a scheduled job (**SELECT … FOR UPDATE SKIP LOCKED**); issued HMAC-signed QR tickets with one-time check-in; sent emails through a **Transactional Outbox** with retry and exponential backoff.",
        vi: "Tự nhả chỗ giữ quá 10 phút bằng job định kỳ (**SELECT … FOR UPDATE SKIP LOCKED**); phát hành vé QR có chữ ký HMAC, mỗi vé chỉ soát một lần; gửi email qua **Transactional Outbox** có retry và backoff tăng dần.",
      },
      {
        en: "Implemented JWT access tokens with rotating refresh tokens and role-based access; wrote unit and integration tests with **Testcontainers** (real PostgreSQL) running in **GitHub Actions** CI.",
        vi: "JWT access token + refresh token xoay vòng, phân quyền theo role; viết unit test và integration test bằng **Testcontainers** (PostgreSQL thật), chạy CI trên **GitHub Actions**.",
      },
    ],
    tech: ["Java 21", "Spring Boot", "Spring Security", "JWT", "JPA", "PostgreSQL", "Flyway", "Testcontainers", "Docker", "GitHub Actions", "VNPay"],
    source: "https://github.com/TriKhai/ticket-booking",
    images: ticketBookingImages,
    inPdf: true,
  },
  {
    id: "truetissue",
    title: {
      en: "TrueTissue: Virtual H&E Staining and Tumor Detection",
      vi: "TrueTissue: Nhuộm màu ảo H&E và phát hiện khối u",
    },
    role: { en: "AI Engineer (Team of 3+)", vi: "AI Engineer (Nhóm 3+ người)" },
    period: "05/2026 - 08/2026",
    summary: {
      en: "Turns grayscale tissue images into virtually H&E-stained images, then flags and outlines suspected tumor regions.",
      vi: "Chuyển ảnh mô xám thành ảnh nhuộm H&E ảo, sau đó phát hiện và khoanh vùng nghi ngờ có khối u.",
    },
    bullets: [
      {
        en: "Built a **Pix2Pix** virtual H&E staining model (UNet + PatchGAN) that colorizes grayscale tissue images across three tissue types (lymph node, prostate, digestive).",
        vi: "Xây dựng mô hình nhuộm màu ảo H&E dạng **Pix2Pix** (UNet + PatchGAN) tô màu ảnh mô xám trên 3 loại mô (hạch bạch huyết, tiền liệt tuyến, tiêu hoá).",
      },
      {
        en: "Improved the architecture with **Attention Gates**, a PixelShuffle decoder, spectral normalization, label smoothing and an **SSIM loss**: PSNR 30.78 → 33.16 dB, SSIM 0.974 → 0.983, LPIPS down 28% vs. the baseline.",
        vi: "Cải tiến kiến trúc bằng **Attention Gate**, decoder PixelShuffle, spectral normalization, label smoothing và **SSIM loss**: PSNR 30.78 → 33.16 dB, SSIM 0.974 → 0.983, LPIPS giảm 28% so với baseline.",
      },
      {
        en: "Fine-tuned **ResNet-18** to classify normal vs. tumor on the stained images (92.9% accuracy, 94.2% sensitivity, ROC-AUC 0.978 on 35.5k test images); implemented **Grad-CAM** + morphology to outline suspicious regions.",
        vi: "Fine-tune **ResNet-18** phân loại mô bình thường / khối u trên ảnh nhuộm ảo (accuracy 92.9%, sensitivity 94.2%, ROC-AUC 0.978 trên 35.5k ảnh test); dùng **Grad-CAM** + phép toán hình thái để khoanh vùng nghi ngờ.",
      },
      {
        en: "Built the training data: pixel-aligned (grayscale, H&E) pairs (~86k) and a dataset loader; re-generated the train/test sets with the best generator so the classifier trains on the images it sees at inference.",
        vi: "Xây dựng dữ liệu train: ~86 nghìn cặp ảnh (xám, H&E) căn chỉnh theo pixel và dataset loader; sinh lại tập train/test bằng generator tốt nhất để classifier học đúng loại ảnh nó gặp khi suy luận.",
      },
      // {
      //   en: "Rebuilt the public demo as a static **React** page on GitHub Pages: exported the models to **ONNX**, computed Grad-CAM inside the graph and ported the OpenCV post-processing to TypeScript, so inference runs in the browser with **ONNX Runtime Web** (same predictions as the Python pipeline).",
      //   vi: "Làm lại bản demo công khai thành trang **React** tĩnh trên GitHub Pages: export model sang **ONNX**, tính Grad-CAM ngay trong graph và viết lại phần hậu xử lý OpenCV bằng TypeScript, để suy luận chạy trên trình duyệt bằng **ONNX Runtime Web** (cho kết quả giống pipeline Python).",
      // },
      // {
      //   en: "Trained everything on a **CPU-only laptop with 8 GB RAM**.",
      //   vi: "Toàn bộ quá trình train chạy trên **laptop chỉ có CPU, 8 GB RAM**.",
      // },
    ],
    tech: ["PyTorch", "GAN", "Attention U-Net", "ResNet-18", "Grad-CAM", "OpenCV", "ONNX Runtime Web", "React"],
    source: "https://github.com/nltt1010/TrueTissue",
    // demo: "https://trikhai.github.io/truetissue-web/",
    images: trueTissueImages,
    inPdf: false,
  },
  {
    id: "syllabus-manager",
    title: {
      en: "SyllabusManager: Course Syllabus Management System for a Medical University",
      vi: "SyllabusManager: Hệ thống quản lý đề cương chi tiết học phần cho trường Đại học Y Dược",
    },
    role: { en: "Fullstack Developer (Team of 3, Internship)", vi: "Fullstack Developer (Nhóm 3 người, thực tập)" },
    period: "05/2026 - 08/2026",
    summary: {
      en: "Web system for faculties to write course syllabi in the Ministry of Health template, map learning outcomes and export PDF/Word documents.",
      vi: "Hệ thống web giúp khoa soạn đề cương học phần theo mẫu Bộ Y tế, ánh xạ chuẩn đầu ra và xuất văn bản PDF/Word.",
    },
    bullets: [
      {
        en: "Team-built system on **PHP 8** and **MySQL** (34 tables) managing majors, knowledge blocks and courses, with Bloom-based course learning outcomes and a **CLO–PLO–PI** matrix; exports per-course syllabi and a whole-program syllabus book with a table of contents (**mPDF**).",
        vi: "Hệ thống làm theo nhóm bằng **PHP 8** và **MySQL** (34 bảng) quản lý ngành, khối kiến thức, học phần; chuẩn đầu ra học phần theo thang Bloom và ma trận **CLO–PLO–PI**; xuất đề cương từng học phần và quyển đề cương cả ngành có mục lục (**mPDF**).",
      },
      {
        en: "Built the **Word export** of course syllabi with **PhpWord** (course info, CLO, assessment, content and reference tables, two-logo header).",
        vi: "Xây dựng chức năng **xuất đề cương ra file Word** bằng **PhpWord** (bảng thông tin học phần, CLO, lượng giá, nội dung, tài liệu; header 2 logo).",
      },
      {
        en: "Redesigned the syllabus editor and viewer pages with **Bootstrap 5**; added instant search and three-state column sorting to the major, knowledge block, course and syllabus list pages.",
        vi: "Thiết kế lại giao diện form soạn và trang xem đề cương bằng **Bootstrap 5**; thêm tìm kiếm tức thời và sắp xếp theo cột (3 trạng thái) cho các trang ngành, khối kiến thức, học phần và danh sách đề cương.",
      },
      {
        en: "Built an in-page AI writing assistant (spell check, translation, rewriting, word-level diff via **LCS**); integrating it with my TransFixer backend is in progress.",
        vi: "Xây dựng trợ lý AI ngay trong trang (sửa chính tả, dịch, viết lại, hiển thị thay đổi theo từ bằng thuật toán **LCS**); đang tích hợp với backend TransFixer của tôi.",
      },
    ],
    tech: ["PHP", "MySQL", "PDO", "JavaScript", "jQuery", "Select2", "Bootstrap 5", "mPDF", "PhpWord"],
    source: "https://github.com/nltt1010/SyllabusManager",
    images: [],
    inPdf: true,
  },
  {
    id: "transfixer",
    title: {
      en: "TransFixer: LLM-Powered Vietnamese Spell Checker and Translator",
      vi: "TransFixer: Công cụ kiểm tra chính tả và dịch văn bản bằng LLM",
    },
    role: { en: "Fullstack Developer (Solo, Internship)", vi: "Fullstack Developer (Cá nhân, thực tập)" },
    period: "05/2026 - 08/2026",
    summary: {
      en: "Checks Vietnamese spelling and translates Vietnamese ↔ English with Gemini and Llama 3.3, with a dashboard that tracks API quota usage.",
      vi: "Kiểm tra chính tả tiếng Việt và dịch Việt ↔ Anh bằng Gemini và Llama 3.3, kèm bảng điều khiển theo dõi mức dùng quota API.",
    },
    bullets: [
      {
        en: "Built a Vietnamese spell checker and Vietnamese ↔ English translator on **Gemini** and **Llama 3.3 (Groq)**; reads **.docx / .pdf / .txt** files in the browser (mammoth, pdf.js) and exports results to .docx / .txt.",
        vi: "Xây dựng công cụ kiểm tra chính tả tiếng Việt và dịch Việt ↔ Anh bằng **Gemini** và **Llama 3.3 (Groq)**; đọc file **.docx / .pdf / .txt** ngay trên trình duyệt (mammoth, pdf.js) và xuất kết quả ra .docx / .txt.",
      },
      {
        en: "Moved LLM calls from the browser to an **Express + TypeScript** backend that keeps API keys server-side and **fails over to backup keys** on rate-limit and 5xx errors.",
        vi: "Chuyển việc gọi LLM từ trình duyệt sang backend **Express + TypeScript** giữ API key phía server, **tự chuyển sang key dự phòng** khi gặp lỗi rate limit hoặc 5xx.",
      },
      {
        en: "Logged every request to **SQLite** and built a **React + TypeScript** dashboard: paginated, filterable history, error-rate and latency stats, and **RPM / TPM / RPD** usage per model over sliding windows.",
        vi: "Ghi log mọi request vào **SQLite** và xây dựng dashboard **React + TypeScript**: lịch sử có phân trang và lọc, thống kê tỉ lệ lỗi và thời gian phản hồi, theo dõi **RPM / TPM / RPD** theo cửa sổ trượt cho từng model.",
      },
    ],
    tech: ["React", "TypeScript", "Tailwind CSS", "Node.js", "Express", "SQLite", "Gemini API", "Groq API"],
    source: "https://github.com/TriKhai/text_check_fe",
    images: [],
    inPdf: true,
  },
  {
    id: "speech-translator",
    shortTitle: { en: "Real-time speech translator", vi: "Dịch giọng nói thời gian thực" },
    title: {
      en: "Real-Time English Speech-to-Vietnamese Text Transcription System",
      vi: "Hệ thống chuyển giọng nói tiếng Anh thành văn bản tiếng Việt theo thời gian thực",
    },
    role: { en: "AI Engineer (Thesis, Solo)", vi: "AI Engineer (Luận văn, cá nhân)" },
    period: "01/2026 - 04/2026",
    summary: {
      en: "Desktop app that transcribes English speech offline, translates it to Vietnamese and tells speakers apart, live or from a recorded file.",
      vi: "Ứng dụng desktop nhận dạng giọng nói tiếng Anh offline, dịch sang tiếng Việt và phân biệt người nói, trực tiếp hoặc từ file ghi âm.",
    },
    bullets: [
      {
        en: "Built a **PyQt6** desktop app that transcribes English speech in real time and **offline** with **faster-whisper** (int8, CTranslate2) and translates it into Vietnamese.",
        vi: "Xây dựng ứng dụng desktop **PyQt6** nhận dạng giọng nói tiếng Anh theo thời gian thực, chạy **offline** bằng **faster-whisper** (int8, CTranslate2) và dịch sang tiếng Việt.",
      },
      {
        en: "Designed a streaming pipeline (**Silero VAD** → ASR → speaker identification in parallel with translation) using a bounded queue and a thread pool for backpressure, while keeping output in order.",
        vi: "Thiết kế pipeline xử lý luồng (**Silero VAD** → ASR → nhận dạng người nói song song với dịch) dùng hàng đợi có giới hạn và thread pool để chống quá tải, vẫn giữ đúng thứ tự kết quả.",
      },
      {
        en: "Fine-tuned Whisper tiny.en with **LoRA** (r=8, 0.3M trainable parameters, under 1% of the model) on 25.7k medical utterances: WER 19.3% → 13.0% (−33%), better than the untuned Whisper small (14.9%) and faster; on general speech, LoRA r=32 cut WER by 9% (LibriSpeech) and 16.5% (VoxPopuli).",
        vi: "Fine-tune Whisper tiny.en bằng **LoRA** (r=8, 0,3 triệu tham số huấn luyện, dưới 1% mô hình) trên 25,7 nghìn mẫu y tế: WER 19,3% → 13,0% (giảm 33%), tốt hơn Whisper small chưa fine-tune (14,9%) và nhanh hơn; trên dữ liệu tổng quát, LoRA r=32 giảm WER 9% (LibriSpeech) và 16,5% (VoxPopuli).",
      },
      {
        en: "Benchmarked Whisper tiny/base/small, **wav2vec2** and **HuBERT** on LibriSpeech, VoxPopuli and AMI (WER, CER, real-time factor on CPU and GPU) to pick a model that runs in real time on CPU; defined a pluggable ASR interface (Whisper / Wav2Vec2 / Vosk) swappable at runtime.",
        vi: "Đánh giá Whisper tiny/base/small, **wav2vec2** và **HuBERT** trên LibriSpeech, VoxPopuli và AMI (WER, CER, real-time factor trên CPU và GPU) để chọn mô hình chạy thời gian thực trên CPU; thiết kế interface ASR đổi được engine khi đang chạy (Whisper / Wav2Vec2 / Vosk).",
      },
      {
        en: "Identified speakers in real time by online clustering of **Resemblyzer** d-vectors (cosine similarity + EMA centroids); for uploaded files, ran diarization first with x-vectors + spectral clustering or **pyannote 3.1**; chose these after comparing 4 diarization systems on AMI by DER and real-time factor.",
        vi: "Phân biệt người nói theo thời gian thực bằng phân cụm online trên embedding d-vector của **Resemblyzer** (cosine + centroid EMA); với file tải lên, phân đoạn người nói trước bằng x-vector + spectral clustering hoặc **pyannote 3.1**; chọn mô hình sau khi so sánh 4 hệ thống diarization trên AMI theo DER và real-time factor.",
      },
      {
        en: "Integrated an LLM (Llama 3 via **Groq**) to generate JSON summaries, mind maps and meeting minutes; stored transcripts with word-level timestamps in **SQLite** (SQLAlchemy) and exported SRT/DOCX.",
        vi: "Tích hợp LLM (Llama 3 qua **Groq**) để tạo tóm tắt dạng JSON, sơ đồ tư duy và biên bản cuộc họp; lưu transcript kèm thời gian từng từ trong **SQLite** (SQLAlchemy), xuất SRT/DOCX.",
      },
      {
        en: "Packaged a Windows .exe with **PyInstaller**, built automatically on **GitHub Actions**.",
        vi: "Đóng gói file .exe cho Windows bằng **PyInstaller**, build tự động trên **GitHub Actions**.",
      },
    ],
    tech: ["Python", "PyTorch", "Hugging Face Transformers", "LoRA", "PyQt6", "faster-whisper", "Silero VAD", "Resemblyzer", "pyannote", "SQLAlchemy", "SQLite", "Groq LLM", "PyInstaller"],
    source: "https://github.com/TriKhai/speech-translator",
    images: speechImages,
    inPdf: true,
  },
  {
    id: "hospital-system",
    shortTitle: { en: "Smart hospital appointment system", vi: "Hệ thống đặt lịch khám thông minh" },
    title: {
      en: "An Intelligent Appointment Scheduling System with Deep Learning for Pediatric Pneumonia Diagnosis",
      vi: "Hệ thống đặt lịch khám thông minh, ứng dụng học sâu chẩn đoán viêm phổi ở trẻ em",
    },
    role: { en: "Fullstack Developer (Solo)", vi: "Fullstack Developer (Cá nhân)" },
    period: "09/2025 - 01/2026",
    summary: {
      en: "Hospital booking platform for patients, doctors and admins on web and mobile, with an AI service that reads chest X-rays.",
      vi: "Nền tảng đặt lịch khám cho bệnh nhân, bác sĩ và quản trị viên trên web và mobile, kèm dịch vụ AI đọc ảnh X-quang ngực.",
    },
    bullets: [
      {
        en: "Built a REST API with **Spring Boot 3**, JPA and **Spring Security + JWT**, with role-based access for admins, doctors and patients.",
        vi: "Xây dựng REST API với **Spring Boot 3**, JPA và **Spring Security + JWT**, phân quyền cho quản trị viên, bác sĩ và bệnh nhân.",
      },
      {
        en: "Designed doctor scheduling (recurring shifts, auto-generated time slots, approval flow) and a state machine for the appointment lifecycle.",
        vi: "Thiết kế nghiệp vụ lịch làm việc bác sĩ (ca lặp lại, tự sinh khung giờ khám, luồng duyệt) và state machine cho vòng đời lịch hẹn.",
      },
      {
        en: "Prevented double booking with transactions and **pessimistic locking**; sent notification emails **asynchronously after commit**.",
        vi: "Chống đặt trùng lịch bằng transaction và **pessimistic locking**; gửi email thông báo **bất đồng bộ sau khi commit**.",
      },
      {
        en: "Wrote unit tests with **JUnit 5** and **Mockito** for the service layer; documented the API with **Swagger**.",
        vi: "Viết unit test cho tầng service bằng **JUnit 5** và **Mockito**; tài liệu API bằng **Swagger**.",
      },
      {
        en: "Benchmarked 6 architectures for chest X-ray classification (**VGG16**, **ViT-B/16**, MobileNetV2, ResNet18, DenseNet121, EfficientNet-B0); the best, VGG16, reached 96.7% accuracy and 98.75% recall on pneumonia cases.",
        vi: "So sánh 6 kiến trúc phân loại ảnh X-quang ngực (**VGG16**, **ViT-B/16**, MobileNetV2, ResNet18, DenseNet121, EfficientNet-B0); tốt nhất là VGG16 với accuracy 96.7% và recall 98.75% trên ca viêm phổi.",
      },
      {
        en: "Developed a **FastAPI** microservice that detects pneumonia from chest X-rays with **ResNet18** (transfer learning) and **Grad-CAM** explanations, integrated into the Java backend.",
        vi: "Phát triển microservice **FastAPI** phát hiện viêm phổi từ ảnh X-quang bằng **ResNet18** (transfer learning) kèm giải thích bằng **Grad-CAM**, tích hợp vào backend Java.",
      },
      {
        en: "Built statistics dashboards with JPQL aggregate queries; web client in **React (TypeScript)** and mobile app in **React Native**.",
        vi: "Xây dựng dashboard thống kê bằng truy vấn JPQL; giao diện web bằng **React (TypeScript)** và ứng dụng mobile bằng **React Native**.",
      },
    ],
    tech: ["Java", "Spring Boot", "Spring Security", "JPA", "MySQL", "JUnit 5", "Mockito", "Swagger", "React", "React Native", "FastAPI", "PyTorch"],
    source: "https://github.com/TriKhai/hospital_system",
    images: hospitalImages,
    inPdf: true,
  },
  {
    id: "pharmacy",
    title: { en: "Pharmacy Management System", vi: "Hệ thống quản lý nhà thuốc" },
    role: { en: "Fullstack Developer (Team of 3)", vi: "Fullstack Developer (Nhóm 3 người)" },
    period: "07/2025 - 08/2025",
    summary: {
      en: "Inventory, invoicing and reporting for a pharmacy, with alerts for expiring drugs and unusual bills.",
      vi: "Quản lý kho, hoá đơn và báo cáo cho nhà thuốc, có cảnh báo thuốc sắp hết hạn và hoá đơn bất thường.",
    },
    bullets: [
      {
        en: "Built most of the **React (TypeScript)** front end: login and registration, management of drugs, drug types, suppliers and invoices, search across 8 fields, invoice printing, and export to **Excel** and JSON.",
        vi: "Xây dựng phần lớn frontend **React (TypeScript)**: đăng nhập, đăng ký, quản lý thuốc, loại thuốc, nhà cung cấp và hoá đơn, tìm kiếm theo 8 tiêu chí, in hoá đơn, xuất **Excel** và JSON.",
      },
      {
        en: "Wrote the **Django REST Framework** statistics APIs and their **Recharts** dashboards: system totals, daily sales, revenue by week, month and year, best-selling drugs, and drugs expiring within 7 or 30 days.",
        vi: "Viết các API thống kê bằng **Django REST Framework** và dashboard **Recharts** tương ứng: tổng quan hệ thống, doanh thu trong ngày, theo tuần, tháng, năm, thuốc bán chạy, thuốc sắp hết hạn trong 7 hoặc 30 ngày.",
      },
      {
        en: "Built the monitoring page that shows stock status, expiry alerts and invoices flagged by rule-based checks (price far from the list price, sales outside business hours), with the reason for each flag.",
        vi: "Xây dựng trang theo dõi hệ thống: tình trạng kho, cảnh báo hết hạn và danh sách hoá đơn bị gắn cờ bởi các luật kiểm tra (giá bán lệch nhiều so với niêm yết, bán ngoài giờ hành chính), kèm lý do từng cảnh báo.",
      },
    ],
    tech: ["React", "TypeScript", "Recharts", "Django REST Framework", "MySQL"],
    source: "https://github.com/TriKhai/pharmacy_system",
    images: pharmacyImages,
    inPdf: true,
  },
  {
    id: "toycollect",
    title: { en: "Toy Store Management System", vi: "Hệ thống quản lý cửa hàng đồ chơi" },
    role: "Fullstack Developer",
    period: "02/2025 - 06/2025",
    summary: {
      en: "Online store for collectible toys with a customer storefront and a staff dashboard for products, orders and revenue.",
      vi: "Cửa hàng trực tuyến bán đồ chơi sưu tầm, gồm trang cho khách hàng và trang quản trị sản phẩm, đơn hàng, doanh thu cho nhân viên.",
    },
    bullets: [
      {
        en: "Built a REST API (~40 endpoints, 12 entities) with **Spring Boot** and JPA in a Controller–Service–Repository architecture; stateless **JWT + BCrypt** authentication with customer/staff roles via **Spring Security**.",
        vi: "Xây dựng REST API (~40 endpoint, 12 entity) với **Spring Boot** và JPA theo kiến trúc Controller – Service – Repository; xác thực **JWT + BCrypt**, phân quyền khách hàng / nhân viên bằng **Spring Security**.",
      },
      {
        en: "Designed the order → approval → stock update flow, a composite key for order details, and **password reset via email OTP** (Spring Mail).",
        vi: "Thiết kế luồng đặt hàng → duyệt đơn → cập nhật tồn kho, bảng chi tiết đơn dùng khóa phức hợp, và **quên mật khẩu bằng OTP qua email** (Spring Mail).",
      },
      {
        en: "Wrote JPQL queries for monthly revenue and top customers, shown on an admin dashboard with **Recharts**.",
        vi: "Viết truy vấn JPQL thống kê doanh thu theo tháng và khách hàng mua nhiều nhất, hiển thị trên dashboard quản trị bằng **Recharts**.",
      },
      {
        en: "Developed the **React + TypeScript** frontend: **Redux Toolkit** (async thunks), an Axios interceptor for tokens and 401 handling, role-protected routes, **Formik + Yup** validation, Tailwind CSS + shadcn/ui.",
        vi: "Phát triển frontend **React + TypeScript**: **Redux Toolkit** (async thunk), Axios interceptor gắn token và xử lý lỗi 401, route bảo vệ theo vai trò, validate form bằng **Formik + Yup**, giao diện Tailwind CSS + shadcn/ui.",
      },
    ],
    tech: ["Java", "Spring Boot", "Spring Security", "JWT", "JPA", "MySQL", "React", "TypeScript", "Redux Toolkit", "Tailwind CSS"],
    source: "https://github.com/TriKhai/toycollect",
    images: toyImages,
    inPdf: true,
  },
];

export const otherProjects: OtherProject[] = [
  {
    title: { en: "Library management system", vi: "Hệ thống quản lý thư viện" },
    summary: {
      en: "Book catalog with borrowing and returns for readers, and an approval flow for librarians.",
      vi: "Danh mục sách cho bạn đọc mượn và trả, kèm luồng duyệt yêu cầu cho thủ thư.",
    },
    tech: "Vue.js, Node.js (Express), MongoDB",
    link: "https://github.com/TriKhai/LibraZone",
  },
  {
    title: { en: "Encrypted image cloud storage", vi: "Lưu trữ ảnh mã hoá trên đám mây" },
    summary: {
      en: "Encrypts images with AES combined with a Hénon chaotic map and XOR before uploading them to the cloud.",
      vi: "Mã hoá ảnh bằng AES kết hợp ánh xạ hỗn loạn Hénon và phép XOR trước khi tải lên đám mây.",
    },
    tech: "FastAPI, React, TypeScript, SQLite, Cloudinary",
    link: "https://github.com/TriKhai/secure-image-cloud",
  },
  {
    title: {
      en: "Rice variety classifier (Cammeo vs. Osmancik)",
      vi: "Phân loại giống gạo Cammeo và Osmancik",
    },
    summary: {
      en: "Compares eight machine learning models on grain measurements and explains each prediction.",
      vi: "So sánh 8 mô hình học máy trên thông số hạt gạo và giải thích từng kết quả dự đoán.",
    },
    tech: "Flask, React, TypeScript, scikit-learn",
    link: "https://rice-predict.vercel.app/",
  },
  {
    title: { en: "Asteroid impact prediction", vi: "Dự đoán thiên thạch có nguy cơ va chạm Trái Đất" },
    summary: {
      en: "Predicts whether an asteroid is potentially hazardous from its orbital measurements.",
      vi: "Dự đoán thiên thạch có nguy hiểm hay không dựa trên các thông số quỹ đạo.",
    },
    tech: "Python, scikit-learn, Streamlit",
    link: "https://astraeus.streamlit.app/",
  },
  {
    title: {
      en: "Traveling salesman with simulated annealing",
      vi: "Bài toán người du lịch với Simulated Annealing",
    },
    summary: {
      en: "Finds short TSP routes using the simulated annealing algorithm.",
      vi: "Tìm lộ trình ngắn cho bài toán TSP bằng giải thuật Simulated Annealing.",
    },
    tech: "Python",
    link: "https://github.com/TriKhai/stimul-anneal",
  },
  {
    title: { en: "Text editor with regex search", vi: "Trình soạn thảo văn bản tìm kiếm bằng regex" },
    summary: {
      en: "Desktop text editor with regular-expression search and replace.",
      vi: "Trình soạn thảo văn bản desktop hỗ trợ tìm kiếm và thay thế bằng biểu thức chính quy.",
    },
    tech: "Python, PyQt",
  },
  {
    title: { en: "Hashtag suggestion", vi: "Gợi ý hashtag" },
    summary: {
      en: "Suggests hashtags from the content of a post using deep learning models.",
      vi: "Gợi ý hashtag từ nội dung bài viết bằng mô hình học sâu.",
    },
    tech: "Python",
  },
  {
    title: { en: "Mekong Delta food store", vi: "Website ẩm thực miền Tây" },
    summary: {
      en: "Storefront and admin pages for a regional food shop.",
      vi: "Trang bán hàng và trang quản trị cho cửa hàng đặc sản miền Tây.",
    },
    tech: "HTML, CSS, Bootstrap, jQuery",
    link: "https://github.com/TriKhai/foodweb",
  },
];

/**
 * Set to false to hide every `source` link (and GitHub links in otherProjects).
 */
export const showSourceLinks = true;

export const pdfFileNames: Record<Lang, string> = {
  en: "Ly-Tri-Khai-CV.pdf",
  vi: "Ly-Tri-Khai-CV-VI.pdf",
};

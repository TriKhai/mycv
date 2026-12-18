const text = (label, type = "text") => ({ type, label });
const translated = (label, type = "text") => ({ type: "translated", label, input: type });
const object = (label, fields) => ({ type: "object", label, fields });
const list = (label, item) => ({ type: "list", label, item });
const optional = (field) => ({ ...field, optional: true });

const galleries = {
  "ticket-booking": "Ticket Booking",
  truetissue: "TrueTissue",
  "speech-translator": "Dịch giọng nói",
  hospital: "Hệ thống đặt lịch khám",
  phamercy: "Pharmacy",
  web_do_choi: "ToyCollect",
};

export const schema = object("CV", {
  profile: object("Hồ sơ", {
    name: text("Họ tên"),
    title: translated("Chức danh"),
    location: translated("Địa điểm"),
    phone: text("Số điện thoại", "tel"),
    email: text("Email", "email"),
    github: text("GitHub", "url"),
    summary: translated("Giới thiệu", "textarea"),
  }),
  education: object("Học vấn", {
    school: translated("Trường"),
    major: translated("Ngành"),
    period: text("Thời gian"),
    gpa: text("GPA"),
    toeic: text("TOEIC"),
    details: list("Thông tin bổ sung", translated("Nội dung")),
  }),
  skills: list("Kỹ năng", object("Nhóm kỹ năng", {
    label: translated("Tên nhóm"),
    items: text("Danh sách kỹ năng", "textarea"),
  })),
  projects: list("Dự án chính", object("Dự án", {
    id: text("Mã dự án (a–z, 0–9, dấu gạch ngang)", "id"),
    shortTitle: optional(translated("Tên ngắn trong bộ chọn CV")),
    title: translated("Tên dự án"),
    role: translated("Vai trò"),
    period: translated("Thời gian"),
    summary: translated("Tóm tắt", "textarea"),
    bullets: list("Chi tiết dự án", translated("Nội dung (dùng **…** để in đậm)", "textarea")),
    tech: list("Công nghệ", text("Tên công nghệ")),
    source: optional(text("URL mã nguồn", "url")),
    demo: optional(text("URL bản demo", "url")),
    gallery: optional({ type: "select", label: "Bộ ảnh trong repo", options: galleries }),
    inPdf: text("Đưa vào CV PDF mặc định", "boolean"),
  })),
  otherProjects: list("Dự án nhỏ", object("Dự án", {
    title: translated("Tên dự án"),
    summary: translated("Tóm tắt", "textarea"),
    tech: text("Công nghệ"),
    link: optional(text("URL dự án", "url")),
  })),
  showSourceLinks: text("Hiện liên kết mã nguồn trên CV", "boolean"),
});

const nonempty = (value) => typeof value === "string" && value.trim().length > 0;
const isObject = (value) => value !== null && typeof value === "object" && !Array.isArray(value);
const validUrl = (value) => {
  const url = nonempty(value) ? URL.parse(value) : null;
  return url && ["http:", "https:"].includes(url.protocol) && !url.username && !url.password;
};

function validate(field, value, path) {
  if (value === undefined && field.optional) return;

  switch (field.type) {
    case "object":
      if (!isObject(value)) break;
      if (Object.keys(value).some((key) => !Object.hasOwn(field.fields, key))) break;
      for (const [key, child] of Object.entries(field.fields)) {
        validate(child, value[key], `${path} / ${child.label}`);
      }
      return;
    case "list":
      if (!Array.isArray(value)) break;
      value.forEach((item, index) => validate(field.item, item, `${path} / ${index + 1}`));
      return;
    case "translated":
      if (nonempty(value) || (isObject(value) && Object.keys(value).length === 2 &&
        nonempty(value.en) && nonempty(value.vi))) return;
      break;
    case "boolean":
      if (typeof value === "boolean") return;
      break;
    case "select":
      if (nonempty(value) && Object.hasOwn(field.options, value)) return;
      break;
    case "url":
      if (validUrl(value)) return;
      break;
    case "id":
      if (nonempty(value) && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value)) return;
      break;
    case "email":
      if (nonempty(value) && /^[^\s@]+@[^\s@]+$/.test(value)) return;
      break;
    default:
      if (nonempty(value)) return;
  }
  throw new Error(`Kiểm tra lại ${path}.`);
}

export function validateContent(content) {
  validate(schema, content, "CV");
  const ids = content.projects.map(({ id }) => id);
  if (new Set(ids).size !== ids.length) throw new Error("Mỗi dự án cần có một mã riêng.");
}

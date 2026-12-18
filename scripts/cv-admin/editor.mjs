import { schema } from "/admin/schema.mjs";

const sections = document.querySelector("#sections");
const fields = document.querySelector("#fields");
const status = document.querySelector("#status");
const saveButton = document.querySelector("#save");
const previewButton = document.querySelector("#preview");
const stageButton = document.querySelector("#stage");
const discardButton = document.querySelector("#discard");
const openPreview = document.querySelector("#open-preview");
const connectPublic = document.querySelector("#connect-public");

const publicAdmin = new URL(connectPublic.href);
publicAdmin.searchParams.set("server", location.origin);
connectPublic.href = publicAdmin.href;

const tabs = Object.entries({
  ...schema.fields,
  showSourceLinks: { ...schema.fields.showSourceLinks, section: "Hiển thị" },
});
let activeTab = tabs[0][0];
let state;
let working;
let dirty = false;
let busy = false;

function element(tag, content, className) {
  const node = document.createElement(tag);
  if (content !== undefined) node.textContent = content;
  if (className) node.className = className;
  return node;
}

function button(label, action, className) {
  const node = element("button", label, className);
  node.type = "button";
  node.addEventListener("click", action);
  return node;
}

function message(text, isError = false) {
  status.textContent = text;
  status.classList.toggle("error", isError);
}

function updateButtons() {
  saveButton.disabled = !state || busy || !dirty;
  previewButton.disabled = !state || busy;
  stageButton.disabled = !state?.hasDraft || state.conflict || busy || dirty;
  discardButton.disabled = !state || busy || (!state.hasDraft && !dirty);
  fields.inert = busy;
}

function changed() {
  if (!dirty) message("Có thay đổi chưa lưu.");
  dirty = true;
  openPreview.hidden = true;
  updateButtons();
}

function setValue(parent, key, value) {
  if (value === undefined) delete parent[key];
  else parent[key] = value;
  changed();
}

function defaultValue(field) {
  if (field.type === "object") {
    return Object.fromEntries(Object.entries(field.fields)
      .filter(([, child]) => !child.optional)
      .map(([key, child]) => [key, defaultValue(child)]));
  }
  if (field.type === "list") return [];
  return field.type === "boolean" ? false : "";
}

function control(label, type, value, onChange) {
  const wrapper = element("label", label, "control");
  const input = element(type === "textarea" ? "textarea" : "input");
  if (type === "boolean") {
    wrapper.classList.add("checkbox");
    input.type = "checkbox";
    input.checked = value;
    wrapper.prepend(input);
    input.addEventListener("change", () => onChange(input.checked));
    return wrapper;
  }
  if (input instanceof HTMLInputElement) input.type = type === "id" ? "text" : type;
  input.value = value ?? "";
  input.addEventListener("input", () => onChange(input.value));
  wrapper.append(input);
  return wrapper;
}

function translatedField(field, value, onChange) {
  const group = element("fieldset");
  const pair = element("div", undefined, "translated");
  const translations = typeof value === "string"
    ? { vi: value, en: value }
    : { vi: value?.vi ?? "", en: value?.en ?? "" };
  for (const [language, label] of [["vi", "Tiếng Việt"], ["en", "English"]]) {
    pair.append(control(label, field.input, translations[language], (next) => {
      translations[language] = next;
      if (translations.en === translations.vi) onChange(translations.en);
      else onChange({ ...translations });
    }));
  }
  group.append(element("legend", field.label), pair);
  return group;
}

function selectField(field, value, onChange) {
  const wrapper = element("label", field.label, "control");
  const select = element("select");
  for (const [key, name] of [["", "Không dùng bộ ảnh"], ...Object.entries(field.options)]) {
    const option = element("option", name);
    option.value = key;
    select.append(option);
  }
  select.value = value ?? "";
  select.addEventListener("change", () => onChange(select.value));
  wrapper.append(select);
  return wrapper;
}

function displayName(item) {
  const name = item.title ?? item.label;
  return typeof name === "string" ? name : name?.vi || name?.en;
}

function listField(field, items) {
  const group = element("fieldset");
  const list = element("ul", undefined, "list-items");

  function renderItems(openItem) {
    list.replaceChildren();
    items.forEach((item, index) => {
      const entry = element("li", undefined, "list-entry");
      const control = renderField(field.item, items, index);
      let body = entry;
      if (field.item.type === "object") {
        body = element("details");
        body.open = index === openItem;
        const summary = element("summary", displayName(item) || field.item.label);
        control.addEventListener("input", () => {
          summary.textContent = displayName(item) || field.item.label;
        });
        body.append(summary);
        entry.append(body);
      }
      const actions = element("div", undefined, "list-actions");
      const move = (other) => {
        [items[index], items[other]] = [items[other], items[index]];
        changed();
        renderItems(other);
      };
      const up = button("Lên", () => move(index - 1), "small");
      up.disabled = index === 0;
      const down = button("Xuống", () => move(index + 1), "small");
      down.disabled = index === items.length - 1;
      actions.append(up, down, button("Xóa mục", () => {
        items.splice(index, 1);
        changed();
        renderItems();
      }, "small"));
      body.append(control, actions);
      list.append(entry);
    });
  }

  group.append(element("legend", field.label), list, button(`Thêm ${field.item.label.toLowerCase()}`, () => {
    items.push(defaultValue(field.item));
    changed();
    renderItems(items.length - 1);
    list.lastElementChild.querySelector("input, textarea, select")?.focus();
  }, "small"));
  renderItems();
  return group;
}

function renderField(field, parent, key) {
  const value = parent[key];
  const onChange = (next) => setValue(parent, key, field.optional && next === "" ? undefined : next);
  if (field.type === "translated") return translatedField(field, value, onChange);
  if (field.type === "select") return selectField(field, value, onChange);
  if (field.type === "list") return listField(field, value);
  if (field.type !== "object") return control(field.label, field.type, value, onChange);

  const group = element("div", undefined, "fields");
  for (const [childKey, child] of Object.entries(field.fields)) {
    group.append(renderField(child, value, childKey));
  }
  return group;
}

function render() {
  const current = schema.fields[activeTab];
  const title = tabs.find(([key]) => key === activeTab)[1].section ?? current.label;
  const heading = element("h2", title);
  heading.tabIndex = -1;
  const control = renderField(current, working, activeTab);
  if (current.type === "list") control.firstElementChild.hidden = true;
  fields.replaceChildren(heading, control);

  sections.replaceChildren(...tabs.map(([key, field]) => {
    const tab = button(field.section ?? field.label, () => {
      activeTab = key;
      render();
      fields.firstElementChild.focus();
    });
    if (key === activeTab) tab.setAttribute("aria-current", "true");
    return tab;
  }));
}

async function request(action, values) {
  const options = values ? {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ revision: state.revision, ...values }),
  } : undefined;
  const response = await fetch(`/admin/api/${action}`, options);
  const result = await response.json();
  if (!response.ok) throw new Error(result.error);
  return result;
}

function alertConflict() {
  message("Bản phát hành đã đổi kể từ khi tạo nháp. Sao lưu nội dung cần giữ trước khi bỏ nháp.", true);
}

async function run(action, progress, success) {
  busy = true;
  updateButtons();
  message(progress);
  try {
    await action();
    if (state.conflict) alertConflict();
    else message(success);
  } catch (error) {
    message(error.message, true);
  } finally {
    busy = false;
    updateButtons();
  }
}

async function saveDraft() {
  if (!dirty) return;
  state = await request("draft", { content: working });
  dirty = false;
}

saveButton.addEventListener("click", () => run(saveDraft, "Đang lưu…", "Đã lưu bản nháp trên máy này."));
previewButton.addEventListener("click", () => run(async () => {
  await saveDraft();
  const result = await request("preview", {});
  openPreview.href = result.preview;
  openPreview.hidden = false;
}, "Đang dựng bản xem trước…", "Đã tạo bản xem trước từ nội dung đã lưu."));
stageButton.addEventListener("click", () => run(async () => {
  state = await request("stage", {});
  document.querySelector("details.help").open = true;
}, "Đang chuẩn bị…", "Đã cập nhật dữ liệu trong repo. Làm theo mục Đăng lên GitHub để phát hành."));
discardButton.addEventListener("click", () => {
  if (!confirm("Bỏ bản nháp và nạp lại nội dung từ bản phát hành trong repo?")) return;
  run(async () => {
    state = await request("discard", {});
    working = structuredClone(state.content);
    dirty = false;
    openPreview.hidden = true;
    render();
  }, "Đang nạp lại…", "Đã nạp nội dung từ bản phát hành trong repo.");
});

window.addEventListener("beforeunload", (event) => {
  if (dirty) event.preventDefault();
});

try {
  state = await request("draft");
  working = structuredClone(state.content);
  render();
  if (state.conflict) alertConflict();
  else message(state.hasDraft ? "Đã nạp bản nháp trên máy này." : "Đang dùng nội dung phát hành trong repo.");
  updateButtons();
} catch (error) {
  message(error.message, true);
}

"use strict";

const practiceKey = "dotnet-interview-practice-v1";
const kinds = { advanced: "Advanced", case: "Case thực tế", oop: "C# / OOP" };
const $ = id => document.getElementById(id);
const kind = $("kind");
const picker = $("question");
const exercise = $("exercise");
const sheet = $("practice-sheet");
const copy = $("copy-practice");
const drafts = loadDrafts();
const ref = question => question.id + "@" + question.revision;

function loadDrafts() {
  try {
    const saved = JSON.parse(localStorage.getItem(practiceKey));
    if (!saved || typeof saved !== "object" || Array.isArray(saved)) return {};
    return Object.fromEntries(Object.entries(saved).filter(([, draft]) =>
      draft && typeof draft === "object" && !Array.isArray(draft) &&
      ["answer", "clarifications", "assumptions", "reviewedAt"].every(
        field => draft[field] === undefined || typeof draft[field] === "string"
      )
    ));
  } catch {
    $("save-status").textContent = "Không đọc được bài đã lưu trên trình duyệt.";
    return {};
  }
}

function saveDrafts() {
  try {
    localStorage.setItem(practiceKey, JSON.stringify(drafts));
    $("save-status").textContent = "";
  } catch {
    $("save-status").textContent = "Không lưu được trên trình duyệt. Hãy sao chép câu trả lời trước khi rời trang.";
  }
}

function element(tag, text) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  return node;
}

function list(items) {
  const ul = element("ul");
  ul.append(...items.map(item => element("li", item)));
  return ul;
}

function updateExport() {
  const reviewed = dotnetPractice.flatMap(question => {
    const draft = drafts[ref(question)];
    if (!draft?.reviewedAt || !draft.answer?.trim()) return [];
    const caseNotes = question.kind === "case"
      ? ["Câu hỏi làm rõ trước khi mở dữ kiện: " + draft.clarifications,
         "Dữ kiện bổ sung: " + question.facts.join(" / "), "Giả định: " + draft.assumptions]
      : [];
    return [[
      question.title + " (" + ref(question) + ") · " + kinds[question.kind] + " · " + question.level,
      "Chủ đề: " + question.topic + " · Review lúc: " + draft.reviewedAt,
      "Đề: " + question.prompt, ...caseNotes, "Câu trả lời: " + draft.answer,
      "Hướng tham khảo: " + question.reference.join(" / "),
      "Tiêu chí: " + question.rubric.join(" / "),
    ].join("\n")];
  });
  sheet.value = reviewed.length ? "Luyện phỏng vấn .NET\n\n" + reviewed.join("\n\n") : "";
  copy.disabled = reviewed.length === 0;
  $("copy-status").textContent = "";
}

function renderExercise() {
  const question = dotnetPractice.find(item => ref(item) === picker.value);
  const key = ref(question);
  const draft = drafts[key] ??= {};
  const title = element("h2", question.title);
  title.id = "exercise-title";
  exercise.replaceChildren(title, element("p", question.level + " · " + question.topic), element("p", question.prompt));

  function field(name, label, locked = false) {
    const caption = element("label", label);
    const input = element("textarea");
    input.id = "practice-" + name;
    caption.htmlFor = input.id;
    input.rows = 4;
    input.maxLength = 6000;
    input.value = typeof draft[name] === "string" ? draft[name] : "";
    input.readOnly = locked;
    input.addEventListener("input", () => {
      draft[name] = input.value;
      saveDrafts();
    });
    exercise.append(caption, input);
    return input;
  }

  function reveal(label, required, onReveal) {
    const button = element("button", label);
    button.type = "button";
    const status = element("p");
    status.setAttribute("role", "status");
    button.addEventListener("click", () => {
      const empty = required.find(input => !input.value.trim());
      if (empty) {
        status.textContent = "Hãy viết phần này trước khi tiếp tục.";
        empty.focus();
        return;
      }
      onReveal();
      saveDrafts();
      renderExercise();
      updateExport();
      $("revealed-heading").focus();
    });
    exercise.append(button, status);
  }

  function section(id, heading) {
    const block = element("section");
    block.className = "reference";
    const label = element("h3", heading);
    label.id = id;
    label.tabIndex = -1;
    block.setAttribute("aria-labelledby", label.id);
    block.append(label);
    exercise.append(block);
    return block;
  }

  if (question.kind === "case") {
    const clarifications = field("clarifications", "Bạn cần hỏi gì để làm rõ đề?", draft.factsOpened === true);
    if (!draft.factsOpened) {
      reveal("Mở dữ kiện bổ sung", [clarifications], () => { draft.factsOpened = true; });
      return;
    }
    const facts = section(draft.reviewedAt ? "facts-heading" : "revealed-heading", "Dữ kiện bổ sung");
    facts.append(list(question.facts));
  }

  const required = [];
  if (question.kind === "case") {
    required.push(field("assumptions", "Giả định của bạn sau khi đọc dữ kiện", Boolean(draft.reviewedAt)));
  }
  const label = question.kind === "advanced" ? "Cách xử lý và trade-off của bạn"
    : question.kind === "case" ? "Giải pháp và lập luận của bạn" : "Câu trả lời của bạn";
  required.push(field("answer", label, Boolean(draft.reviewedAt)));
  if (!draft.reviewedAt) {
    reveal("Mở phần review", required, () => { draft.reviewedAt = new Date().toISOString(); });
  } else {
    const review = section("revealed-heading", question.kind === "case" ? "Hướng giải tham khảo" : "Đáp án tham khảo");
    review.append(list(question.reference), element("h3", "Tiêu chí tự review"), list(question.rubric));
    if (question.followUp) {
      const details = element("details");
      details.append(element("summary", "Mở câu hỏi follow-up"), element("p", question.followUp));
      review.append(details);
    }
  }
}

function selectKind() {
  const questions = dotnetPractice.filter(question => question.kind === kind.value);
  picker.replaceChildren(...questions.map(question => {
    const option = element("option", question.title + (drafts[ref(question)]?.reviewedAt ? " (đã review)" : ""));
    option.value = ref(question);
    return option;
  }));
  renderExercise();
}

kind.addEventListener("change", () => selectKind());
picker.addEventListener("change", () => renderExercise());
copy.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(sheet.value);
    $("copy-status").textContent = "Đã sao chép.";
  } catch {
    sheet.focus();
    sheet.select();
    $("copy-status").textContent = "Phiếu đã được chọn. Nhấn Ctrl+C hoặc Cmd+C.";
  }
});

selectKind();
updateExport();

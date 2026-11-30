"use strict";
const questions = [
  {
    "group": "Debug",
    "title": "Tính phí giao hàng",
    "prompt": "Giá trị surcharge là bao nhiêu?",
    "code": "int subtotal = 199;\nint rate = 5;\ndecimal surcharge = subtotal * (rate / 100);",
    "opts": [
      "9.95",
      "0",
      "9",
      "Không biên dịch vì gán int sang decimal."
    ],
    "id": 1
  },
  {
    "group": "Debug",
    "title": "Truy vấn LINQ chưa chạy",
    "prompt": "Console in gì? Assume items là mảng trong RAM, không bị thay đổi.",
    "code": "int min = 20;\nvar items = new[] { 10, 20, 30 };\nvar query = items.Where(x => x >= min);\nmin = 30;\nConsole.WriteLine(string.Join(\",\", query));",
    "opts": [
      "20,30",
      "10,20,30",
      "Chuỗi rỗng",
      "30"
    ],
    "id": 2
  },
  {
    "group": "Debug",
    "title": "Quên await trong khối try",
    "prompt": "Nếu FooAsync trả một Task đã fault, không ném đồng bộ, điều gì xảy ra khi caller await LoadAsync()?",
    "code": "Task<string> LoadAsync()\n{\n    try { return FooAsync(); }\n    catch (HttpRequestException)\n    {\n        return Task.FromResult(\"fallback\");\n    }\n}",
    "opts": [
      "Caller nhận HttpRequestException; catch trong LoadAsync không chạy.",
      "Caller nhận fallback vì ngoại lệ nằm bên trong try.",
      "Caller nhận chuỗi rỗng do Task đã kết thúc.",
      "Phương thức không biên dịch nếu không khai báo async."
    ],
    "id": 3
  },
  {
    "group": "Debug",
    "title": "Phân trang không ổn định",
    "prompt": "Hai bản ghi có thể trùng CreatedAt. Dữ liệu không đổi giữa các request nhưng thứ tự các bản ghi trùng thời gian không ổn định. Sửa tối thiểu nào giữ thứ tự thời gian và thứ tự trang xác định?",
    "code": "return await db.Orders\n    .OrderByDescending(o => o.CreatedAt)\n    .Skip(offset)\n    .Take(pageSize)\n    .ToListAsync(ct);",
    "opts": [
      "Thêm AsNoTracking() trước Skip.",
      "Gọi ToListAsync() ngay sau OrderByDescending rồi Skip trong RAM.",
      "Thêm ThenByDescending(o => o.Id) trước Skip nếu Id là duy nhất.",
      "Thêm OrderByDescending(o => o.Id) tiếp sau OrderByDescending hiện tại."
    ],
    "id": 4
  },
  {
    "group": "Investigate",
    "title": "API chậm sau deploy",
    "prompt": "Bước đầu nào phân biệt cache miss gây tải SQL với truy vấn vốn đã chậm? Không thể rollback ngay.",
    "code": "GET /api/products\np95:           140 ms → 1.6 s\nSQL CPU:          36% → 80%\nCache hit rate:   92% → 35%\nTraffic:          gần như không đổi",
    "opts": [
      "Tăng timeout SQL ngay để xác nhận timeout là nguyên nhân.",
      "So sánh trace cache-hit/miss và số lượt gọi + thời gian từng truy vấn SQL trước/sau deploy.",
      "Xóa toàn bộ cache để loại khả năng cache cũ.",
      "Tạo index cho bảng lớn nhất rồi kiểm tra lại p95."
    ],
    "id": 5
  },
  {
    "group": "Investigate",
    "title": "Cập nhật mất dữ liệu",
    "prompt": "SQL Server ghi nhận cả hai UPDATE thành công, tồn cuối cùng là 9. Bằng chứng nào trực tiếp nhất để xác nhận ứng dụng ghi đè cập nhật đồng thời?",
    "code": "Request A reads: Stock = 10\nRequest B reads: Stock = 10\nRequest A writes: Stock = 9\nRequest B writes: Stock = 9",
    "opts": [
      "Log cho thấy hai request cùng chạy trên một instance.",
      "Cả hai SQL command mất khoảng 10 ms.",
      "Tồn sai biến mất khi QA thử gửi request tuần tự.",
      "Trace cùng SKU cho thấy cả hai dựa trên cùng giá trị cũ và UPDATE thứ hai không kiểm tra phiên bản."
    ],
    "id": 6
  },
  {
    "group": "Investigate",
    "title": "Một DbContext cho hai query",
    "prompt": "Endpoint đôi lúc ném InvalidOperationException: “A second operation was started on this context instance…”; cả hai method dùng cùng scoped DbContext. Thử nghiệm nào kiểm tra giả thuyết sát nhất?",
    "code": "var orders = repo.GetOrdersAsync(ct);\nvar refunds = repo.GetRefundsAsync(ct);\nawait Task.WhenAll(orders, refunds);",
    "opts": [
      "Chạy hai query tuần tự bằng await và kiểm tra lỗi có còn xuất hiện với cùng bộ dữ liệu/tải không.",
      "Bỏ CancellationToken cho cả hai query.",
      "Bọc Task.WhenAll trong Task.Run để đổi thread.",
      "Dùng AsNoTracking cho cả hai query."
    ],
    "id": 7
  },
  {
    "group": "Investigate",
    "title": "Ngày báo cáo bị lệch",
    "prompt": "Business dùng giờ Việt Nam (UTC+7) và muốn báo cáo ngày 30/11/2026 theo ngày địa phương. Khoảng UTC nào đúng?",
    "code": "WHERE CreatedAtUtc >= @startUtc\n  AND CreatedAtUtc <  @endUtc",
    "opts": [
      "[30/11 00:00, 01/12 00:00) UTC",
      "[30/11 07:00, 01/12 07:00) UTC",
      "[29/11 17:00, 30/11 17:00) UTC",
      "[29/11 00:00, 30/11 00:00) UTC"
    ],
    "id": 8
  },
  {
    "group": "Design",
    "title": "Gửi sự kiện sau commit",
    "prompt": "Yêu cầu: không mất sự kiện nếu process crash ngay sau khi lưu đơn; broker có thể giao lặp. Chọn thiết kế phù hợp nhất.",
    "code": "await db.SaveChangesAsync(ct);\nawait bus.PublishAsync(new OrderCreated(order.Id), ct);",
    "opts": [
      "Retry PublishAsync ba lần trong cùng request.",
      "Ghi sự kiện vào log sau SaveChanges; dựa vào log khi support điều tra.",
      "Publish trước rồi mới lưu đơn; consumer đợi vài giây trước khi đọc DB.",
      "Lưu đơn và outbox trong cùng giao dịch DB; worker publish lại khi cần, consumer xử lý lặp an toàn."
    ],
    "id": 9
  },
  {
    "group": "Design",
    "title": "Client gửi lại lệnh thanh toán",
    "prompt": "Nhà cung cấp hỗ trợ idempotency key. Client có thể retry khi mất phản hồi, API có nhiều instance. Mục tiêu là không tính tiền hai lần với cùng một yêu cầu.",
    "code": "POST /api/payments\nIdempotency-Key: checkout-42\n{ \"orderId\": 42, \"amount\": 150000 }",
    "opts": [
      "Lưu key duy nhất theo phạm vi khách hàng và fingerprint của payload; dùng cùng key ổn định với nhà cung cấp và đối chiếu retry với trạng thái/kết quả đã lưu.",
      "Chỉ kiểm tra order có trạng thái Paid trước khi gọi nhà cung cấp.",
      "Cache key trong RAM tại instance nhận request đầu tiên.",
      "Sinh key mới cho mỗi lần gọi nhà cung cấp để tránh xung đột retry."
    ],
    "id": 10
  },
  {
    "group": "Design",
    "title": "Triển khai đổi tên cột",
    "prompt": "Có nhiều phiên bản API chạy đồng thời trong rolling deploy. Cả hai phải đọc/ghi dữ liệu trong lúc rollout. Phương án nào ít rủi ro nhất?",
    "code": "-- Trạng thái cũ\nOrders.CustomerNote\n\n-- Đích muốn chuyển sang\nOrders.DeliveryNote",
    "opts": [
      "Đổi tên cột trong migration trước rồi deploy tất cả instance.",
      "Thêm cột mới, triển khai giai đoạn tương thích có đồng bộ đường ghi, backfill/đối chiếu, chuyển đọc rồi chỉ xóa cột cũ khi không còn phiên bản dùng nó.",
      "Cho mỗi phiên bản ghi vào một cột độc lập và xóa cột cũ ngay sau backfill.",
      "Đổi tên cột sau khi instance mới đầu tiên báo healthy."
    ],
    "id": 11
  },
  {
    "group": "Design",
    "title": "Kiểm thử lỗi retry",
    "prompt": "Muốn phát hiện một bug: cùng một sự kiện sau khi được gửi lại làm tổng điểm thành viên tăng hai lần. Test nào có giá trị nhất?",
    "code": "Task HandleAsync(PointsAwarded e, CancellationToken ct);\n// Cùng EventId nghĩa là cùng một sự kiện.",
    "opts": [
      "Mock handler và assert nó được gọi hai lần.",
      "Gửi hai sự kiện có EventId khác nhau rồi kiểm tra tổng điểm.",
      "Chạy handler thật hai lần với cùng EventId trên cùng kho dữ liệu test, rồi kiểm tra tổng điểm chỉ tăng một lần.",
      "Gọi handler một lần và assert Task hoàn thành."
    ],
    "id": 12
  }
];
const key = "warehouse-dotnet-quiz-v1";
const form = document.querySelector("#quiz");
const output = document.querySelector("#result");
const sheet = document.querySelector("#answer-sheet");
const notice = document.querySelector("#notice");
const copyState = document.querySelector("#copy-state");
const letters = "ABCD";
let answers = {};
try {
  const cached = JSON.parse(localStorage.getItem(key) || "{}");
  for (const q of questions) {
    const choice = cached?.[q.id];
    if (typeof choice === "string" && /^[A-D]$/.test(choice)) answers[q.id] = choice;
  }
} catch {}
const make = (tag, text) => {
  const el = document.createElement(tag);
  if (text !== undefined) el.textContent = text;
  return el;
};
const root = document.querySelector("#questions");
for (const q of questions) {
  const group = make("fieldset");
  const legend = make("legend");
  const badge = make("span", q.group);
  badge.className = "group";
  legend.append(badge, make("span", q.id + ". " + q.title));
  const snippet = make("pre");
  snippet.append(make("code", q.code));
  group.append(legend, make("p", q.prompt), snippet);
  q.opts.forEach((choice, i) => {
    const label = make("label");
    label.className = "option";
    const input = make("input");
    input.type = "radio";
    input.name = "q" + q.id;
    input.value = letters[i];
    input.checked = answers[q.id] === input.value;
    label.append(input, make("strong", input.value + "."), make("span", choice));
    group.append(label);
  });
  root.append(group);
}
function update() {
  try { localStorage.setItem(key, JSON.stringify(answers)); } catch {}
  const count = Object.keys(answers).length;
  document.querySelector("#progress").value = count;
  document.querySelector("#progress-label").textContent = count + "/" + questions.length + " câu đã trả lời";
}
form.addEventListener("change", (event) => {
  const input = event.target;
  if (input.type !== "radio") return;
  answers[Number(input.name.slice(1))] = input.value;
  output.hidden = true;
  notice.textContent = "";
  copyState.textContent = "";
  update();
});
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const missing = questions.find(q => !answers[q.id]);
  if (missing) {
    notice.textContent = "Còn " + (questions.length - Object.keys(answers).length) + " câu chưa trả lời.";
    form.querySelector('input[name="q' + missing.id + '"]').focus();
    return;
  }
  notice.textContent = "";
  copyState.textContent = "";
  sheet.value = ".NET Backend Quiz v1\n" +
    ["Debug", "Investigate", "Design"].map(group =>
      group + ": " + questions.filter(q => q.group === group).map(q => q.id + answers[q.id]).join(" ")
    ).join("\n");
  output.hidden = false;
  sheet.focus();
});
document.querySelector("#copy").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(sheet.value);
    copyState.textContent = "Đã sao chép. Dán vào chat để chấm.";
  } catch {
    sheet.select();
    copyState.textContent = "Phiếu đã được chọn. Nhấn Ctrl+C hoặc Cmd+C để sao chép.";
  }
});
document.querySelector("#reset").addEventListener("click", () => {
  if (Object.keys(answers).length && !window.confirm("Xóa các lựa chọn đã lưu trên trình duyệt này?")) return;
  answers = {};
  for (const input of form.querySelectorAll('input[type="radio"]')) input.checked = false;
  output.hidden = true;
  sheet.value = "";
  notice.textContent = "Đã xóa lựa chọn.";
  copyState.textContent = "";
  update();
});
update();

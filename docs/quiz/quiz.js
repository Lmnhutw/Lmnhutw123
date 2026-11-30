"use strict";
const bank = [
  {
    "id": 1,
    "group": "Debug",
    "title": "Tính phí giao hàng",
    "prompt": "Giá trị surcharge là bao nhiêu?",
    "code": "int subtotal = 199;\nint rate = 5;\ndecimal surcharge = subtotal * (rate / 100);",
    "options": [
      "9.95",
      "0",
      "9",
      "Không biên dịch vì gán int sang decimal."
    ],
    "correct": "B",
    "explanation": "Hai toán hạng của rate / 100 là int nên phép chia cho ra 0 trước khi gán sang decimal."
  },
  {
    "id": 2,
    "group": "Debug",
    "title": "Truy vấn LINQ chưa chạy",
    "prompt": "Console in gì? Assume items là mảng trong RAM, không bị thay đổi.",
    "code": "int min = 20;\nvar items = new[] { 10, 20, 30 };\nvar query = items.Where(x => x >= min);\nmin = 30;\nConsole.WriteLine(string.Join(\",\", query));",
    "options": [
      "20,30",
      "10,20,30",
      "Chuỗi rỗng",
      "30"
    ],
    "correct": "D",
    "explanation": "Where chạy khi String.Join duyệt query; lambda đọc min hiện tại là 30."
  },
  {
    "id": 3,
    "group": "Debug",
    "title": "Quên await trong khối try",
    "prompt": "Nếu FooAsync trả một Task đã fault, không ném đồng bộ, điều gì xảy ra khi caller await LoadAsync()?",
    "code": "Task<string> LoadAsync()\n{\n    try { return FooAsync(); }\n    catch (HttpRequestException)\n    {\n        return Task.FromResult(\"fallback\");\n    }\n}",
    "options": [
      "Caller nhận HttpRequestException; catch trong LoadAsync không chạy.",
      "Caller nhận fallback vì ngoại lệ nằm bên trong try.",
      "Caller nhận chuỗi rỗng do Task đã kết thúc.",
      "Phương thức không biên dịch nếu không khai báo async."
    ],
    "correct": "A",
    "explanation": "Chỉ trả Task. Ngoại lệ chỉ được quan sát tại await của caller, ngoài try của LoadAsync."
  },
  {
    "id": 4,
    "group": "Debug",
    "title": "Phân trang không ổn định",
    "prompt": "Hai bản ghi có thể trùng CreatedAt. Dữ liệu không đổi giữa các request nhưng thứ tự các bản ghi trùng thời gian không ổn định. Sửa tối thiểu nào giữ thứ tự thời gian và thứ tự trang xác định?",
    "code": "return await db.Orders\n    .OrderByDescending(o => o.CreatedAt)\n    .Skip(offset)\n    .Take(pageSize)\n    .ToListAsync(ct);",
    "options": [
      "Thêm AsNoTracking() trước Skip.",
      "Gọi ToListAsync() ngay sau OrderByDescending rồi Skip trong RAM.",
      "Thêm ThenByDescending(o => o.Id) trước Skip nếu Id là duy nhất.",
      "Thêm OrderByDescending(o => o.Id) tiếp sau OrderByDescending hiện tại."
    ],
    "correct": "C",
    "explanation": "ThenBy thêm khóa phụ duy nhất; OrderBy lại đổi khóa chính, còn materialize/tracking không giải quyết thứ tự hòa."
  },
  {
    "id": 5,
    "group": "Investigate",
    "title": "API chậm sau deploy",
    "prompt": "Bước đầu nào phân biệt cache miss gây tải SQL với truy vấn vốn đã chậm? Không thể rollback ngay.",
    "code": "GET /api/products\np95:           140 ms → 1.6 s\nSQL CPU:          36% → 80%\nCache hit rate:   92% → 35%\nTraffic:          gần như không đổi",
    "options": [
      "Tăng timeout SQL ngay để xác nhận timeout là nguyên nhân.",
      "So sánh trace cache-hit/miss và số lượt gọi + thời gian từng truy vấn SQL trước/sau deploy.",
      "Xóa toàn bộ cache để loại khả năng cache cũ.",
      "Tạo index cho bảng lớn nhất rồi kiểm tra lại p95."
    ],
    "correct": "B",
    "explanation": "Phân loại theo hit/miss và truy vấn từng request cho phép tách tần suất gọi SQL khỏi chi phí mỗi truy vấn."
  },
  {
    "id": 6,
    "group": "Investigate",
    "title": "Cập nhật mất dữ liệu",
    "prompt": "SQL Server ghi nhận cả hai UPDATE thành công, tồn cuối cùng là 9. Bằng chứng nào trực tiếp nhất để xác nhận ứng dụng ghi đè cập nhật đồng thời?",
    "code": "Request A reads: Stock = 10\nRequest B reads: Stock = 10\nRequest A writes: Stock = 9\nRequest B writes: Stock = 9",
    "options": [
      "Log cho thấy hai request cùng chạy trên một instance.",
      "Cả hai SQL command mất khoảng 10 ms.",
      "Tồn sai biến mất khi QA thử gửi request tuần tự.",
      "Trace cùng SKU cho thấy cả hai dựa trên cùng giá trị cũ và UPDATE thứ hai không kiểm tra phiên bản."
    ],
    "correct": "D",
    "explanation": "Liên kết cùng bản ghi, phiên bản/giá trị đã đọc và điều kiện UPDATE loại bỏ các giải thích yếu hơn."
  },
  {
    "id": 7,
    "group": "Investigate",
    "title": "Một DbContext cho hai query",
    "prompt": "Endpoint đôi lúc ném InvalidOperationException: “A second operation was started on this context instance…”; cả hai method dùng cùng scoped DbContext. Thử nghiệm nào kiểm tra giả thuyết sát nhất?",
    "code": "var orders = repo.GetOrdersAsync(ct);\nvar refunds = repo.GetRefundsAsync(ct);\nawait Task.WhenAll(orders, refunds);",
    "options": [
      "Chạy hai query tuần tự bằng await và kiểm tra lỗi có còn xuất hiện với cùng bộ dữ liệu/tải không.",
      "Bỏ CancellationToken cho cả hai query.",
      "Bọc Task.WhenAll trong Task.Run để đổi thread.",
      "Dùng AsNoTracking cho cả hai query."
    ],
    "correct": "A",
    "explanation": "DbContext không hỗ trợ nhiều thao tác đang chạy cùng lúc; tuần tự hóa kiểm tra đúng biến đang nghi vấn."
  },
  {
    "id": 8,
    "group": "Investigate",
    "title": "Ngày báo cáo bị lệch",
    "prompt": "Business dùng giờ Việt Nam (UTC+7) và muốn báo cáo ngày 30/11/2026 theo ngày địa phương. Khoảng UTC nào đúng?",
    "code": "WHERE CreatedAtUtc >= @startUtc\n  AND CreatedAtUtc <  @endUtc",
    "options": [
      "[30/11 00:00, 01/12 00:00) UTC",
      "[30/11 07:00, 01/12 07:00) UTC",
      "[29/11 17:00, 30/11 17:00) UTC",
      "[29/11 00:00, 30/11 00:00) UTC"
    ],
    "correct": "C",
    "explanation": "Lấy hai mốc nửa đêm theo múi giờ nghiệp vụ rồi đổi sang UTC; UTC+7 phải trừ 7 giờ."
  },
  {
    "id": 9,
    "group": "Design",
    "title": "Gửi sự kiện sau commit",
    "prompt": "Yêu cầu: không mất sự kiện nếu process crash ngay sau khi lưu đơn; broker có thể giao lặp. Chọn thiết kế phù hợp nhất.",
    "code": "await db.SaveChangesAsync(ct);\nawait bus.PublishAsync(new OrderCreated(order.Id), ct);",
    "options": [
      "Retry PublishAsync ba lần trong cùng request.",
      "Ghi sự kiện vào log sau SaveChanges; dựa vào log khi support điều tra.",
      "Publish trước rồi mới lưu đơn; consumer đợi vài giây trước khi đọc DB.",
      "Lưu đơn và outbox trong cùng giao dịch DB; worker publish lại khi cần, consumer xử lý lặp an toàn."
    ],
    "correct": "D",
    "explanation": "Outbox lưu ý định gửi bền vững cùng giao dịch; retry có thể sinh bản sao nên consumer cần xử lý lặp."
  },
  {
    "id": 10,
    "group": "Design",
    "title": "Client gửi lại lệnh thanh toán",
    "prompt": "Nhà cung cấp hỗ trợ idempotency key. Client có thể retry khi mất phản hồi, API có nhiều instance. Mục tiêu là không tính tiền hai lần với cùng một yêu cầu.",
    "code": "POST /api/payments\nIdempotency-Key: checkout-42\n{ \"orderId\": 42, \"amount\": 150000 }",
    "options": [
      "Lưu key duy nhất theo phạm vi khách hàng và fingerprint của payload; dùng cùng key ổn định với nhà cung cấp và đối chiếu retry với trạng thái/kết quả đã lưu.",
      "Chỉ kiểm tra order có trạng thái Paid trước khi gọi nhà cung cấp.",
      "Cache key trong RAM tại instance nhận request đầu tiên.",
      "Sinh key mới cho mỗi lần gọi nhà cung cấp để tránh xung đột retry."
    ],
    "correct": "A",
    "explanation": "Kho lưu bền vững và unique key xử lý retry qua nhiều instance; cùng key phía provider xử lý cửa sổ đã charge nhưng chưa nhận/lưu phản hồi."
  },
  {
    "id": 11,
    "group": "Design",
    "title": "Triển khai đổi tên cột",
    "prompt": "Có nhiều phiên bản API chạy đồng thời trong rolling deploy. Cả hai phải đọc/ghi dữ liệu trong lúc rollout. Phương án nào ít rủi ro nhất?",
    "code": "-- Trạng thái cũ\nOrders.CustomerNote\n\n-- Đích muốn chuyển sang\nOrders.DeliveryNote",
    "options": [
      "Đổi tên cột trong migration trước rồi deploy tất cả instance.",
      "Thêm cột mới, triển khai giai đoạn tương thích có đồng bộ đường ghi, backfill/đối chiếu, chuyển đọc rồi chỉ xóa cột cũ khi không còn phiên bản dùng nó.",
      "Cho mỗi phiên bản ghi vào một cột độc lập và xóa cột cũ ngay sau backfill.",
      "Đổi tên cột sau khi instance mới đầu tiên báo healthy."
    ],
    "correct": "B",
    "explanation": "Expand/contract có giai đoạn tương thích, đồng bộ ghi và kiểm chứng dữ liệu trước khi loại schema cũ."
  },
  {
    "id": 12,
    "group": "Design",
    "title": "Kiểm thử lỗi retry",
    "prompt": "Muốn phát hiện một bug: cùng một sự kiện sau khi được gửi lại làm tổng điểm thành viên tăng hai lần. Test nào có giá trị nhất?",
    "code": "Task HandleAsync(PointsAwarded e, CancellationToken ct);\n// Cùng EventId nghĩa là cùng một sự kiện.",
    "options": [
      "Mock handler và assert nó được gọi hai lần.",
      "Gửi hai sự kiện có EventId khác nhau rồi kiểm tra tổng điểm.",
      "Chạy handler thật hai lần với cùng EventId trên cùng kho dữ liệu test, rồi kiểm tra tổng điểm chỉ tăng một lần.",
      "Gọi handler một lần và assert Task hoàn thành."
    ],
    "correct": "C",
    "explanation": "Test đo hành vi quan sát được qua handler và kho dữ liệu, đúng điều kiện cùng EventId lặp lại."
  },
  {
    "id": 13,
    "group": "API",
    "title": "Phản hồi khi tạo tài nguyên",
    "prompt": "Client cần biết URL đọc order mới ngay sau khi tạo thành công. Kết quả nào thể hiện đúng nhất?",
    "code": "POST /api/orders\nGET  /api/orders/{id}",
    "options": [
      "200 OK, không body, không Location.",
      "201 Created, Location: /api/orders/{id}.",
      "204 No Content, không Location.",
      "202 Accepted dù order đã lưu hoàn tất."
    ],
    "correct": "B",
    "explanation": "201 với Location chỉ ra tài nguyên mới tạo."
  },
  {
    "id": 14,
    "group": "API",
    "title": "Request bị hủy",
    "prompt": "Client đóng kết nối khi endpoint đang truy vấn lâu. Cách nào truyền tín hiệu hủy xuống thao tác DB?",
    "code": "app.MapGet(\"/orders\", async (OrdersDb db, CancellationToken ct) =>\n{\n    return await db.Orders.ToListAsync();\n});",
    "options": [
      "Dùng CancellationToken.None trong query.",
      "Bọc query bằng Task.Run mà không truyền token.",
      "Truyền ct vào ToListAsync(ct).",
      "Đổi async thành sync để middleware tự dừng query."
    ],
    "correct": "C",
    "explanation": "CancellationToken của endpoint phản ánh RequestAborted; truy vấn phải nhận token mới có thể hủy hợp tác."
  },
  {
    "id": 15,
    "group": "API",
    "title": "Tương thích hợp đồng",
    "prompt": "Chọn tất cả thay đổi có thể làm hỏng client hiện hữu. Client yêu cầu amount là number, đọc orderId, nhưng bỏ qua trường mới.",
    "code": "// JSON hiện tại\n{ \"orderId\": 42, \"amount\": 150000 }",
    "options": [
      "Đổi orderId thành id và không giữ tên cũ.",
      "Thêm trường currency mà vẫn giữ các trường cũ.",
      "Đổi amount từ số thành chuỗi.",
      "Đảo thứ tự các thuộc tính JSON."
    ],
    "correct": "AC",
    "explanation": "Mất trường được client đọc hoặc đổi kiểu đều phá hợp đồng đã mô tả."
  },
  {
    "id": 16,
    "group": "API",
    "title": "Cập nhật với ETag",
    "prompt": "Client gửi If-Match với phiên bản cũ. Dữ liệu hiện tại không được ghi đè. Trả mã nào đúng với precondition HTTP thất bại?",
    "code": "PUT /api/orders/42\nIf-Match: \"v4\"\n\nETag hiện tại: \"v5\"",
    "options": [
      "400",
      "404",
      "409",
      "412"
    ],
    "correct": "D",
    "explanation": "If-Match không thỏa điều kiện trả 412 Precondition Failed."
  },
  {
    "id": 17,
    "group": "SQL/EF Core",
    "title": "Đếm khách không có đơn",
    "prompt": "Muốn giữ mọi khách hàng, COUNT phải trả 0 nếu không có đơn phù hợp. OrderId là khóa chính. Chọn biểu thức đếm.",
    "code": "SELECT c.Id, /* count */\nFROM Customers c\nLEFT JOIN Orders o ON o.CustomerId = c.Id\nGROUP BY c.Id;",
    "options": [
      "COUNT(*)",
      "COUNT(o.OrderId)",
      "COUNT(c.Id)",
      "COUNT(COALESCE(o.OrderId, 0))"
    ],
    "correct": "B",
    "explanation": "COUNT(cột) bỏ NULL; dòng đệm của LEFT JOIN không có OrderId."
  },
  {
    "id": 18,
    "group": "SQL/EF Core",
    "title": "Tối ưu truy vấn chỉ đọc",
    "prompt": "Chọn tất cả thay đổi phù hợp khi API chỉ cần Id/Name của tối đa 20 sản phẩm, không chỉnh DB và thứ tự phải xác định.",
    "code": "var products = await db.Products.ToListAsync(ct);\nreturn products.Select(p => new { p.Id, p.Name }).Take(20);",
    "options": [
      "Đưa Select chỉ lấy Id và Name lên trước ToListAsync.",
      "Sắp xếp theo Id và Take(20) trước ToListAsync.",
      "Include(p => p.Orders) để tránh thiếu dữ liệu.",
      "Giữ ToListAsync đầu tiên rồi đưa phần còn lại vào Task.Run."
    ],
    "correct": "AB",
    "explanation": "Projection giảm cột tải; ORDER BY và giới hạn phía DB giảm dòng tải và xác định tập kết quả."
  },
  {
    "id": 19,
    "group": "SQL/EF Core",
    "title": "Điều kiện trên cột ngày",
    "prompt": "Có index CreatedAtUtc. Query nào đúng về ngày UTC và cho phép SQL Server cân nhắc index seek trực tiếp theo khoảng?",
    "code": "-- Tìm mọi dòng của ngày UTC 2026-11-30.\n-- CreatedAtUtc là datetime2, không NULL.",
    "options": [
      "WHERE FORMAT(CreatedAtUtc, 'yyyy-MM-dd') = '2026-11-30'",
      "WHERE DATEDIFF(day, CreatedAtUtc, @startUtc) = 0",
      "WHERE CreatedAtUtc >= @startUtc AND CreatedAtUtc < @nextDayUtc",
      "WHERE DAY(CreatedAtUtc) = 30"
    ],
    "correct": "C",
    "explanation": "Khoảng nửa mở theo cột nguyên bản đúng ngày và không áp hàm lên cột index."
  },
  {
    "id": 20,
    "group": "SQL/EF Core",
    "title": "Xung đột phiên bản",
    "prompt": "Hai request đọc cùng phiên bản rồi lưu lần lượt. RowVersion đã được cấu hình làm concurrency token và DB tự đổi sau lần ghi đầu. Lần lưu thứ hai gặp gì?",
    "code": "modelBuilder.Entity<Order>()\n    .Property(o => o.RowVersion)\n    .IsRowVersion();\nawait db.SaveChangesAsync(ct);",
    "options": [
      "EF tự merge mọi thuộc tính.",
      "DbUpdateConcurrencyException nếu UPDATE không còn khớp phiên bản.",
      "Order thứ hai được insert thành dòng mới.",
      "EF tự retry và ghi đè bản mới."
    ],
    "correct": "B",
    "explanation": "Câu UPDATE kiểm phiên bản gốc; nếu không còn dòng khớp thì EF báo concurrency exception."
  },
  {
    "id": 21,
    "group": "Testing",
    "title": "Biên thời gian",
    "prompt": "Chọn tất cả timestamp kiểm đúng hai biên của khoảng nửa mở. Độ chính xác dữ liệu là 1 giây.",
    "code": "bool Included(DateTime t) => t >= start && t < end;",
    "options": [
      "Đúng start: phải được nhận.",
      "Một giờ sau start: phải được nhận.",
      "Đúng end: phải bị loại.",
      "Một ngày sau end: phải bị loại."
    ],
    "correct": "AC",
    "explanation": "Hai giá trị đúng tại điểm chuyển trạng thái kiểm tra trực tiếp toán tử ở đầu và cuối khoảng."
  },
  {
    "id": 22,
    "group": "Testing",
    "title": "Test thỉnh thoảng fail lúc nửa đêm",
    "prompt": "Unit test cần lặp lại được, kể cả chạy lúc đổi ngày. Sửa gì tốt nhất?",
    "code": "bool IsExpired(DateTime expiresAtUtc)\n    => DateTime.UtcNow >= expiresAtUtc;",
    "options": [
      "Đọc thời điểm qua TimeProvider và truyền đồng hồ cố định trong test.",
      "Thêm Thread.Sleep vào test.",
      "Đổi sang DateTime.Now để test giống giờ máy.",
      "Bỏ test ca expiresAt bằng thời điểm hiện tại."
    ],
    "correct": "A",
    "explanation": "Đồng hồ đưa vào được cho phép kiểm thời điểm chính xác và lặp lại."
  },
  {
    "id": 23,
    "group": "Testing",
    "title": "Test lớp truy vấn EF",
    "prompt": "Query dùng collation SQL Server và giao dịch thật. Muốn lấy tín hiệu sát production nhất cho hai hành vi đó, chọn môi trường nào?",
    "code": "await using var tx = await db.Database.BeginTransactionAsync(ct);\nvar x = await db.Products.SingleAsync(p => p.Code == code, ct);",
    "options": [
      "Mock IQueryable bằng một List rồi chạy LINQ.",
      "EF Core InMemory với cùng tên DB.",
      "SQLite in-memory dù collation khác SQL Server.",
      "SQL Server test riêng với schema và collation tương đương production."
    ],
    "correct": "D",
    "explanation": "Cùng engine và cấu hình cần kiểm chứng mới kiểm được hành vi database phụ thuộc provider."
  },
  {
    "id": 24,
    "group": "Testing",
    "title": "Phân biệt timeout và hủy từ caller",
    "prompt": "Muốn kiểm cách service xử lý caller cancellation, không dựa vào thời gian ngẫu nhiên. Test nào phù hợp nhất?",
    "code": "Task<Order> GetOrderAsync(int id, CancellationToken ct);",
    "options": [
      "Đặt timeout 1 ms trên máy CI.",
      "Chạy request thật lúc mạng đang chậm.",
      "Dùng fake báo lúc bắt đầu, chủ động cancel token rồi assert service quan sát hủy.",
      "Assert rằng method trả về một Task khác null."
    ],
    "correct": "C",
    "explanation": "Chờ tín hiệu bắt đầu rồi hủy có kiểm soát, tránh phụ thuộc thời gian hoặc mạng."
  }
];
const GROUPS = ["Debug", "Investigate", "Design", "API", "SQL/EF Core", "Testing"];
const SIZE = GROUPS.length * 2;
const letters = "ABCD";
const KEY = "warehouse-dotnet-quiz-v2";
const byId = new Map(bank.map(q => [q.id, q]));
const $ = id => document.querySelector(id);
const form = $("#quiz"), root = $("#questions"), result = $("#result");
const sheet = $("#answer-sheet"), notice = $("#notice"), copyState = $("#copy-state");
const submit = form.querySelector('button[type="submit"]');
const make = (tag, text) => {
  const el = document.createElement(tag);
  if (text !== undefined) el.textContent = text;
  return el;
};
function shuffle(items) {
  const next = [...items];
  for (let i = next.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [next[i], next[j]] = [next[j], next[i]];
  }
  return next;
}
function newAttempt(previous = []) {
  const next = GROUPS.flatMap(group => {
    const pool = bank.filter(q => q.group === group);
    const multi = pool.filter(q => q.correct.length > 1);
    const single = shuffle(pool.filter(q => q.correct.length === 1));
    return multi.length ? [shuffle(multi)[0], single[0]] : single.slice(0, 2);
  }).map(q => ({id:q.id, order:shuffle([...letters]).join("")}));
  // A fresh attempt never has exactly the same set of questions as the previous one.
  const previousIds = new Set(previous.map(row => row.id));
  if (next.every(row => previousIds.has(row.id))) {
    const substitute = bank.find(q => q.group === GROUPS[0] && !previousIds.has(q.id));
    next[0] = {id:substitute.id, order:shuffle([...letters]).join("")};
  }
  return { rows: shuffle(next), answers: {}, graded: false };
}
function loadAttempt() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || "null");
    if (!saved || !Array.isArray(saved.rows) || saved.rows.length !== SIZE ||
        new Set(saved.rows.map(row => row.id)).size !== SIZE ||
        !saved.rows.every(row => byId.has(row.id) && /^[A-D]{4}$/.test(row.order) && new Set(row.order).size === 4) ||
        !GROUPS.every(g => saved.rows.filter(row => byId.get(row.id).group === g).length === 2)) return newAttempt();
    const answers = {};
    for (const {id} of saved.rows) {
      const choice = saved.answers?.[id];
      if (typeof choice === "string" && /^[A-D]{1,4}$/.test(choice) && new Set(choice).size === choice.length &&
          (byId.get(id).correct.length > 1 || choice.length === 1)) answers[id] = [...choice].sort().join("");
    }
    return { rows:saved.rows, answers, graded:saved.graded === true && Object.keys(answers).length === SIZE };
  } catch { return newAttempt(); }
}
let attempt = loadAttempt(), cards;
function update() {
  try { localStorage.setItem(KEY, JSON.stringify(attempt)); } catch {}
  const count = Object.keys(attempt.answers).length;
  $("#progress").max = SIZE;
  $("#progress").value = count;
  $("#progress-label").textContent = count + "/" + SIZE + " câu đã trả lời";
}
function render() {
  root.replaceChildren();
  cards = new Map();
  for (const [i,row] of attempt.rows.entries()) {
    const q = byId.get(row.id), multi = q.correct.length > 1;
    const card = make("fieldset"), legend = make("legend");
    card.id = "question-" + row.id;
    const badge = make("span", q.group);
    badge.className = "group";
    legend.append(badge, make("span", (i+1) + ". " + q.title));
    const pre = make("pre");
    pre.append(make("code", q.code));
    const type = make("p", multi ? "Có nhiều đáp án đúng: chọn tất cả đáp án phù hợp." : "Chọn một đáp án.");
    type.className = "type-note";
    card.append(legend, make("p", q.prompt), pre, type);
    const inputs = [...row.order].map((letter,j) => {
      const label = make("label"), input = make("input");
      label.className = "option";
      input.type = multi ? "checkbox" : "radio";
      input.name = "q" + q.id;
      input.value = letter;
      input.checked = (attempt.answers[q.id] || "").includes(letter);
      input.disabled = attempt.graded;
      label.append(input, make("strong", letters[j] + "."), make("span", q.options[letters.indexOf(letter)]));
      card.append(label);
      return input;
    });
    const feedback = make("p");
    feedback.className = "feedback";
    feedback.hidden = true;
    card.append(feedback);
    root.append(card);
    cards.set(q.id, {card, inputs, feedback});
  }
  result.hidden = !attempt.graded;
  submit.disabled = attempt.graded;
  if (!attempt.graded) sheet.value = "";
  if (attempt.graded) showGrade(false);
  update();
}
function showGrade(focus) {
  const stats = Object.fromEntries(GROUPS.map(g => [g,0]));
  let correct = 0;
  const exportLines = [];
  const display = (row, choices) => [...row.order].flatMap((x,j) => choices.includes(x) ? [letters[j]] : []).join(", ");
  for (const [i,row] of attempt.rows.entries()) {
    const q = byId.get(row.id), chosen = attempt.answers[q.id], answer = q.correct;
    const pass = chosen === answer;
    if (pass) { correct++; stats[q.group]++; }
    const {card, inputs, feedback} = cards.get(q.id);
    inputs.forEach(input => { input.disabled = true; });
    card.dataset.grade = pass ? "right" : "wrong";
    feedback.replaceChildren(make("strong", pass ? "Đúng. " : "Sai. "), document.createTextNode(
      "Anh chọn " + display(row, chosen) + " · Đáp án " + display(row, answer) + ". " + q.explanation));
    feedback.hidden = false;
    exportLines.push((i+1) + ". " + q.title + " (#" + q.id + ") · Chọn " + display(row, chosen) + " · " + (pass ? "Đúng" : "Sai"));
  }
  $("#grade").textContent = "Kết quả: " + correct + "/" + SIZE;
  $("#breakdown").textContent = GROUPS.map(g => g + " " + stats[g] + "/2").join(" · ");
  sheet.value = ".NET Backend Quiz v2 — " + correct + "/" + SIZE + "\n" +
    $("#breakdown").textContent + "\n" + exportLines.join("\n");
  result.hidden = false;
  submit.disabled = true;
  if (focus) $("#grade").focus();
}
form.addEventListener("change", event => {
  if (attempt.graded) return;
  const id = Number(event.target.name?.slice(1));
  const entry = cards.get(id);
  if (!entry) return;
  const selected = entry.inputs.filter(x => x.checked).map(x => x.value).sort().join("");
  if (selected) attempt.answers[id] = selected;
  else delete attempt.answers[id];
  notice.textContent = "";
  update();
});
form.addEventListener("submit", event => {
  event.preventDefault();
  if (attempt.graded) return;
  const missing = attempt.rows.find(row => !attempt.answers[row.id]);
  if (missing) {
    notice.textContent = "Còn " + (SIZE - Object.keys(attempt.answers).length) + " câu chưa trả lời.";
    cards.get(missing.id).inputs[0].focus();
    return;
  }
  notice.textContent = "";
  attempt.graded = true;
  update();
  showGrade(true);
});
$("#copy").addEventListener("click", async () => {
  try { await navigator.clipboard.writeText(sheet.value); copyState.textContent = "Đã sao chép."; }
  catch { sheet.select(); copyState.textContent = "Phiếu đã được chọn. Nhấn Ctrl+C hoặc Cmd+C."; }
});
$("#reset").addEventListener("click", () => {
  if (Object.keys(attempt.answers).length && !window.confirm("Tạo đề mới sẽ thay bài hiện tại trên trình duyệt này. Tiếp tục?")) return;
  attempt = newAttempt(attempt.rows);
  notice.textContent = "";
  copyState.textContent = "";
  render();
  cards.get(attempt.rows[0].id).inputs[0].focus();
});
render();

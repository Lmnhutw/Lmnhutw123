"use strict";
const bank = [
  {
    "id": 1,
    "group": "Debug",
    "title": "Tính phụ phí theo tỷ lệ phần trăm",
    "prompt": "Đoạn code dưới đây tính phụ phí 5% cho số tiền 199.\n\nSau khi chạy, biến surcharge có giá trị bao nhiêu?",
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
    "title": "Thay đổi điều kiện sau khi tạo truy vấn LINQ",
    "prompt": "Đoạn code in ra gì? items là mảng trong bộ nhớ và không thay đổi trong lúc chạy.",
    "code": "int min = 20;\nvar items = new[] { 10, 20, 30 };\nvar query = items.Where(x => x >= min);\nmin = 30;\nConsole.WriteLine(string.Join(\",\", query));",
    "options": [
      "20,30",
      "10,20,30",
      "Chuỗi rỗng",
      "30"
    ],
    "correct": "D",
    "explanation": "LINQ chưa lọc khi tạo query. Khi string.Join duyệt kết quả, lambda mới đọc giá trị min lúc đó là 30."
  },
  {
    "id": 3,
    "group": "Debug",
    "title": "Bắt exception khi gọi phương thức async",
    "prompt": "Giả sử FooAsync() trả về một Task đã thất bại với HttpRequestException. Lời gọi FooAsync() không ném exception ngay.\n\nKhi gọi await LoadAsync(), đoạn catch bên dưới có bắt được exception đó không?",
    "code": "Task<string> LoadAsync()\n{\n    try { return FooAsync(); }\n    catch (HttpRequestException)\n    {\n        return Task.FromResult(\"fallback\");\n    }\n}",
    "options": [
      "Caller nhận HttpRequestException; catch trong LoadAsync không chạy.",
      "Caller nhận fallback vì ngoại lệ nằm bên trong try.",
      "Caller nhận chuỗi rỗng do Task đã kết thúc.",
      "Phương thức không biên dịch nếu không khai báo async."
    ],
    "correct": "A",
    "explanation": "LoadAsync() chỉ trả Task, không await bên trong khối try. Ngoại lệ được ném ở chỗ code gọi await LoadAsync()."
  },
  {
    "id": 4,
    "group": "Debug",
    "title": "Thứ tự phân trang khi đơn hàng trùng thời điểm",
    "prompt": "Hai đơn có thể trùng CreatedAt. Dữ liệu không đổi giữa các request, nhưng các đơn trùng thời gian xuất hiện không nhất quán giữa các trang. Cách sửa nhỏ nhất để vẫn ưu tiên thời gian mới nhất là gì?",
    "code": "return await db.Orders\n    .OrderByDescending(o => o.CreatedAt)\n    .Skip(offset)\n    .Take(pageSize)\n    .ToListAsync(ct);",
    "options": [
      "Thêm AsNoTracking() trước Skip.",
      "Gọi ToListAsync() ngay sau OrderByDescending rồi Skip trong RAM.",
      "Thêm ThenByDescending(o => o.Id) trước Skip nếu Id là duy nhất.",
      "Thêm OrderByDescending(o => o.Id) tiếp sau OrderByDescending hiện tại."
    ],
    "correct": "C",
    "explanation": "ThenBy thêm tiêu chí sắp xếp khi hai đơn có cùng thời gian. OrderBy lần nữa thay đổi tiêu chí chính; lấy dữ liệu về bộ nhớ không tự giải quyết thứ tự."
  },
  {
    "id": 5,
    "group": "Investigate",
    "title": "Điều tra API chậm sau khi deploy",
    "prompt": "Sau deploy, API chậm hơn: p95 (mốc mà 95% request hoàn tất trong thời gian đó hoặc nhanh hơn) tăng, cache hit rate giảm, còn traffic gần như không đổi. Hiện chưa thể rollback.\n\nNên so dữ liệu nào để biết app gọi SQL nhiều hơn vì cache miss hay từng query SQL chạy lâu hơn?",
    "code": "GET /api/products\np95:           140 ms → 1.6 s\nSQL CPU:          36% → 80%\nCache hit rate:   92% → 35%\nTraffic:          gần như không đổi",
    "options": [
      "Tăng timeout SQL ngay để xác nhận timeout là nguyên nhân.",
      "So sánh trace cache-hit/miss và số lượt gọi + thời gian từng truy vấn SQL trước/sau deploy.",
      "Xóa toàn bộ cache để loại khả năng cache cũ.",
      "Tạo index cho bảng lớn nhất rồi kiểm tra lại p95."
    ],
    "correct": "B",
    "explanation": "Dùng trace để so số lần gọi SQL và thời gian mỗi query, tách riêng request có cache hit và cache miss."
  },
  {
    "id": 6,
    "group": "Investigate",
    "title": "Hai request cùng trừ tồn kho",
    "prompt": "Cả hai lệnh UPDATE đều thành công nhưng tồn kho chỉ giảm một đơn vị. Bằng chứng nào trực tiếp nhất để xác nhận một lần cập nhật đã ghi đè lần kia?",
    "code": "Request A reads: Stock = 10\nRequest B reads: Stock = 10\nRequest A writes: Stock = 9\nRequest B writes: Stock = 9",
    "options": [
      "Log cho thấy hai request cùng chạy trên một instance.",
      "Cả hai SQL command mất khoảng 10 ms.",
      "Tồn sai biến mất khi QA thử gửi request tuần tự.",
      "Trace cùng SKU cho thấy cả hai dựa trên cùng giá trị cũ và UPDATE thứ hai không kiểm tra phiên bản."
    ],
    "correct": "D",
    "explanation": "Cần nối hai request với cùng SKU, cùng giá trị tồn kho đã đọc và kiểm tra lệnh UPDATE sau có dựa trên dữ liệu cũ mà không phát hiện xung đột hay không."
  },
  {
    "id": 7,
    "group": "Investigate",
    "title": "Hai query chạy trên cùng DbContext",
    "prompt": "Endpoint đôi lúc báo A second operation was started on this context instance…. Hai phương thức bên dưới dùng chung một DbContext. Thử nghiệm nào kiểm tra trực tiếp nghi vấn hai query chạy chồng nhau?",
    "code": "var orders = repo.GetOrdersAsync(ct);\nvar refunds = repo.GetRefundsAsync(ct);\nawait Task.WhenAll(orders, refunds);",
    "options": [
      "Chạy hai query tuần tự bằng await và kiểm tra lỗi có còn xuất hiện với cùng bộ dữ liệu/tải không.",
      "Bỏ CancellationToken cho cả hai query.",
      "Bọc Task.WhenAll trong Task.Run để đổi thread.",
      "Dùng AsNoTracking cho cả hai query."
    ],
    "correct": "A",
    "explanation": "DbContext không hỗ trợ hai thao tác đang chạy cùng lúc trên một instance. Chờ query thứ nhất xong rồi chạy query thứ hai để kiểm tra nghi vấn."
  },
  {
    "id": 8,
    "group": "Investigate",
    "title": "Đổi ngày báo cáo từ giờ Việt Nam sang UTC",
    "prompt": "Báo cáo cần lấy toàn bộ ngày 30/11/2026 theo giờ Việt Nam (UTC+7). Lấy từ 00:00 ngày 30/11 và không lấy đúng 00:00 ngày 01/12.\n\nDB lưu UTC. Cặp giờ UTC nào cần truyền vào @startUtc và @endUtc?",
    "code": "WHERE CreatedAtUtc >= @startUtc\n  AND CreatedAtUtc <  @endUtc",
    "options": [
      "[30/11 00:00, 01/12 00:00) UTC",
      "[30/11 07:00, 01/12 07:00) UTC",
      "[29/11 17:00, 30/11 17:00) UTC",
      "[29/11 00:00, 30/11 00:00) UTC"
    ],
    "correct": "C",
    "explanation": "Lấy hai mốc nửa đêm theo múi giờ nghiệp vụ rồi đổi sang UTC; UTC+7 phải trừ 7 giờ.",
    "codeLabel": "Điều kiện lọc"
  },
  {
    "id": 9,
    "group": "Design",
    "title": "Ứng dụng dừng giữa lúc lưu đơn và gửi event",
    "prompt": "API lưu đơn vào DB rồi gửi event OrderCreated. Ứng dụng có thể dừng giữa hai bước. Khi gửi lại, phía nhận cũng có thể nhận cùng một event nhiều lần.\n\nChọn thiết kế vừa không bỏ sót event, vừa tránh xử lý event trùng.",
    "code": "await db.SaveChangesAsync(ct);\nawait bus.PublishAsync(new OrderCreated(order.Id), ct);",
    "options": [
      "Retry PublishAsync ba lần trong cùng request.",
      "Ghi sự kiện vào log sau SaveChanges; dựa vào log khi support điều tra.",
      "Publish trước rồi mới lưu đơn; consumer đợi vài giây trước khi đọc DB.",
      "Lưu đơn và event chờ gửi trong cùng transaction (outbox). Worker gửi event, còn phía nhận chống xử lý trùng."
    ],
    "correct": "D",
    "explanation": "Outbox là nơi lưu event chờ gửi. Vì event được lưu cùng đơn trong một transaction, worker vẫn tìm thấy nó sau khi ứng dụng khởi động lại. Nếu event được gửi lại, phía nhận không được áp dụng thay đổi lần nữa."
  },
  {
    "id": 10,
    "group": "Design",
    "title": "Client gửi lại yêu cầu thanh toán",
    "prompt": "Client có thể gửi lại cùng lệnh khi không nhận được phản hồi. API có nhiều instance và cổng thanh toán hỗ trợ Idempotency-Key để nhận ra yêu cầu lặp. Làm sao tránh tính tiền hai lần?",
    "code": "POST /api/payments\nIdempotency-Key: checkout-42\n{ \"orderId\": 42, \"amount\": 150000 }",
    "options": [
      "Lưu key duy nhất theo khách hàng, kèm thông tin để nhận ra nội dung khác. Khi thử lại, dùng cùng key với cổng thanh toán và đối chiếu trạng thái hoặc kết quả đã lưu.",
      "Chỉ kiểm tra order có trạng thái Paid trước khi gọi nhà cung cấp.",
      "Cache key trong RAM tại instance nhận request đầu tiên.",
      "Sinh key mới cho mỗi lần gọi nhà cung cấp để tránh xung đột retry."
    ],
    "correct": "A",
    "explanation": "Các instance dùng chung nơi lưu key. Dùng cùng key với cổng thanh toán còn xử lý được ca đã tính tiền nhưng API chưa nhận hoặc chưa lưu được phản hồi."
  },
  {
    "id": 11,
    "group": "Design",
    "title": "Đổi tên cột khi API cũ và mới cùng chạy",
    "prompt": "Khi rolling deploy, một số instance vẫn chạy API bản cũ trong lúc các instance khác đã chạy bản mới. Cả hai bản đều đọc và ghi cùng một DB.\n\nNên đổi tên cột theo trình tự nào để không làm hỏng bản cũ giữa chừng?",
    "code": "-- Trạng thái cũ\nOrders.CustomerNote\n\n-- Đích muốn chuyển sang\nOrders.DeliveryNote",
    "options": [
      "Đổi tên cột trong migration trước rồi deploy tất cả instance.",
      "Thêm cột mới, đồng bộ dữ liệu khi ghi và điền dữ liệu cũ sang cột mới (backfill). Kiểm tra dữ liệu trước khi chuyển đọc; chỉ xóa cột cũ khi không còn bản nào dùng.",
      "Cho mỗi phiên bản ghi vào một cột độc lập và xóa cột cũ ngay sau backfill.",
      "Đổi tên cột sau khi instance mới đầu tiên báo healthy."
    ],
    "correct": "B",
    "explanation": "Giữ cả hai cột trong giai đoạn chuyển tiếp để phiên bản cũ và mới đều đọc được dữ liệu đúng."
  },
  {
    "id": 12,
    "group": "Design",
    "title": "Kiểm thử khi nhận lại event cộng điểm",
    "prompt": "Cùng một event được gửi lại và làm điểm thành viên tăng hai lần. Test nào phát hiện trực tiếp lỗi này?",
    "code": "Task HandleAsync(PointsAwarded e, CancellationToken ct);\n// Cùng EventId nghĩa là cùng một sự kiện.",
    "options": [
      "Mock handler và assert nó được gọi hai lần.",
      "Gửi hai sự kiện có EventId khác nhau rồi kiểm tra tổng điểm.",
      "Chạy handler thật hai lần với cùng EventId trên cùng kho dữ liệu test, rồi kiểm tra tổng điểm chỉ tăng một lần.",
      "Gọi handler một lần và assert Task hoàn thành."
    ],
    "correct": "C",
    "explanation": "Gửi lại cùng EventId rồi đọc tổng điểm thực tế. Handler được gọi hai lần không có nghĩa điểm phải tăng hai lần."
  },
  {
    "id": 13,
    "group": "API",
    "title": "Phản hồi API sau khi tạo đơn hàng",
    "prompt": "API đã tạo đơn hàng thành công. Client muốn biết URL để đọc đúng đơn mới. Phản hồi nào phù hợp nhất?",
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
    "title": "Hủy query DB khi client ngắt kết nối",
    "prompt": "Client đóng kết nối khi endpoint đang truy vấn lâu. Cách nào truyền tín hiệu hủy xuống thao tác DB?",
    "code": "app.MapGet(\"/orders\", async (OrdersDb db, CancellationToken ct) =>\n{\n    return await db.Orders.ToListAsync();\n});",
    "options": [
      "Dùng CancellationToken.None trong query.",
      "Bọc query bằng Task.Run mà không truyền token.",
      "Truyền ct vào ToListAsync(ct).",
      "Đổi async thành sync để middleware tự dừng query."
    ],
    "correct": "C",
    "explanation": "Trong Minimal API, tham số CancellationToken nhận tín hiệu từ RequestAborted. Truyền nó cho EF Core để thao tác DB có thể phản ứng với tín hiệu hủy."
  },
  {
    "id": 15,
    "group": "API",
    "title": "Đổi JSON mà không làm lỗi client cũ",
    "prompt": "Client cũ cần trường orderId và đọc amount dưới dạng số. Client bỏ qua trường mới và không dựa vào thứ tự các trường JSON.\n\nChọn hai thay đổi khiến client cũ không đọc được dữ liệu như trước.",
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
    "title": "Cập nhật đơn hàng với ETag cũ",
    "prompt": "Client gửi If-Match để chỉ cập nhật khi ETag (mã phiên bản) còn khớp. ETag gửi lên đã cũ. HTTP status nào diễn đạt đúng lỗi này?",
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
    "title": "Đếm số đơn của từng khách hàng",
    "prompt": "Query phải trả một dòng cho mỗi khách hàng. Ai chưa có đơn vẫn xuất hiện, với số đơn bằng 0. o.OrderId là khóa chính của đơn hàng.\n\nThay /* count */ trong SELECT bằng biểu thức nào?",
    "code": "SELECT c.Id, /* count */\nFROM Customers c\nLEFT JOIN Orders o ON o.CustomerId = c.Id\nGROUP BY c.Id;",
    "options": [
      "COUNT(*)",
      "COUNT(o.OrderId)",
      "COUNT(c.Id)",
      "COUNT(COALESCE(o.OrderId, 0))"
    ],
    "correct": "B",
    "explanation": "LEFT JOIN vẫn tạo một dòng cho khách chưa có đơn. o.OrderId của dòng đó là NULL, nên COUNT(o.OrderId) không đếm dòng này."
  },
  {
    "id": 18,
    "group": "SQL/EF Core",
    "title": "Lấy 20 sản phẩm với đúng hai cột cần dùng",
    "prompt": "API chỉ cần Id và Name của tối đa 20 sản phẩm, theo một thứ tự ổn định. Code hiện tại tải toàn bộ sản phẩm rồi mới xử lý.\n\nChọn hai thay đổi để DB chỉ trả đúng các cột và số dòng cần thiết.",
    "code": "var products = await db.Products.ToListAsync(ct);\nreturn products.Select(p => new { p.Id, p.Name }).Take(20);",
    "options": [
      "Đưa Select chỉ lấy Id và Name lên trước ToListAsync.",
      "Sắp xếp theo Id và Take(20) trước ToListAsync.",
      "Include(p => p.Orders) để tránh thiếu dữ liệu.",
      "Giữ ToListAsync đầu tiên rồi đưa phần còn lại vào Task.Run."
    ],
    "correct": "AB",
    "explanation": "Select trước ToListAsync giới hạn cột DB trả về. OrderBy và Take trước ToListAsync xác định thứ tự và giới hạn số dòng ngay tại DB.",
    "codeLabel": "Code hiện tại"
  },
  {
    "id": 19,
    "group": "SQL/EF Core",
    "title": "Lọc một ngày UTC trên cột có index",
    "prompt": "Cần lọc đúng một ngày UTC và dùng điều kiện theo khoảng trực tiếp trên cột CreatedAtUtc có index, không gọi hàm trên cột. Chọn câu SQL đáp ứng cả hai.",
    "code": "-- Cột CreatedAtUtc là datetime2.\n-- @startUtc   = 2026-11-30 00:00 UTC\n-- @nextDayUtc = 2026-12-01 00:00 UTC",
    "options": [
      "WHERE FORMAT(CreatedAtUtc, 'yyyy-MM-dd') = '2026-11-30'",
      "WHERE DATEDIFF(day, CreatedAtUtc, @startUtc) = 0",
      "WHERE CreatedAtUtc >= @startUtc AND CreatedAtUtc < @nextDayUtc",
      "WHERE DAY(CreatedAtUtc) = 30"
    ],
    "correct": "C",
    "explanation": "So trực tiếp cột với hai mốc giúp SQL Server có thể dùng index seek. Dòng đúng mốc đầu được lấy; dòng đúng mốc cuối thuộc ngày hôm sau."
  },
  {
    "id": 20,
    "group": "SQL/EF Core",
    "title": "Hai request cùng sửa một phiên bản đơn hàng",
    "prompt": "Hai request đọc cùng một đơn, cùng thấy một giá trị RowVersion. Request đầu lưu thành công, làm DB đổi RowVersion. Request thứ hai vẫn giữ giá trị cũ.\n\nEF Core làm gì khi request thứ hai gọi SaveChangesAsync()?",
    "code": "modelBuilder.Entity<Order>()\n    .Property(o => o.RowVersion)\n    .IsRowVersion();\nawait db.SaveChangesAsync(ct);",
    "options": [
      "EF tự merge mọi thuộc tính.",
      "DbUpdateConcurrencyException nếu UPDATE không còn khớp phiên bản.",
      "Order thứ hai được insert thành dòng mới.",
      "EF tự retry và ghi đè bản mới."
    ],
    "correct": "B",
    "explanation": "EF đưa phiên bản đã đọc vào điều kiện UPDATE. Nếu không còn dòng nào khớp, EF báo DbUpdateConcurrencyException."
  },
  {
    "id": 21,
    "group": "Testing",
    "title": "Kiểm thử mốc đầu và mốc cuối của khoảng thời gian",
    "prompt": "Quy tắc đúng: lấy cả bản ghi đúng mốc start, nhưng không lấy bản ghi đúng mốc end.\n\nBên dưới là code gốc và hai thay đổi sai có thể xảy ra riêng lẻ. Chọn hai thời điểm cần đưa vào test để phát hiện cả hai lỗi.",
    "code": "bool Included(DateTime t) => t >= start && t < end;",
    "options": [
      "Đúng start: phải được nhận.",
      "Một giây sau start, vẫn nằm trước end.",
      "Đúng end: phải bị loại.",
      "Một giây sau end."
    ],
    "correct": "AC",
    "explanation": "Chỉ giá trị đúng bằng mỗi mốc cho kết quả khác nhau khi đổi toán tử theo cách đề nêu.",
    "codeLabel": "Before · Code gốc đúng",
    "codeAfterLabel": "After · Hai thay đổi sai, xét riêng từng thay đổi",
    "codeAfter": "// Lỗi 1: Chỉ đổi điều kiện ở mốc đầu\nbool Included(DateTime t) => t > start && t < end;\n\n// Lỗi 2: Chỉ đổi điều kiện ở mốc cuối\nbool Included(DateTime t) => t >= start && t <= end;"
  },
  {
    "id": 22,
    "group": "Testing",
    "title": "Kiểm thử đúng thời điểm hết hạn",
    "prompt": "Hàm bên dưới coi dữ liệu là hết hạn khi giờ hiện tại bằng hoặc muộn hơn expiresAtUtc. Cần kiểm đúng trường hợp hai mốc bằng nhau, bất kể test chạy lúc mấy giờ.\n\nNên sửa code hiện tại thế nào để test tự đặt được giờ?",
    "code": "bool IsExpired(DateTime expiresAtUtc)\n    => DateTime.UtcNow >= expiresAtUtc;",
    "options": [
      "Đọc thời điểm qua TimeProvider và truyền đồng hồ cố định trong test.",
      "Thêm Thread.Sleep vào test.",
      "Đổi sang DateTime.Now để test giống giờ máy.",
      "Bỏ test ca expiresAt bằng thời điểm hiện tại."
    ],
    "correct": "A",
    "explanation": "Cho code lấy giờ qua TimeProvider để test có thể đặt giờ đúng mốc, thay vì phụ thuộc DateTime.UtcNow của máy.",
    "codeLabel": "Code hiện tại"
  },
  {
    "id": 23,
    "group": "Testing",
    "title": "Kiểm thử collation và transaction trên SQL Server",
    "prompt": "Cần kiểm SQL Server so sánh chuỗi theo đúng collation (quy tắc so sánh chuỗi) và chạy transaction thật. Môi trường test nào sát nhất?",
    "code": "await using var tx = await db.Database.BeginTransactionAsync(ct);\nvar x = await db.Products.SingleAsync(p => p.Code == code, ct);",
    "options": [
      "Mock IQueryable bằng một List rồi chạy LINQ.",
      "EF Core InMemory với cùng tên DB.",
      "SQLite in-memory dù collation khác SQL Server.",
      "SQL Server test riêng với schema và collation tương đương production."
    ],
    "correct": "D",
    "explanation": "Dùng SQL Server test với cùng schema và collation để kiểm hành vi thật. LINQ trong bộ nhớ hoặc SQLite không xác nhận được hai hành vi này."
  },
  {
    "id": 24,
    "group": "Testing",
    "title": "Kiểm thử khi client hủy request",
    "prompt": "Cần test service phản ứng đúng khi client hủy request, không phụ thuộc tốc độ máy hay mạng. Cách nào phù hợp nhất?",
    "code": "Task<Order> GetOrderAsync(int id, CancellationToken ct);",
    "options": [
      "Đặt timeout 1 ms trên máy CI.",
      "Chạy request thật lúc mạng đang chậm.",
      "Dùng fake báo đã bắt đầu chờ, gọi Cancel() để giả lập client hủy, rồi kiểm tra service xử lý tín hiệu đó.",
      "Assert rằng method trả về một Task khác null."
    ],
    "correct": "C",
    "explanation": "Đợi fake báo đã bắt đầu trước khi gọi Cancel(). Test quyết định lúc hủy thay vì đoán bằng thời gian chờ."
  }
];
bank.push(...[
  {
    "id": 25,
    "group": "Debug",
    "title": "Thứ tự gọi API trong vòng lặp async",
    "prompt": "Vòng lặp có ba ID. Lần gọi thứ hai bắt đầu lúc nào so với lần gọi thứ nhất?",
    "code": "foreach (var id in ids)\n    results.Add(await api.ReadAsync(id, ct));",
    "options": [
      "Mỗi await hoàn tất trước khi vòng lặp gọi lần đọc tiếp theo.",
      "Async method mặc định bị khóa toàn cục.",
      "CancellationToken chia đều thời gian cho ba lần gọi.",
      "List.Add đợi tất cả task ở cuối vòng lặp."
    ],
    "correct": "A",
    "explanation": "await nằm ngay trong vòng lặp, nên mỗi lần gọi phải hoàn tất trước khi bắt đầu lần tiếp theo."
  },
  {
    "id": 26,
    "group": "Debug",
    "title": "Thay đổi bộ lọc sau khi đã gọi ToArray",
    "prompt": "Đây là LINQ trên mảng trong bộ nhớ. Đoạn code in ra gì?",
    "code": "int limit = 2;\nvar a = new[] {1, 2, 3, 4};\nvar first = a.Where(x => x >= limit).ToArray();\nlimit = 4;\nConsole.WriteLine(string.Join(\",\", first));",
    "options": [
      "4",
      "2,3,4",
      "1,2,3,4",
      "3,4"
    ],
    "correct": "B",
    "explanation": "ToArray() chạy bộ lọc lúc limit còn là 2 và lưu kết quả. Đổi limit sau đó không lọc lại mảng first."
  },
  {
    "id": 27,
    "group": "Debug",
    "title": "Cộng tiền trước hay làm tròn từng dòng trước?",
    "prompt": "Hóa đơn có hai dòng, mỗi dòng là 1.005. Quy tắc tính tiền: cộng cả hai dòng trước, rồi làm tròn tổng đến 2 chữ số sau dấu thập phân. Nếu nằm đúng giữa hai mức làm tròn, dùng AwayFromZero, tức chọn mức xa số 0 hơn.\n\nSo sánh hai kết quả: đoạn code hiện tại trả về bao nhiêu, và tính theo quy tắc trên thì ra bao nhiêu?",
    "code": "decimal[] lines = [1.005m, 1.005m];\nvar total = lines.Sum(x => Math.Round(x, 2, MidpointRounding.AwayFromZero));",
    "options": [
      "Hậu tố m biến số thành float.",
      "Sum luôn cắt còn hai chữ số.",
      "Code ra 2.02, quy tắc nghiệp vụ ra 2.01.",
      "Hai cách đều ra 2.00."
    ],
    "correct": "C",
    "explanation": "Code làm tròn từng dòng: 1.005 → 1.01, nên 1.01 + 1.01 = 2.02. Theo quy tắc, cộng trước: 1.005 + 1.005 = 2.010, rồi làm tròn thành 2.01.",
    "codeLabel": "Code hiện tại"
  },
  {
    "id": 28,
    "group": "Debug",
    "title": "Giữ thứ tự ưu tiên khi sắp xếp thêm theo ID",
    "prompt": "Danh sách cần xếp theo Priority giảm dần. Chỉ khi hai job có cùng Priority thì job có Id nhỏ hơn mới đứng trước.\n\nTrong code hiện tại, cần đổi lệnh sắp xếp thứ hai thế nào?",
    "code": "jobs.OrderByDescending(j => j.Priority)\n    .OrderBy(j => j.Id);",
    "options": [
      "Cần thêm ToList giữa hai lần sắp xếp.",
      "Cần đảo chiều Priority.",
      "Không cần sửa nếu Id duy nhất.",
      "Đổi OrderBy thứ hai thành ThenBy."
    ],
    "correct": "D",
    "explanation": "OrderBy thứ hai đặt Id làm tiêu chí chính. ThenBy chỉ dùng Id khi hai bản ghi cùng mức ưu tiên.",
    "codeLabel": "Code hiện tại"
  },
  {
    "id": 29,
    "group": "Debug",
    "title": "Repository không nhận tín hiệu hủy từ API",
    "prompt": "API đã nhận CancellationToken ct. Cần đổi gì trong repository để EF Core nhận được token khi chạy query?",
    "code": "Task<List<Item>> FindAsync(CancellationToken ct)\n    => db.Items.Where(x => x.IsActive).ToListAsync();",
    "options": [
      "Truyền ct vào ToListAsync(ct).",
      "Gọi ct.ThrowIfCancellationRequested() sau ToListAsync là đủ.",
      "Bỏ qua token của API và luôn dùng CancellationToken.None.",
      "Bọc biểu thức Where bằng Task.Run mà không đổi ToListAsync."
    ],
    "correct": "A",
    "explanation": "Truyền token khi bắt đầu ToListAsync. Kiểm tra token sau khi query kết thúc không giúp query đang chạy nhận được tín hiệu.",
    "codeLabel": "Code hiện tại"
  },
  {
    "id": 30,
    "group": "Debug",
    "title": "Khối catch không bắt được lỗi JSON",
    "prompt": "API dùng System.Text.Json và nhận một đoạn JSON sai cú pháp. Vì sao khối catch bên dưới không xử lý được?",
    "code": "try { return JsonSerializer.Deserialize<Report>(body); }\ncatch (FormatException) { return null; }",
    "options": [
      "Deserialize tự bỏ qua mọi lỗi JSON.",
      "JSON sai cú pháp ném JsonException, không phải FormatException.",
      "catch chỉ hoạt động nếu deserialize trong task.",
      "Report phải là struct thì catch mới chạy."
    ],
    "correct": "B",
    "explanation": "Với System.Text.Json, JSON sai cú pháp ném JsonException. Null hợp lệ là một trường hợp khác."
  },
  {
    "id": 31,
    "group": "Debug",
    "title": "Đếm rồi duyệt lại kết quả LINQ",
    "prompt": "source là một iterator trong bộ nhớ. Nó tăng bộ đếm mỗi khi code bắt đầu duyệt từ đầu.\n\nĐoạn code dưới đây dùng cùng biến active để đếm rồi in kết quả. Vì sao bộ đếm của source tăng hai lần?",
    "code": "var active = source.Where(x => x.Enabled);\nConsole.WriteLine(active.Count());\nforeach (var x in active) Console.WriteLine(x.Id);",
    "options": [
      "Where duyệt ngay khi khai báo.",
      "Count sao chép kết quả vào active.",
      "Count() và foreach đều duyệt kết quả; chưa có lệnh nào lưu danh sách đã lọc.",
      "Console.WriteLine duyệt lại mọi phần tử đã in."
    ],
    "correct": "C",
    "explanation": "active chỉ giữ cách lọc, chưa giữ dữ liệu đã lọc. Count() và foreach mỗi bên bắt đầu duyệt một lần."
  },
  {
    "id": 32,
    "group": "Debug",
    "title": "Khách không có đơn biến mất sau LEFT JOIN",
    "prompt": "Báo cáo phải hiển thị tất cả khách hàng và chỉ hiển thị các đơn Paid. Khách chưa có đơn Paid vẫn phải xuất hiện.\n\nQuery hiện tại lại làm mất nhóm khách đó. Vì sao, và nên chuyển điều kiện lọc sang đâu?",
    "code": "SELECT c.Id, o.Id\nFROM Customers c\nLEFT JOIN Orders o ON o.CustomerId = c.Id\nWHERE o.Status = 'Paid';",
    "options": [
      "LEFT JOIN yêu cầu DISTINCT.",
      "Cột Id phải đặt alias để tránh mất dòng.",
      "SQL Server mặc định chạy INNER JOIN nếu không có ORDER BY.",
      "WHERE loại các dòng có o.Status NULL; đặt bộ lọc đơn vào ON."
    ],
    "correct": "D",
    "explanation": "Khách không có đơn có o.Status = NULL sau LEFT JOIN. Điều kiện WHERE loại dòng này. Nếu chỉ muốn ghép đơn Paid mà vẫn giữ mọi khách, đặt điều kiện đó trong ON.",
    "codeLabel": "Code hiện tại"
  },
  {
    "id": 33,
    "group": "Investigate",
    "title": "Một API kho hàng phát sinh 41 query",
    "prompt": "Một request lấy 40 kho. Trace cho thấy 1 query lấy danh sách kho, rồi thêm 40 query lấy hàng riêng cho từng kho.\n\nNên xem đoạn nào trong code và đo lại gì sau khi thử sửa?",
    "code": "SELECT ... FROM Warehouses;\nSELECT ... FROM Items WHERE WarehouseId = @id; -- x40",
    "options": [
      "Tìm chỗ tải hàng theo từng kho. Thử lấy theo lô hoặc bằng một query, rồi đếm lại số lệnh SQL.",
      "Tăng connection-pool size trước rồi kết luận đã hết N+1.",
      "Đọc thêm log startup vì SQL chỉ chậm lúc khởi động.",
      "Thêm cache response và đo kích thước JSON là đủ."
    ],
    "correct": "A",
    "explanation": "Đây là dấu hiệu N+1: một query lấy danh sách cha, rồi một query nữa cho từng phần tử. Đếm lại SQL sau khi sửa để kiểm chứng."
  },
  {
    "id": 34,
    "group": "Investigate",
    "title": "Tìm bước làm chậm API báo cáo",
    "prompt": "Endpoint chậm hơn nhưng chưa rõ thời gian nằm ở query DB, gọi dịch vụ HTTP bên ngoài hay chuyển kết quả sang JSON. Nên đo gì trước?",
    "code": "GET /api/report: p95 2.4 s\nSQL CPU và HTTP upstream chưa có dữ liệu theo request",
    "options": [
      "Chỉ log đường dẫn và status một lần lúc startup.",
      "Đo thời gian riêng từng bước và gắn cùng trace ID để biết chúng thuộc một request.",
      "Đo trung bình CPU của máy lập trình.",
      "Bật log toàn bộ JSON response, không ghi timestamp."
    ],
    "correct": "B",
    "explanation": "Trace chung giúp nối các bước của một request. Không cần ghi toàn bộ nội dung phản hồi để biết mỗi bước tốn bao lâu."
  },
  {
    "id": 35,
    "group": "Investigate",
    "title": "API đếm sai tổng số kết quả sau khi lọc",
    "prompt": "Khi lọc trạng thái Active, DB có 32 bản ghi khớp nhưng API vẫn trả total = 100. Nên kiểm tra gì trước?",
    "code": "GET /api/reservations?status=active\nResponse: items đều active, total=100",
    "options": [
      "Chỉ chỉnh UI lấy items.length.",
      "Giả định cache rồi xóa mọi key.",
      "So điều kiện WHERE và tham số của query đếm với query lấy danh sách.",
      "Chuyển tất cả kết quả sang trang 1 rồi bỏ count."
    ],
    "correct": "C",
    "explanation": "total phải tính trên cùng tập đã lọc với items, chỉ khác là query đếm không phân trang."
  },
  {
    "id": 36,
    "group": "Investigate",
    "title": "Điều tra menu hiển thị sai ở một club",
    "prompt": "Hai club chạy cùng bản code và thử trên cùng trình duyệt. Một club thấy menu sai, club kia không. Nên so sánh gì trước?",
    "code": "A: feature=on, userType=Guest\nB: feature=on, userType=Member",
    "options": [
      "Chạy benchmark đa luồng CPU.",
      "Đổi DNS vì endpoint giống nhau.",
      "Xóa bảng cấu hình của cả hai club rồi thử.",
      "Dùng cùng tình huống nghiệp vụ để so cấu hình thực sự được áp dụng và loại người dùng của hai club."
    ],
    "correct": "D",
    "explanation": "Cấu hình theo club và loại người dùng đều có thể ảnh hưởng menu. So cùng tình huống trước khi sửa logic dùng chung."
  },
  {
    "id": 37,
    "group": "Investigate",
    "title": "Điều tra deadlock trong SQL Server",
    "prompt": "SQL Server báo một transaction bị chọn để hủy vì deadlock: hai transaction giữ khóa mà bên kia đang chờ. Dữ liệu nào cho thấy mỗi bên giữ và chờ khóa nào?",
    "code": "Update order và update inventory thỉnh thoảng xung đột khi đồng thời.",
    "options": [
      "Deadlock graph ghi lại câu lệnh và các khóa hai bên đang giữ hoặc chờ.",
      "Tổng số dòng trong bảng Orders.",
      "Danh sách index nhưng không có thông tin transaction.",
      "Số bản ghi trả về ở lần chạy thành công."
    ],
    "correct": "A",
    "explanation": "Deadlock graph cho thấy vòng chờ khóa và transaction nào bị hủy, khác với việc một transaction chỉ đang chờ bên kia hoàn thành."
  },
  {
    "id": 38,
    "group": "Investigate",
    "title": "API chậm ở bước mở kết nối DB",
    "prompt": "Khi nhiều request đến cùng lúc, OpenAsync() chậm hơn rõ rệt nhưng thời gian chạy SELECT gần như không đổi. Nên kiểm gì tiếp?",
    "code": "OpenAsync 15 → 900 ms; SELECT 80 → 82 ms",
    "options": [
      "Chuyển datetime sang UTC.",
      "Kiểm tra connection pool có hết kết nối khả dụng không và có connection hoặc reader nào bị giữ quá lâu không.",
      "Thêm chỉ mục composite trước khi đo.",
      "Tăng kích thước JSON để quan sát mạng."
    ],
    "correct": "B",
    "explanation": "Độ trễ tăng trước bước chạy query. Đo bước lấy kết nối và xem khi nào kết nối được trả lại pool trước khi đổ lỗi cho câu SQL."
  },
  {
    "id": 39,
    "group": "Investigate",
    "title": "Thiếu bản ghi đầu ngày trong báo cáo",
    "prompt": "Báo cáo ngày 01/12 theo giờ Việt Nam bị thiếu một bản ghi mà người dùng thấy lúc 00:15. DB lưu bản ghi đó theo giờ UTC như bên dưới.\n\nNên đối chiếu những mốc thời gian nào để tìm lý do bản ghi bị loại?",
    "code": "Dòng DB: 30/11 17:15Z\nBusiness timezone: UTC+07:00",
    "options": [
      "Giờ hiện tại của máy QA.",
      "Ngày hiển thị trên browser mà không nhìn request.",
      "So hai mốc UTC thực sự gửi vào query với thời điểm bản ghi và ngày báo cáo.",
      "Chỉ kiểm tra ngày hiện tại của tiến trình DB."
    ],
    "correct": "C",
    "explanation": "So dữ liệu đầu vào thực tế cho thấy lỗi quy đổi mốc hay lỗi ở tầng khác.",
    "codeLabel": "Thông tin bản ghi"
  },
  {
    "id": 40,
    "group": "Investigate",
    "title": "Client hủy và timeout cho cùng một exception",
    "prompt": "Cả việc client hủy request và việc hết thời gian chờ đều có thể tạo OperationCanceledException. Thêm gì vào log để phân biệt?",
    "code": "Log hiện tại: operation cancelled",
    "options": [
      "Gộp mọi lần hủy vào HTTP 500.",
      "Suy ra timeout dựa trên tên exception.",
      "So chuỗi message có chữ cancelled.",
      "Ghi trạng thái token của client, token timeout và nguyên nhân app chọn. Thống nhất cách ghi nếu cả hai token cùng báo hủy."
    ],
    "correct": "D",
    "explanation": "Không thể biết nguồn hủy chỉ qua tên exception. Hai token nguồn và cách app xử lý khi cả hai cùng hủy cho log đủ ngữ cảnh."
  },
  {
    "id": 41,
    "group": "Design",
    "title": "Vòng đời DbContext trong worker",
    "prompt": "Một BackgroundService chạy lâu và xử lý nhiều job. AppDbContext được đăng ký scoped: mỗi DI scope có một instance riêng.\n\nWorker nên tạo và giải phóng DbContext ở bước nào của mỗi job?",
    "code": "Một BackgroundService phục vụ nhiều job liên tiếp.",
    "options": [
      "Tạo DI scope cho từng job, lấy DbContext từ scope đó và dispose scope khi job kết thúc.",
      "Inject DbContext một lần vào constructor của singleton.",
      "Dùng chung một DbContext static rồi chặn bằng lock.",
      "Chuyển DbContext thành transient nhưng giữ một instance suốt đời worker."
    ],
    "correct": "A",
    "explanation": "Một scope cho mỗi job giúp giải phóng DbContext đúng lúc và không giữ lại dữ liệu nó đang theo dõi sang job tiếp theo."
  },
  {
    "id": 42,
    "group": "Design",
    "title": "Xuất báo cáo khi người dùng đã đóng tab",
    "prompt": "Xuất báo cáo có thể mất đến 10 phút. Người dùng được phép đóng tab rồi quay lại xem tiến độ. Nếu app khởi động lại, yêu cầu chưa xong không được mất.\n\nAPI nên lưu yêu cầu ở đâu và trả gì để người dùng tra được trạng thái?",
    "code": "POST /exports nhận việc; người dùng xem trạng thái sau.",
    "options": [
      "Giữ request mở 10 phút dù client đã ngắt.",
      "Lưu yêu cầu vào hàng đợi có lưu dữ liệu, ví dụ trong DB. Trả mã công việc để tra trạng thái; worker xử lý các yêu cầu còn chờ.",
      "Dùng Task.Run trong controller với DbContext của request.",
      "Chỉ lưu yêu cầu trong ConcurrentDictionary của ứng dụng."
    ],
    "correct": "B",
    "explanation": "Công việc chạy nền không phụ thuộc kết nối HTTP. Hàng đợi lưu dữ liệu giúp worker tìm lại yêu cầu chưa xong sau khi ứng dụng khởi động lại; lưu trong RAM thì không."
  },
  {
    "id": 43,
    "group": "Design",
    "title": "Tồn kho có thể tăng hai lần vì event trùng",
    "prompt": "Khi đơn bị hủy, worker nhận event và cộng lại số hàng vào tồn kho. Cùng một EventId có thể đến nhiều lần hoặc được hai worker nhận đồng thời.\n\nThiết kế nào đảm bảo chỉ cộng tồn một lần, kể cả sau khi worker khởi động lại?",
    "code": "OrderCancelled(EventId, SKU, Quantity)",
    "options": [
      "Lưu EventId trong HashSet của mỗi worker.",
      "Kiểm tra trước trong cache không khóa rồi mới chạy update.",
      "Lưu EventId vào bảng có ràng buộc UNIQUE và cập nhật tồn kho trong cùng transaction.",
      "Xác nhận đã nhận event (ACK) trước rồi mới cộng tồn kho trong tác vụ nền."
    ],
    "correct": "C",
    "explanation": "Dấu đã xử lý và phép cộng tồn phải cùng thành công hoặc cùng rollback. Ràng buộc UNIQUE ngăn hai transaction cùng ghi thành công cho một EventId."
  },
  {
    "id": 44,
    "group": "Design",
    "title": "Cấu hình quyền lợi khác nhau cho từng club",
    "prompt": "Mỗi club có điều kiện nhận quyền lợi và chữ trên nút khác nhau, nhưng luồng xử lý giống nhau. Làm sao để QA test riêng từng club mà không phải sao chép cả module?",
    "code": "Rule đầu vào: club, member state, entitlement type",
    "options": [
      "Tách cả API cho mỗi club dù chỉ khác vài giá trị.",
      "Hardcode lần lượt trong controller và bên UI.",
      "Cho cấu hình gửi trực tiếp đoạn C# để chạy.",
      "Dùng cấu hình có danh sách trường và giá trị mặc định rõ ràng; thêm test cho các tình huống của từng club."
    ],
    "correct": "D",
    "explanation": "Giữ chung luồng xử lý và chỉ đưa phần thay đổi theo club vào cấu hình. Test nhiều bộ dữ liệu trên cùng một luồng."
  },
  {
    "id": 45,
    "group": "Design",
    "title": "Cache trả nhầm ngôn ngữ sản phẩm",
    "prompt": "Cùng club và sản phẩm có hai bản dịch. Cache dùng cùng key cho cả hai, nên đôi lúc API trả sai ngôn ngữ. Nên đổi gì?",
    "code": "product:{clubId}:{id}",
    "options": [
      "Thêm mã ngôn ngữ vào cache key. Khi dữ liệu thay đổi, xóa các key của bản dịch bị ảnh hưởng.",
      "Giảm TTL xuống 1 giây nhưng giữ key.",
      "Bỏ clubId rồi thêm locale.",
      "Đưa tất cả người dùng về một locale khi cache hit."
    ],
    "correct": "A",
    "explanation": "Nếu ngôn ngữ làm thay đổi nội dung trả về thì cache key phải phân biệt nó. Giảm TTL (thời gian giữ cache) không ngăn hai ngôn ngữ dùng chung key."
  },
  {
    "id": 46,
    "group": "Design",
    "title": "Hai request mua cùng sản phẩm cuối cùng",
    "prompt": "Hai request cùng mua 1 sản phẩm khi chỉ còn 1. Ứng dụng chạy hai instance dùng chung DB. Chọn cách chỉ cho một request thành công. Mỗi SKU có đúng một dòng tồn kho.",
    "code": "Tồn ban đầu: 1\nRequest A: mua 1\nRequest B: mua 1",
    "options": [
      "Dùng lock C# static quanh phép trừ.",
      "Dùng một lệnh UPDATE chỉ trừ khi tồn còn đủ, rồi xác nhận thành công nếu đúng một dòng được cập nhật.",
      "Kiểm tra stock hai lần, rồi UPDATE không có điều kiện.",
      "Đưa số tồn vào cache và để UI so sánh."
    ],
    "correct": "B",
    "explanation": "Để DB kiểm tồn và trừ trong cùng một câu lệnh. Số dòng được cập nhật cho biết request nào thực sự lấy được hàng; lock trong C# không dùng chung giữa hai instance."
  },
  {
    "id": 47,
    "group": "Design",
    "title": "Retry trong giới hạn 3 giây của API",
    "prompt": "Endpoint có tối đa 3 giây cho cả việc gọi dịch vụ bên ngoài lẫn mọi lần retry. Lần đầu thất bại sau 2,6 giây.\n\nNếu còn retry, cần đặt timeout cho lần kế tiếp dựa trên mốc nào?",
    "code": "Giới hạn tổng: 3 giây\nLần đầu: lỗi tạm thời sau 2,6 giây",
    "options": [
      "Mỗi attempt tự tạo timeout 3 s từ đầu.",
      "Bỏ giới hạn thời gian khi bắt đầu retry.",
      "Giữ deadline chung, dùng thời gian còn lại để quyết định có retry không.",
      "Retry vô hạn nếu chưa nhận response."
    ],
    "correct": "C",
    "explanation": "Dùng một deadline cho toàn bộ lượt gọi. Chờ giữa các lần thử và thời gian thử lại đều phải nằm trong phần thời gian còn lại."
  },
  {
    "id": 48,
    "group": "Design",
    "title": "Gửi thông báo sau khi đổi trạng thái đơn",
    "prompt": "Cần gửi thông báo khi đơn đổi trạng thái. Ứng dụng có thể dừng ngay sau khi lưu DB. Thiết kế nào vẫn lưu được thông báo cần gửi?",
    "code": "Order thay trạng thái → gửi thông báo cho hệ thống khác",
    "options": [
      "Publish rồi update DB, không lưu event ở đâu.",
      "Gửi event trong finally dù DB lỗi.",
      "Log message rồi nhờ người vận hành gửi lại.",
      "Lưu thay đổi của đơn và event chờ gửi vào bảng outbox trong cùng transaction. Worker đọc bảng để gửi event."
    ],
    "correct": "D",
    "explanation": "Nếu đã lưu được trạng thái mới thì event chờ gửi cũng đã được lưu. Worker có thể gửi sau; phía nhận vẫn cần chống xử lý trùng."
  },
  {
    "id": 49,
    "group": "API",
    "title": "Phản hồi API sau khi tạo bản ghi giữ hàng",
    "prompt": "API đã tạo bản ghi giữ hàng mới. Muốn báo thành công và cho client biết URL đọc bản ghi, dùng HTTP status và header nào?",
    "code": "POST /reservations\nID mới: 17\nĐọc tại: /reservations/17",
    "options": [
      "201 Created với Location: /reservations/17.",
      "202 Accepted vì mọi POST đều bất đồng bộ.",
      "204 No Content kèm body chứa JSON.",
      "404 Not Found đến khi user tải lại."
    ],
    "correct": "A",
    "explanation": "201 cho biết tài nguyên đã được tạo; Location cho client biết URI của tài nguyên mới."
  },
  {
    "id": 50,
    "group": "API",
    "title": "Phản hồi API khi bộ lọc không có kết quả",
    "prompt": "Bộ lọc status=active hợp lệ nhưng không có đơn nào khớp. API cam kết trả JSON có items và total. Phản hồi nào đúng?",
    "code": "GET /orders?status=active",
    "options": [
      "404 với body order not found.",
      "200 với {\"items\":[],\"total\":0}.",
      "204 với {\"items\":[],\"total\":0}.",
      "400 vì filter không có record khớp."
    ],
    "correct": "B",
    "explanation": "Danh sách vẫn tồn tại dù không có đơn khớp. 204 không được kèm body, còn 404 không diễn đạt một danh sách rỗng."
  },
  {
    "id": 51,
    "group": "API",
    "title": "Sửa tài liệu khi ETag không còn khớp",
    "prompt": "API chỉ cho sửa tài liệu khi If-Match khớp với ETag hiện tại. Client gửi đúng định dạng nhưng dùng phiên bản cũ. Nên trả HTTP status nào?",
    "code": "PUT /notes/12\nIf-Match: \"version-5\"\nETag hiện tại: \"version-6\"",
    "options": [
      "200 rồi ghi đè âm thầm.",
      "401 vì ETag không phải phiên bản mới nhất.",
      "412 Precondition Failed.",
      "202 rồi tự thử với ETag mới."
    ],
    "correct": "C",
    "explanation": "If-Match là điều kiện thực hiện thay đổi; giá trị không khớp phải chặn ghi bằng 412."
  },
  {
    "id": 52,
    "group": "API",
    "title": "Retry tạo bản ghi giữ hàng khi mất phản hồi",
    "prompt": "Client gọi POST để giữ hàng nhưng bị timeout. Client không biết server đã tạo bản ghi hay chưa.\n\nỞ lần retry, client cần gửi lại thông tin nào, và server dùng thông tin đó thế nào để không giữ hàng lần thứ hai?",
    "code": "POST /reservations lần 1 và lần 2 cùng mục đích",
    "options": [
      "Gửi khóa mới ở mỗi retry.",
      "Suy ra trùng chỉ bằng tổng số lượng.",
      "Đổi POST thành GET có side effect.",
      "Client gửi cùng Idempotency-Key khi retry. Server nhận ra key đã dùng, dùng lại kết quả đã lưu và từ chối nếu nội dung yêu cầu bị đổi."
    ],
    "correct": "D",
    "explanation": "Cùng key nhận diện cùng thao tác khi mất phản hồi. So nội dung request để không gộp nhầm hai thao tác khác nhau."
  },
  {
    "id": 53,
    "group": "API",
    "title": "Phản hồi API khi pageSize vượt giới hạn",
    "prompt": "API chỉ chấp nhận pageSize từ 1 đến 50. Nếu client gửi 75, chọn hai đặc điểm phù hợp cho phản hồi báo lỗi.",
    "code": "GET /orders?pageSize=75",
    "options": [
      "Phản hồi 400 Bad Request.",
      "HTTP 500 vì server có thể không chạy được query.",
      "Body lỗi có cấu trúc, chỉ rõ trường pageSize.",
      "Trả 200 và đổi thành 50 mà không báo, dù hợp đồng yêu cầu báo lỗi."
    ],
    "correct": "AC",
    "explanation": "Đây là input sai chứ không phải lỗi server. Status và body ổn định cho client hai mức thông tin."
  },
  {
    "id": 54,
    "group": "API",
    "title": "Ảnh xem trước và job tạo lại ảnh thu nhỏ",
    "prompt": "Có hai việc khác nhau: tạo ảnh xem trước ngay trong HTTP request, và tạo lại toàn bộ ảnh thu nhỏ bằng worker.\n\nClient ngắt kết nối thì ảnh xem trước không cần làm tiếp. Job trong hàng đợi vẫn phải chạy dù request đã kết thúc. Mỗi việc nên dùng CancellationToken nào?",
    "code": "ResizePreviewAsync(...)  // tạo ảnh xem trước\nRebuildAllAsync(...)     // tạo lại ảnh thu nhỏ ở nền",
    "options": [
      "Dùng CancellationToken.None cho cả hai.",
      "Ảnh xem trước dùng token của request. Worker dùng token riêng của nó, không dùng token của request đã tạo công việc.",
      "Nối cả hai vào RequestAborted vì client tạo job.",
      "Dùng một CancellationTokenSource static để một client có thể hủy tất cả công việc."
    ],
    "correct": "B",
    "explanation": "Ảnh xem trước chỉ còn hữu ích khi client đang chờ. Công việc đã được nhận để chạy nền có vòng đời riêng, không nên dừng chỉ vì request ban đầu kết thúc."
  },
  {
    "id": 55,
    "group": "API",
    "title": "Đổi tên trường totalCount mà vẫn hỗ trợ client cũ",
    "prompt": "API v1 trả totalCount. Client cũ vẫn đọc trường này và bỏ qua trường lạ. Team muốn đưa tên total vào API.\n\nChọn hai cách đổi tên mà client cũ vẫn chạy được.",
    "code": "v1: {\"totalCount\": 32}\nTên mong muốn: total",
    "options": [
      "Bỏ totalCount ngay và trả total.",
      "Giữ totalCount ở v1, thêm total song song nếu cần.",
      "Giữ tên nhưng đổi số 32 thành chuỗi \"32\" ở v1.",
      "Dùng phiên bản hợp đồng mới khi muốn bỏ totalCount."
    ],
    "correct": "BD",
    "explanation": "Thêm trường tương thích với caller đã xác nhận bỏ qua trường lạ; bỏ trường cũ là thay đổi phá tương thích."
  },
  {
    "id": 56,
    "group": "API",
    "title": "Chọn dữ liệu cho cursor khi đơn hàng trùng giờ",
    "prompt": "API sắp xếp theo CreatedAt giảm dần, nếu trùng thì theo Id giảm dần. Cursor là mốc để lấy tiếp trang sau. Mốc này cần chứa thông tin nào?",
    "code": "Last: (2026-12-08T03:00:00Z, 42)",
    "options": [
      "Chỉ pageSize.",
      "Chỉ offset, coi như cursor tự chịu được dữ liệu chèn mới.",
      "Cặp CreatedAt và Id của hàng cuối, với điều kiện so sánh cùng chiều sắp xếp.",
      "Chỉ CreatedAt vì thời gian luôn duy nhất."
    ],
    "correct": "C",
    "explanation": "Cặp thời điểm và ID xác định hàng cuối của trang. Chỉ dùng thời điểm thì không phân biệt được các hàng có cùng giờ."
  },
  {
    "id": 57,
    "group": "SQL/EF Core",
    "title": "Đếm tổng số đơn đã lọc khi lấy trang 2",
    "prompt": "API trả trang 2 của các đơn Paid. total phải là số đơn Paid trên tất cả các trang. Nên viết phần đếm và lấy trang thế nào?",
    "code": "IQueryable<Order> paid = db.Orders.Where(o => o.Status == Paid);",
    "options": [
      "Đếm trên paid chưa phân trang. Để lấy items, sắp xếp paid rồi dùng Skip và Take.",
      "Count trên db.Orders; chỉ lọc lúc lấy items.",
      "Đếm paid.Skip(offset).Take(size); lấy items không lọc.",
      "Lấy items rồi dùng items.Count thay cho total."
    ],
    "correct": "A",
    "explanation": "Dùng chung tập đã lọc cho count và items, nhưng chỉ áp dụng phân trang cho items."
  },
  {
    "id": 58,
    "group": "SQL/EF Core",
    "title": "Chỉ lấy ID và tên sản phẩm từ DB",
    "prompt": "API chỉ trả Id và Name, nhưng đoạn code đang lấy toàn bộ cột từ DB. Thay đổi nào làm SQL chỉ lấy hai cột này?",
    "code": "var rows = await db.Products.ToListAsync(ct);\nreturn rows.Select(p => new ProductDto(p.Id, p.Name));",
    "options": [
      "Thêm AsNoTracking sau ToListAsync.",
      "Đưa Select tạo ProductDto lên trước ToListAsync().",
      "Thêm Include mọi navigation để đỡ gọi DB.",
      "Gọi AsEnumerable trước Select."
    ],
    "correct": "B",
    "explanation": "Select trước ToListAsync() giúp EF tạo SQL chỉ lấy cột cần. AsNoTracking() thay đổi cách EF theo dõi entity, không tự giới hạn cột.",
    "codeLabel": "Code hiện tại"
  },
  {
    "id": 59,
    "group": "SQL/EF Core",
    "title": "Lọc theo hàm C# mà EF Core không dịch được",
    "prompt": "EF Core không biết dịch hàm C# tự viết Normalize() sang SQL. Vẫn cần lọc tên đã chuẩn hóa tại DB. Làm sao giữ bộ lọc ở DB?",
    "code": "db.Users.Where(u => Normalize(u.Name) == key)",
    "options": [
      "Đổi ToListAsync thành CountAsync thì mọi method tự dịch.",
      "Bật tracking để EF biết code trong Normalize.",
      "Dùng biểu thức EF có thể dịch, hoặc lưu tên đã chuẩn hóa vào một cột rồi lọc trên cột đó.",
      "Bọc Normalize bằng Task.Run trong WHERE."
    ],
    "correct": "C",
    "explanation": "Predicate cần dịch ra SQL; dùng biểu thức tương đương hoặc lưu giá trị chuẩn hóa thay vì kéo cả bảng về RAM.",
    "codeLabel": "Code hiện tại"
  },
  {
    "id": 60,
    "group": "SQL/EF Core",
    "title": "Điều kiện lấy trang sau khi nhiều hàng trùng giờ",
    "prompt": "Danh sách xếp đơn mới nhất trước: CreatedAt giảm dần; nếu trùng giờ thì Id giảm dần. Dòng cuối của trang vừa xem có CreatedAt = t và Id = id.\n\nDùng điều kiện nào để lấy các dòng đứng sau dòng đó mà không lấy lại chính nó?",
    "code": "var last = (CreatedAt: t, Id: id);",
    "options": [
      "CreatedAt <= t",
      "CreatedAt < t && Id < id",
      "CreatedAt > t || (CreatedAt == t && Id > id)",
      "CreatedAt < t || (CreatedAt == t && Id < id)"
    ],
    "correct": "D",
    "explanation": "Hàng có thời điểm cũ hơn luôn đứng sau. Nếu cùng thời điểm thì lấy ID nhỏ hơn. Không dùng dấu bằng với cả hai trường để tránh lặp chính hàng cuối."
  },
  {
    "id": 61,
    "group": "SQL/EF Core",
    "title": "Số dòng SQL khi ghép bài viết và người đóng góp",
    "prompt": "Một blog có 10 bài viết và 6 người đóng góp. Hai bảng đều JOIN trực tiếp với bảng Blog, không JOIN với nhau. SQL trả bao nhiêu dòng cho blog đó?",
    "code": "Blogs LEFT JOIN Posts        ON Posts.BlogId = Blogs.Id\n      LEFT JOIN Contributors ON Contributors.BlogId = Blogs.Id",
    "options": [
      "6",
      "16",
      "60",
      "10"
    ],
    "correct": "C",
    "explanation": "Với mỗi bài viết, SQL ghép với cả 6 người đóng góp: 10 × 6 dòng. EF có thể gom kết quả về một blog, nhưng các dòng vẫn đã được DB trả về."
  },
  {
    "id": 62,
    "group": "SQL/EF Core",
    "title": "EF Core tracking khi kết quả chứa entity Blog",
    "prompt": "EF Core đang bật tracking và query không dùng AsNoTracking(). Kết quả mỗi dòng là một object ẩn danh: new { Blog = b, b.Url }.\n\nEF Core có theo dõi thay đổi của entity Blog bên trong object đó không?",
    "code": "var x = await db.Blogs.Select(b => new { Blog = b, b.Url }).ToListAsync(ct);",
    "options": [
      "Không, vì kiểu bên ngoài là kiểu ẩn danh.",
      "Có, vì kết quả vẫn chứa chính entity Blog.",
      "Không tracking vì Url là chuỗi.",
      "Chỉ track nếu thêm Include rõ ràng."
    ],
    "correct": "B",
    "explanation": "EF vẫn theo dõi entity nằm trong kết quả. Nếu chỉ chọn các trường như Id và Url mà không mang entity theo thì không có entity Blog để theo dõi."
  },
  {
    "id": 63,
    "group": "SQL/EF Core",
    "title": "Lọc theo ngày Việt Nam trong DB lưu UTC",
    "prompt": "Báo cáo lấy từ 00:00 ngày 08/12/2026 đến trước 00:00 ngày 09/12/2026 theo giờ Việt Nam (UTC+7). Cột CreatedAtUtc lưu giờ UTC.\n\nCặp giờ UTC nào cần truyền vào @start và @end? Dấu [ nghĩa là lấy mốc đầu; dấu ) nghĩa là không lấy mốc cuối.",
    "code": "WHERE CreatedAtUtc >= @start AND CreatedAtUtc < @end",
    "options": [
      "[08/12 00:00, 09/12 00:00)",
      "[08/12 07:00, 09/12 07:00)",
      "[07/12 17:00, 08/12 17:00)",
      "[07/12 00:00, 08/12 00:00)"
    ],
    "correct": "C",
    "explanation": "Trừ 7 giờ ở cả hai mốc nửa đêm địa phương, không trừ ở mốc đầu rồi giữ mốc cuối theo UTC.",
    "codeLabel": "Điều kiện lọc"
  },
  {
    "id": 64,
    "group": "SQL/EF Core",
    "title": "Giảm dữ liệu lấy từ DB cho danh sách đơn đã trả tiền",
    "prompt": "Query lấy toàn bộ đơn về bộ nhớ rồi mới lọc đơn đã trả tiền và chọn hai cột. Chọn hai thay đổi để làm cả hai việc này ngay tại DB.",
    "code": "var rows = await db.Orders.ToListAsync(ct);\nreturn rows.Where(o => o.Paid).Select(o => new {o.Id, o.Amount});",
    "options": [
      "Đưa Where(o => o.Paid) vào query trước ToListAsync.",
      "Dùng ToListAsync hai lần để EF reuse dữ liệu.",
      "Đổi thành AsNoTracking nhưng giữ Where/Select sau ToListAsync.",
      "Đưa Select hai cột cần dùng vào query trước ToListAsync."
    ],
    "correct": "AD",
    "explanation": "Where trước khi lấy kết quả giảm số dòng, Select trước khi lấy kết quả giảm số cột. Chỉ tắt tracking không đổi số dòng hoặc số cột.",
    "codeLabel": "Code hiện tại"
  },
  {
    "id": 65,
    "group": "SQL/EF Core",
    "title": "Dữ liệu thay đổi giữa lúc đếm và lấy trang",
    "prompt": "API chạy hai query: đếm tổng số đơn, rồi lấy một trang kết quả. Một đơn mới được thêm vào giữa hai query, nên tổng và danh sách có thể nhìn thấy dữ liệu khác nhau.\n\nSQL Server đã bật ALLOW_SNAPSHOT_ISOLATION. Cần chạy hai query thế nào để chúng cùng thấy một phiên bản dữ liệu?",
    "code": "total = await query.CountAsync(ct);\nitems = await ordered.Take(20).ToListAsync(ct);",
    "options": [
      "Chỉ dùng chung một DbContext.",
      "Bọc hai truy vấn trong cùng transaction SNAPSHOT.",
      "Thêm AsNoTracking vào cả hai.",
      "Gọi tuần tự là đủ để hai câu lệnh nhìn cùng snapshot."
    ],
    "correct": "B",
    "explanation": "Hai câu lệnh dưới READ COMMITTED có thể thấy dữ liệu ở hai thời điểm khác nhau. Một transaction SNAPSHOT dùng chung cho cả hai giữ góc nhìn nhất quán."
  },
  {
    "id": 66,
    "group": "Testing",
    "title": "Kiểm thử hai nguồn hủy mà không chờ timeout thật",
    "prompt": "Service gọi HTTP và có hai token riêng: token của client và token timeout. Một trong hai token bị hủy thì lời gọi HTTP dừng.\n\nChọn hai bước để test service báo đúng lý do hủy mà không cần chờ timeout thật.",
    "code": "Test cần chứng minh caller_cancelled khác upstream_timeout.",
    "options": [
      "Fake HTTP báo đã bắt đầu xử lý rồi chờ đến khi nhận tín hiệu hủy.",
      "Đặt timeout 1 ms và cho CI chạy vài lần.",
      "Trong mỗi test, gọi Cancel() trên đúng một nguồn và kiểm tra lý do service trả về.",
      "Assert task khác null rồi kết thúc dù task chưa hoàn thành."
    ],
    "correct": "AC",
    "explanation": "Đợi fake báo đã chạy rồi mới kích hoạt hủy. Mỗi test chỉ hủy một nguồn, nên biết rõ nguyên nhân nào đang được kiểm tra."
  },
  {
    "id": 67,
    "group": "Testing",
    "title": "Kiểm thử mốc đầu và cuối của khoảng lọc UTC",
    "prompt": "Quy tắc đúng: chỉ lấy bản ghi từ 10:00 UTC đến trước 11:00 UTC. Lấy đúng 10:00, không lấy đúng 11:00.\n\nBên dưới là SQL gốc và hai thay đổi sai có thể xảy ra riêng lẻ. Chọn hai kiểm tra để mỗi thay đổi sai làm ít nhất một test fail.",
    "code": "WHERE CreatedAtUtc >= @start AND CreatedAtUtc < @end",
    "options": [
      "09:59Z phải có trong kết quả.",
      "10:00Z phải có trong kết quả.",
      "11:00Z không có trong kết quả.",
      "10:30Z không có trong kết quả."
    ],
    "correct": "BC",
    "explanation": "Test tại mốc đầu và cuối bắt được chính xác sai toán tử; chỉ thử các dòng giữa khoảng không bắt được.",
    "codeLabel": "Before · SQL gốc đúng",
    "codeAfterLabel": "After · Hai thay đổi sai, xét riêng từng thay đổi",
    "codeAfter": "-- Lỗi 1: chỉ đổi điều kiện ở mốc đầu\nWHERE CreatedAtUtc > @start AND CreatedAtUtc < @end\n\n-- Lỗi 2: chỉ đổi điều kiện ở mốc cuối\nWHERE CreatedAtUtc >= @start AND CreatedAtUtc <= @end"
  },
  {
    "id": 68,
    "group": "Testing",
    "title": "Kiểm thử lúc vừa đủ 15 phút giữ hàng",
    "prompt": "Một lượt giữ hàng hết hạn sau 15 phút. Làm sao kiểm đúng thời điểm chuyển sang hết hạn mà không dùng Sleep hay chỉnh đồng hồ máy?",
    "code": "if (now >= reservation.ExpiresAtUtc) return Expired;",
    "options": [
      "Đổi timezone máy sang UTC để thời gian trôi nhanh hơn.",
      "Tăng timeout của test runner.",
      "Truyền một đồng hồ mà test điều khiển được, rồi đặt nó đúng mốc 15 phút.",
      "So sánh với DateTime.UtcNow ở assertion riêng để test tự thích nghi."
    ],
    "correct": "C",
    "explanation": "Dùng đồng hồ do test điều khiển để chủ động đặt thời điểm. Kết quả không phụ thuộc vào thời gian chạy thật."
  },
  {
    "id": 69,
    "group": "Testing",
    "title": "Kiểm thử thứ tự phân trang với dữ liệu trùng giờ",
    "prompt": "API phân trang 2 dòng mỗi trang và sắp theo CreatedAt, rồi dùng Id để phân thứ tự khi hai dòng trùng giờ. Dữ liệu test hiện tại có CreatedAt khác nhau hết, nên bỏ ThenBy vẫn có thể qua test.\n\nNên thêm dữ liệu và kiểm tra hai trang thế nào để bắt được lỗi?",
    "code": "pageSize = 2; muốn kiểm thứ tự khi timestamp trùng và giao giữa 2 trang.",
    "options": [
      "Thêm 100 dòng timestamp khác nhau.",
      "Assert chỉ HTTP 200 cả hai trang.",
      "Chỉ thử pageSize bằng tổng số hàng.",
      "Tạo các bản ghi cùng thời điểm nằm vắt qua hai trang. Kiểm tra danh sách ID cụ thể theo đúng thứ tự ở cả hai trang."
    ],
    "correct": "D",
    "explanation": "Tiêu chí phụ chỉ ảnh hưởng khi thời điểm trùng nhau. Kiểm cả hai trang để phát hiện sai thứ tự, thiếu dòng hoặc lặp dòng."
  },
  {
    "id": 70,
    "group": "Testing",
    "title": "Kiểm thử tồn kho sau hai lần hủy cùng yêu cầu",
    "prompt": "API có thể trả 200 cho cả lượt hủy đầu và lượt hủy lại. Test nào bắt được lỗi lượt hủy lại cộng tồn thêm lần nữa?",
    "code": "Tồn trước khi giữ: 10\nGiữ 3 sản phẩm, tồn còn 7\nGọi Cancel hai lần cho cùng một mã giữ hàng",
    "options": [
      "Kiểm rằng sau lần hủy đầu tồn là 10, và sau lần hủy lại tồn vẫn là 10.",
      "Chỉ assert cả hai status là 200.",
      "Assert tồn sau lần đầu là 10 rồi không đọc tồn sau retry.",
      "Chỉ assert tồn sau retry lớn hơn 7."
    ],
    "correct": "A",
    "explanation": "Kiểm trạng thái tồn kho chứ không chỉ kiểm HTTP status. Lần hủy lại không được thay đổi số tồn."
  },
  {
    "id": 71,
    "group": "Testing",
    "title": "Kiểm thử HTTP với dịch vụ ngoài được thay bằng fake",
    "prompt": "Cần gửi HTTP qua routing, middleware và DI của ASP.NET Core, rồi kiểm JSON trả về. Dịch vụ bên ngoài phải được thay bằng fake. Nên dùng cách nào?",
    "code": "GET /api/orders/7 trả về DTO hoặc 404.",
    "options": [
      "Unit test trực tiếp controller, không dựng host.",
      "Dùng WebApplicationFactory dựng ứng dụng để test. Thay dịch vụ ngoài bằng fake rồi gửi HTTP vào ứng dụng test.",
      "Gọi logic bằng reflection bỏ qua ASP.NET Core.",
      "Mock chính HTTP response cuối, không chạy app."
    ],
    "correct": "B",
    "explanation": "Test host kiểm pipeline HTTP và cấu hình DI thật trong app; upstream fake giữ test nhanh và ổn định."
  },
  {
    "id": 72,
    "group": "Testing",
    "title": "Kiểm thử đơn hàng đã thực sự lưu vào DB",
    "prompt": "Repository mock luôn báo thành công, nên test hiện tại không phát hiện việc quên SaveChangesAsync(). Test nào kiểm được đơn thực sự đã lưu?",
    "code": "PUT /orders/7 sau đó đọc lại order",
    "options": [
      "Assert mock trả true mà không chạy endpoint.",
      "Đọc lại từ chính entity mà DbContext cũ đang theo dõi.",
      "Dùng DB test cô lập, gọi luồng cập nhật, đọc lại bằng DbContext mới.",
      "Assert response body giống request body."
    ],
    "correct": "C",
    "explanation": "Dùng DbContext mới để đọc dữ liệu đã lưu trong DB, thay vì nhìn entity đã bị sửa trong bộ nhớ của context cũ.",
    "codeLabel": "Code hiện tại"
  },
  {
    "id": 73,
    "group": "Testing",
    "title": "Kiểm thử API từ chối số lượng âm mà không ghi DB",
    "prompt": "Khi số lượng âm, API phải trả 400 và không thay đổi dữ liệu. Ngoài kiểm status 400, kiểm gì để chắc rằng không có ghi dữ liệu ngoài ý muốn?",
    "code": "POST /reservations { \"quantity\": -3 }",
    "options": [
      "Response có một header Date.",
      "Response body là JSON hợp lệ, không kiểm dữ liệu.",
      "Lần gọi GET /health trả 200.",
      "Kho giữ nguyên tồn và không có reservation mới sau request."
    ],
    "correct": "D",
    "explanation": "Response đúng không đảm bảo DB không bị đổi. Kiểm cả tồn kho và danh sách giữ hàng sau request."
  },
  {
    "id": 74,
    "group": "Testing",
    "title": "Kiểm thử lúc worker gửi event ở nền",
    "prompt": "Đặt hàng xong, một worker gửi event ở nền. Khi viết test, chưa thể kiểm tra kết quả bên nhận ngay vì worker có thể chưa gửi xong.\n\nTest nên đợi tín hiệu nào thay vì Sleep một khoảng cố định?",
    "code": "await orderService.PlaceAsync(order, ct);",
    "options": [
      "Chờ fake subscriber báo đã nhận event. Đặt giới hạn chờ để test báo lỗi nếu tín hiệu không tới.",
      "Sleep cố định 50 ms trên mọi máy.",
      "Đợi 10 giây rồi tin event đã được gửi, không check.",
      "Đổi Task nền thành async void để không chặn test."
    ],
    "correct": "A",
    "explanation": "Đợi một tín hiệu trực tiếp thay vì đoán cần ngủ bao lâu. Giới hạn chờ chỉ để test không treo nếu event không được gửi."
  }
]);
const GROUPS = ["Debug", "Investigate", "Design", "API", "SQL/EF Core", "Testing"];
const SIZE = GROUPS.length * 2;
const letters = "ABCD";
const KEY = "warehouse-dotnet-quiz-v2";
const COMMENT_LIMIT = 1000;
const CONFIDENCE = { unknown: "Không biết câu trả lời", unsure: "Biết nhưng không thật sự hiểu" };
const isComplete = (state, id) => Boolean(state.answers[id]) || state.confidence[id] === "unknown";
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
  return { rows: shuffle(next), answers: {}, confidence: {}, reviews: {}, graded: false };
}
function loadAttempt() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || "null");
    if (!saved || !Array.isArray(saved.rows) || saved.rows.length !== SIZE ||
        new Set(saved.rows.map(row => row.id)).size !== SIZE ||
        !saved.rows.every(row => byId.has(row.id) && /^[A-D]{4}$/.test(row.order) && new Set(row.order).size === 4) ||
        !GROUPS.every(g => saved.rows.filter(row => byId.get(row.id).group === g).length === 2)) return newAttempt();
    const answers = {}, confidence = {}, reviews = {};
    for (const {id} of saved.rows) {
      const flag = saved.confidence?.[id];
      if (Object.hasOwn(CONFIDENCE, flag)) confidence[id] = flag;
      const review = saved.reviews?.[id];
      const comment = typeof review?.comment === "string" ? review.comment.slice(0, COMMENT_LIMIT) : "";
      if (review?.unclear === true || comment.trim()) reviews[id] = { unclear: review?.unclear === true, comment };
      const choice = saved.answers?.[id];
      if (typeof choice === "string" && /^[A-D]{1,4}$/.test(choice) && new Set(choice).size === choice.length &&
          (byId.get(id).correct.length > 1 || choice.length === 1)) answers[id] = [...choice].sort().join("");
    }
    const restored = { rows:saved.rows, answers, confidence, reviews, graded:false };
    restored.graded = saved.graded === true && restored.rows.every(({id}) => isComplete(restored,id));
    return restored;
  } catch { return newAttempt(); }
}
let attempt = loadAttempt(), cards;
function update() {
  try { localStorage.setItem(KEY, JSON.stringify(attempt)); } catch {}
  const count = attempt.rows.filter(({id}) => isComplete(attempt,id)).length;
  $("#progress").max = SIZE;
  $("#progress").value = count;
  $("#progress-label").textContent = count + "/" + SIZE + " câu đã làm hoặc đánh dấu không biết";
}
function render() {
  root.replaceChildren();
  cards = new Map();
  for (const [i,row] of attempt.rows.entries()) {
    const q = byId.get(row.id), multi = q.correct.length > 1;
    const card = make("fieldset"), heading = make("div");
    heading.className = "question-head";
    card.id = "question-" + row.id;
    const badge = make("span", q.group);
    badge.className = "group";
    const title = make("h2", (i+1) + ". " + q.title);
    title.id = "question-title-" + row.id;
    card.setAttribute("aria-labelledby", title.id);
    heading.append(title, badge);
    card.append(heading);
    for (const paragraph of q.prompt.split("\n\n")) card.append(make("p", paragraph));
    const addCode = (code, caption) => {
      const pre = make("pre");
      pre.append(make("code", code));
      if (caption) {
        const block = make("figure"), label = make("figcaption", caption);
        block.className = "code-sample";
        block.append(label, pre);
        card.append(block);
      } else {
        card.append(pre);
      }
    };
    addCode(q.code, q.codeLabel);
    if (q.codeAfter) addCode(q.codeAfter, q.codeAfterLabel);
    const type = make("p", multi ? "Có nhiều đáp án đúng: chọn tất cả đáp án phù hợp." : "Chọn một đáp án.");
    type.className = "type-note";
    card.append(type);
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
    const selfCheck = make("div");
    selfCheck.className = "confidence";
    selfCheck.setAttribute("role", "group");
    selfCheck.setAttribute("aria-label", "Tự đánh giá câu " + (i+1));
    selfCheck.append(make("span", "Tự đánh giá (không ảnh hưởng điểm)"));
    const flags = Object.entries(CONFIDENCE).map(([value, text]) => {
      const label = make("label"), input = make("input");
      input.type = "checkbox";
      input.name = "c" + q.id;
      input.value = value;
      input.checked = attempt.confidence[q.id] === value;
      input.disabled = attempt.graded;
      label.append(input, make("span", text));
      selfCheck.append(label);
      return input;
    });
    card.append(selfCheck);
    const feedback = make("p");
    feedback.className = "feedback";
    feedback.hidden = true;
    card.append(feedback);
    const reviewBox = make("div"), unclearLabel = make("label"), unclear = make("input");
    const commentLabel = make("label", "Nhận xét (tùy chọn)"), comment = make("textarea");
    reviewBox.className = "review-box";
    reviewBox.setAttribute("role", "group");
    reviewBox.setAttribute("aria-label", "Góp ý câu " + (i+1));
    unclearLabel.className = "unclear";
    unclear.type = "checkbox";
    unclear.checked = attempt.reviews[q.id]?.unclear === true;
    unclearLabel.append(unclear, make("span", "Không hiểu đề"));
    comment.id = "comment-" + q.id;
    commentLabel.htmlFor = comment.id;
    comment.rows = 2;
    comment.maxLength = COMMENT_LIMIT;
    comment.placeholder = "Đề vướng chỗ nào, hoặc vì sao anh chọn đáp án này?";
    comment.value = attempt.reviews[q.id]?.comment || "";
    const saveReview = () => {
      if (unclear.checked || comment.value.trim()) {
        attempt.reviews[q.id] = { unclear: unclear.checked, comment: comment.value };
      } else {
        delete attempt.reviews[q.id];
      }
      update();
      if (attempt.graded) writeSheet();
    };
    unclear.addEventListener("change", saveReview);
    comment.addEventListener("input", saveReview);
    reviewBox.append(unclearLabel, commentLabel, comment);
    card.append(reviewBox);
    root.append(card);
    cards.set(q.id, {card, inputs, flags, feedback});
  }
  result.hidden = !attempt.graded;
  submit.disabled = attempt.graded;
  if (!attempt.graded) sheet.value = "";
  if (attempt.graded) showGrade(false);
  update();
}
function display(row, choices) {
  return [...row.order].flatMap((x,j) => choices.includes(x) ? [letters[j]] : []).join(", ");
}
function showGrade(focus) {
  const stats = Object.fromEntries(GROUPS.map(g => [g,0]));
  let correct = 0;
  for (const row of attempt.rows) {
    const q = byId.get(row.id), chosen = attempt.answers[q.id] || "", answer = q.correct;
    const pass = chosen === answer;
    if (pass) { correct++; stats[q.group]++; }
    const {card, inputs, flags, feedback} = cards.get(q.id);
    [...inputs, ...flags].forEach(input => { input.disabled = true; });
    card.dataset.grade = pass ? "right" : "wrong";
    feedback.replaceChildren(make("strong", pass ? "Đúng. " : chosen ? "Sai. " : "Bỏ qua. "), document.createTextNode(
      (chosen ? "Anh chọn " + display(row, chosen) + " · " : "") + "Đáp án " + display(row, answer) + ". " + q.explanation));
    feedback.hidden = false;
  }
  $("#grade").textContent = "Kết quả: " + correct + "/" + SIZE;
  $("#breakdown").textContent = GROUPS.map(g => g + " " + stats[g] + "/2").join(" · ");
  writeSheet();
  result.hidden = false;
  submit.disabled = true;
  if (focus) $("#grade").focus();
}
function writeSheet() {
  const reviewLines = [];
  const exportLines = attempt.rows.map((row,i) => {
    const q = byId.get(row.id), chosen = attempt.answers[q.id] || "";
    const marked = CONFIDENCE[attempt.confidence[q.id]], review = attempt.reviews[q.id];
    if (review) {
      reviewLines.push("#" + q.id + " · " + q.title + (review.unclear ? " · Không hiểu đề" : ""));
      if (chosen) {
        const selected = [...row.order].filter(letter => chosen.includes(letter))
          .map(letter => q.options[letters.indexOf(letter)]);
        reviewLines.push("  Đã chọn: " + selected.map(option => JSON.stringify(option)).join(" / "));
      }
      if (review.comment.trim()) {
        reviewLines.push(...review.comment.trim().split("\n").map((line,j) => (j ? "    " : "  Nhận xét: ") + line));
      }
    }
    return (i+1) + ". " + q.title + " (#" + q.id + ") · " +
      (chosen ? "Chọn " + display(row, chosen) + " · " + (chosen === q.correct ? "Đúng" : "Sai") : "Bỏ qua (0 điểm)") +
      (marked ? " · Tự đánh giá: " + marked : "");
  });
  const correct = attempt.rows.filter(({id}) => attempt.answers[id] === byId.get(id).correct).length;
  sheet.value = ".NET Backend Quiz v2 — " + correct + "/" + SIZE + "\n" +
    $("#breakdown").textContent + "\n" + exportLines.join("\n") +
    (reviewLines.length ? "\n\nGóp ý theo câu:\n" + reviewLines.join("\n") : "");
  copyState.textContent = "";
}
form.addEventListener("change", event => {
  if (attempt.graded) return;
  const id = Number(event.target.name?.slice(1));
  const entry = cards.get(id);
  if (!entry) return;
  if (entry.flags.includes(event.target)) {
    if (event.target.checked) {
      attempt.confidence[id] = event.target.value;
      for (const input of entry.flags) if (input !== event.target) input.checked = false;
    } else {
      delete attempt.confidence[id];
    }
  } else if (entry.inputs.includes(event.target)) {
    const selected = entry.inputs.filter(x => x.checked).map(x => x.value).sort().join("");
    if (selected) attempt.answers[id] = selected;
    else delete attempt.answers[id];
  } else return;
  notice.textContent = "";
  update();
});
form.addEventListener("submit", event => {
  event.preventDefault();
  if (attempt.graded) return;
  const missing = attempt.rows.filter(({id}) => !isComplete(attempt,id));
  if (missing.length) {
    notice.textContent = "Còn " + missing.length + " câu cần chọn đáp án hoặc đánh dấu không biết.";
    cards.get(missing[0].id).inputs[0].focus();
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
  if ((Object.keys(attempt.answers).length || Object.keys(attempt.confidence).length || Object.keys(attempt.reviews).length) && !window.confirm("Tạo đề mới sẽ thay bài hiện tại trên trình duyệt này. Tiếp tục?")) return;
  attempt = newAttempt(attempt.rows);
  notice.textContent = "";
  copyState.textContent = "";
  render();
  cards.get(attempt.rows[0].id).inputs[0].focus();
});
render();

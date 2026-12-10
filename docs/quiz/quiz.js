"use strict";
const bank = [
  {
    "id": 1,
    "group": "Debug",
    "title": "Tính phụ phí theo tỷ lệ phần trăm",
    "prompt": "Theo yêu cầu, phụ phí bằng 5% của số tiền 199. Đoạn C# dưới đây thực tế gán giá trị nào cho surcharge?",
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
    "prompt": "Chương trình in ra gì? Các phần tử trong mảng items giữ nguyên trong suốt đoạn mã.",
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
    "title": "Khối catch có bắt được lỗi từ Task không?",
    "prompt": "Khi gọi FooAsync(), hàm trả về một Task ngay và không ném lỗi tại chỗ. Task đó đã thất bại với HttpRequestException.\n\nKhi đoạn mã bên ngoài chạy await LoadAsync(), khối catch trong LoadAsync() có bắt được lỗi không? Đoạn mã bên ngoài nhận được kết quả hay ngoại lệ?",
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
    "prompt": "Hai đơn có thể có cùng CreatedAt. Dữ liệu giữ nguyên giữa các lần lấy trang, nhưng thứ tự giữa các đơn trùng CreatedAt có thể thay đổi. Cách sửa nhỏ nhất để giữ thứ tự ổn định mà vẫn ưu tiên đơn mới nhất là gì?",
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
    "title": "Điều tra API chậm sau khi triển khai",
    "prompt": "Sau khi triển khai, thời gian phản hồi ở phân vị 95 (p95) tăng, còn tỷ lệ tìm thấy dữ liệu trong cache giảm. Lượng request gần như không đổi.\n\nCần so sánh số liệu nào để biết ứng dụng phải truy vấn DB nhiều hơn vì cache thiếu dữ liệu hay từng truy vấn mất nhiều thời gian hơn?",
    "code": "GET /api/products\np95:           140 ms → 1.6 s\nSQL CPU:          36% → 80%\nCache hit rate:   92% → 35%\nTraffic:          gần như không đổi",
    "options": [
      "Tăng timeout SQL ngay để xác nhận timeout là nguyên nhân.",
      "So sánh trace cache-hit/miss và số lượt gọi + thời gian từng truy vấn SQL trước/sau deploy.",
      "Xóa toàn bộ cache để loại khả năng cache cũ.",
      "Tạo index cho bảng lớn nhất rồi kiểm tra lại p95."
    ],
    "correct": "B",
    "explanation": "So sánh số truy vấn trên mỗi yêu cầu và độ trễ của từng loại truy vấn trước và sau triển khai. Ghép với kết quả đọc bộ nhớ đệm để biết vì sao số lượt gọi DB tăng."
  },
  {
    "id": 6,
    "group": "Investigate",
    "title": "Hai request cùng cập nhật số lượng trong kho",
    "prompt": "Hai request cùng mua một đơn vị của cùng một mặt hàng. Cả hai lệnh UPDATE báo thành công, nhưng số lượng còn trong kho chỉ giảm một đơn vị.\n\nDấu vết nào cho thấy hai request đã dùng cùng một số lượng ban đầu để tính số lượng còn lại?",
    "options": [
      "Log cho thấy hai request cùng chạy trên một instance.",
      "Cả hai SQL command mất khoảng 10 ms.",
      "Tồn sai biến mất khi QA thử gửi request tuần tự.",
      "Trace cùng SKU cho thấy cả hai dựa trên cùng giá trị cũ và UPDATE thứ hai không kiểm tra phiên bản."
    ],
    "correct": "D",
    "explanation": "Ví dụ, với cùng một SKU, A và B đều đọc tồn là 10. Nếu cả hai tính 10 − 1 rồi ghi 9 mà không kiểm phiên bản, lần ghi sau dùng lại số cũ và làm mất một lượt trừ."
  },
  {
    "id": 7,
    "group": "Investigate",
    "title": "Hai truy vấn dùng chung một DbContext",
    "prompt": "Hai phương thức bên dưới dùng chung một DbContext. Đôi lúc API báo lỗi vì một thao tác mới bắt đầu khi thao tác trước chưa kết thúc.\n\nNên thử thế nào để biết lỗi có phải do hai truy vấn chạy cùng lúc hay không?",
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
    "explanation": "Giờ Việt Nam đi trước UTC 7 giờ. Lùi cả hai mốc nửa đêm 7 giờ. Khoảng kết quả lấy mốc đầu và bỏ mốc cuối.",
    "codeLabel": "Điều kiện lọc"
  },
  {
    "id": 9,
    "group": "Design",
    "title": "Ứng dụng dừng giữa lúc lưu đơn và gửi event",
    "prompt": "API lưu đơn vào DB rồi gửi sự kiện OrderCreated. Ứng dụng có thể dừng giữa hai bước. Nếu gửi lại, hệ thống nhận có thể nhận cùng một sự kiện nhiều lần.\n\nThiết kế nào giúp tránh bỏ sót sự kiện và tránh xử lý lặp?",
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
    "prompt": "Nếu chưa nhận được phản hồi, client có thể gửi lại request cho cùng một giao dịch thanh toán. API chạy nhiều instance và cổng thanh toán hỗ trợ Idempotency-Key để nhận ra request lặp. Làm sao để khách chỉ bị tính tiền một lần?",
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
    "prompt": "Khi triển khai lần lượt từng instance, bản API cũ vẫn đọc và ghi CustomerNote, còn bản mới cần chuyển sang DeliveryNote. Cả hai dùng chung DB.\n\nNên đổi cột theo trình tự nào để dữ liệu vẫn nhất quán trong lúc hai phiên bản cùng hoạt động?",
    "code": "-- Trạng thái cũ\nOrders.CustomerNote\n\n-- Đích muốn chuyển sang\nOrders.DeliveryNote",
    "options": [
      "Đổi tên cột trong migration trước rồi deploy tất cả instance.",
      "Thêm cột mới. Giữ hai cột đồng bộ ngay cả khi bản cũ ghi, điền dữ liệu lịch sử và kiểm tra trước khi chuyển luồng đọc. Xóa cột cũ khi hết phụ thuộc.",
      "Cho mỗi phiên bản ghi vào một cột độc lập và xóa cột cũ ngay sau backfill.",
      "Đổi tên cột sau khi instance mới đầu tiên báo healthy."
    ],
    "correct": "B",
    "explanation": "Phải đồng bộ cả các lần ghi từ bản cũ trong lúc chuyển tiếp. Có thể dùng một bản chuyển tiếp, hoặc đồng bộ tại DB nếu phiên bản cũ chưa thể đổi."
  },
  {
    "id": 12,
    "group": "Design",
    "title": "Khôi phục dữ liệu từ bản sao lưu",
    "prompt": "Hệ thống sao lưu DB mỗi đêm. Yêu cầu là khôi phục được dịch vụ trong vòng hai giờ sau sự cố. Làm gì để biết quy trình hiện tại đáp ứng yêu cầu?",
    "options": [
      "Kiểm tra tác vụ sao lưu báo thành công mỗi ngày.",
      "So sánh kích thước hai bản sao lưu gần nhất.",
      "Khôi phục thử trên môi trường cô lập, xác minh dữ liệu và đo tổng thời gian.",
      "Giảm thời gian lưu giữ bản sao lưu."
    ],
    "correct": "C",
    "explanation": "Chỉ diễn tập khôi phục mới kiểm tra được cả tính dùng được của bản sao lưu lẫn thời gian đưa dịch vụ trở lại."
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
    "prompt": "Kết quả phải có một dòng cho mỗi khách hàng. Với khách chưa đặt đơn, số đơn phải bằng 0. o.OrderId là khóa chính của đơn hàng.\n\nThay /* count */ trong SELECT bằng biểu thức nào?",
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
    "prompt": "API cần lấy tối đa 20 sản phẩm theo thứ tự ổn định và chỉ cần Id với Name. Đoạn mã hiện tại tải tất cả sản phẩm rồi mới xử lý.\n\nChọn hai thay đổi trong truy vấn EF Core để DB thực hiện việc chọn cột, sắp xếp và giới hạn số dòng.",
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
    "prompt": "Cần lấy đúng một ngày UTC. Cột CreatedAtUtc có index và điều kiện lọc phải so sánh trực tiếp trên cột này, không gọi hàm trên cột. Điều kiện SQL nào đáp ứng yêu cầu?",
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
    "prompt": "Hai request đọc cùng một đơn hàng và thấy cùng giá trị RowVersion. Request đầu lưu thành công, nên RowVersion trong DB đã đổi.\n\nKhi request thứ hai sửa đơn và gọi SaveChangesAsync() với RowVersion đã đọc trước đó, EF Core làm gì?",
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
    "codeLabel": "Điều kiện đúng",
    "codeAfterLabel": "Hai phiên bản sai cần kiểm thử riêng",
    "codeAfter": "// Lỗi 1: Chỉ đổi điều kiện ở mốc đầu\nbool Included(DateTime t) => t > start && t < end;\n\n// Lỗi 2: Chỉ đổi điều kiện ở mốc cuối\nbool Included(DateTime t) => t >= start && t <= end;"
  },
  {
    "id": 22,
    "group": "Testing",
    "title": "Kiểm thử đúng thời điểm hết hạn",
    "prompt": "Hàm coi dữ liệu là hết hạn khi giờ hiện tại bằng hoặc muộn hơn expiresAtUtc. Bài test cần kiểm đúng trường hợp giờ hiện tại bằng expiresAtUtc, bất kể test chạy lúc nào.\n\nNên sửa hàm thế nào để bài test tự đặt được giờ hiện tại?",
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
    "prompt": "Bài test cần kiểm cách SQL Server so sánh chuỗi theo collation đã cấu hình và chạy transaction thật. Nên chọn môi trường kiểm thử nào?",
    "code": "await using var tx = await db.Database.BeginTransactionAsync(ct);\nvar x = await db.Products.SingleAsync(p => p.Code == code, ct);",
    "options": [
      "Mock IQueryable bằng một List rồi chạy LINQ.",
      "EF Core InMemory với cùng tên DB.",
      "SQLite in-memory dù collation khác SQL Server.",
      "SQL Server test riêng với schema và collation tương đương production."
    ],
    "correct": "D",
    "explanation": "Dùng SQL Server thử nghiệm với cấu trúc bảng và collation tương đương môi trường thật. SQLite và LINQ trong bộ nhớ không xác nhận được cách SQL Server so chuỗi và xử lý giao dịch."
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
    "title": "Thời điểm bắt đầu đọc ID tiếp theo",
    "prompt": "Giả sử có ba ID và mỗi lần đọc đều thành công. Vòng lặp gọi ReadAsync cho ID thứ hai vào lúc nào so với lúc đọc xong ID đầu tiên?",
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
    "title": "Dùng lại cùng một danh sách trong hai bản ghi",
    "prompt": "Hai phiếu dùng chung một danh sách ghi chú kiểu List<string>. Bạn thêm một ghi chú vào danh sách qua phiếu thứ nhất. Khi đọc danh sách từ phiếu thứ hai, bạn sẽ thấy gì?",
    "options": [
      "Danh sách vẫn rỗng vì hai phiếu là hai object khác nhau.",
      "Cũng thấy ghi chú mới vì cả hai cùng tham chiếu một danh sách.",
      "Chỉ thấy ghi chú nếu gán lại thuộc tính của phiếu thứ hai.",
      "Thao tác thêm bị từ chối vì danh sách đã có hai nơi tham chiếu."
    ],
    "correct": "B",
    "explanation": "Tạo hai object chứa cùng một tham chiếu không tạo ra hai bản sao của danh sách."
  },
  {
    "id": 27,
    "group": "Debug",
    "title": "Cộng tiền trước hay làm tròn từng dòng trước?",
    "prompt": "Hóa đơn có hai dòng, mỗi dòng có số tiền 1.005 như trong đoạn C# bên dưới. Quy tắc là cộng cả hai dòng trước, rồi làm tròn tổng đến hai chữ số sau dấu thập phân. Nếu giá trị nằm đúng giữa hai mức, dùng AwayFromZero, tức chọn mức xa số 0 hơn.\n\nĐoạn mã hiện tại cho tổng bao nhiêu? Nếu tính theo quy tắc trên thì tổng là bao nhiêu?",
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
    "title": "Chuỗi rỗng với toán tử ??",
    "prompt": "API dùng biểu thức name ?? \"Khách\" để lấy tên hiển thị. Client gửi name là chuỗi rỗng \"\". Kết quả của biểu thức là gì?",
    "options": [
      "Chuỗi rỗng.",
      "Chuỗi Khách.",
      "Giá trị null.",
      "Một ngoại lệ vì name thiếu nội dung."
    ],
    "correct": "A",
    "explanation": "Toán tử ?? chỉ dùng giá trị bên phải khi vế trái là null. Chuỗi rỗng vẫn là một giá trị."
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
    "prompt": "source là một iterator trong bộ nhớ. Mỗi khi chương trình bắt đầu duyệt source từ đầu, bộ đếm tăng một lần.\n\nĐoạn mã dùng cùng biến active để đếm rồi in kết quả. Vì sao bộ đếm tăng hai lần?",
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
    "prompt": "Báo cáo phải liệt kê mọi khách hàng và ghép các đơn có trạng thái Paid nếu có. Truy vấn dưới đây lại bỏ khách chưa có đơn Paid.\n\nVì sao khách bị bỏ và cần đặt điều kiện trạng thái ở đâu?",
    "code": "SELECT c.Id, o.Id\nFROM Customers c\nLEFT JOIN Orders o ON o.CustomerId = c.Id\nWHERE o.Status = 'Paid';",
    "options": [
      "LEFT JOIN yêu cầu DISTINCT.",
      "Cột Id phải đặt alias để tránh mất dòng.",
      "SQL Server mặc định chạy INNER JOIN nếu không có ORDER BY.",
      "WHERE chỉ giữ dòng có o.Status = 'Paid'. Đưa điều kiện trạng thái vào ON để giữ mọi khách."
    ],
    "correct": "D",
    "explanation": "WHERE loại cả khách không có đơn lẫn khách chỉ có đơn chưa thanh toán. Đưa điều kiện vào ON giúp LEFT JOIN chỉ ghép đơn Paid và vẫn trả dòng của mọi khách hàng.",
    "codeLabel": "Truy vấn hiện tại"
  },
  {
    "id": 33,
    "group": "Investigate",
    "title": "Một API kho hàng phát sinh 41 query",
    "prompt": "Một request lấy danh sách 40 kho. Trace cho thấy ứng dụng chạy một truy vấn để lấy danh sách kho, rồi chạy thêm một truy vấn cho mỗi kho để lấy các mặt hàng.\n\nBạn sẽ xem đoạn mã nào và đo lại gì sau khi thử sửa?",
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
    "prompt": "Endpoint chậm hơn, nhưng chưa rõ thời gian chủ yếu nằm ở bước truy vấn DB, chờ dịch vụ HTTP bên ngoài hay chuyển kết quả sang JSON. Nên đo gì trước?",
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
    "title": "Tìm nguyên nhân cấu hình bị ghi đè",
    "prompt": "Tệp cấu hình đặt BatchSize là 100, nhưng log lúc khởi động cho thấy ứng dụng dùng giá trị 20. Giá trị từ biến môi trường hoặc tham số dòng lệnh có thể được ưu tiên hơn giá trị trong tệp. Bạn sẽ kiểm tra gì trước?",
    "options": [
      "Số bản ghi của lô hàng gần nhất.",
      "Thời gian đọc tệp cấu hình.",
      "Giá trị BatchSize từ mỗi nguồn và thứ tự ưu tiên cấu hình thực tế.",
      "Thông số CPU lúc ứng dụng khởi động."
    ],
    "correct": "C",
    "explanation": "So các nguồn đang hoạt động và thứ tự ưu tiên sẽ chỉ ra nguồn nào cung cấp giá trị cuối cùng."
  },
  {
    "id": 36,
    "group": "Investigate",
    "title": "Điều tra menu hiển thị khác nhau giữa hai tổ chức",
    "prompt": "Hai tổ chức dùng cùng phiên bản ứng dụng và cùng loại trình duyệt. Thành viên ở một tổ chức thấy menu khác với cấu hình họ mong đợi. Dựa vào thông tin về hai tài khoản bên dưới, bạn sẽ so sánh gì trước?",
    "code": "A: feature=on, userType=Guest\nB: feature=on, userType=Member",
    "options": [
      "Chạy benchmark đa luồng CPU.",
      "Đổi DNS vì endpoint giống nhau.",
      "Xóa cấu hình ở cả hai tổ chức rồi thử lại.",
      "Tái hiện cùng thao tác rồi so cấu hình thực tế và vai trò của tài khoản ở hai tổ chức."
    ],
    "correct": "D",
    "explanation": "Cấu hình của tổ chức và vai trò của người dùng đều có thể ảnh hưởng đến menu. So sánh trong cùng một tình huống giúp khoanh vùng khác biệt."
  },
  {
    "id": 37,
    "group": "Investigate",
    "title": "Điều tra deadlock trong SQL Server",
    "prompt": "Hai transaction đang giữ khóa mà bên kia cần. SQL Server báo deadlock và chọn một transaction để hủy. Xem dữ liệu nào để biết mỗi transaction giữ khóa nào và đang chờ khóa nào?",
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
    "prompt": "Khi nhiều request đến cùng lúc, bước mở kết nối DB bằng OpenAsync() mất nhiều thời gian hơn, còn thời gian chạy SELECT gần như giữ nguyên. Bạn sẽ kiểm tra gì tiếp?",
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
    "title": "Phân biệt lỗi DNS và lỗi máy chủ",
    "prompt": "Ứng dụng báo không tìm được địa chỉ IP cho api.partner.example và chưa nhận được phản hồi HTTP. Bạn sẽ kiểm tra gì trước để tìm nguyên nhân?",
    "options": [
      "Tăng timeout của truy vấn SQL.",
      "Đọc log xử lý HTTP ở máy chủ đối tác trước.",
      "Thử phân giải đúng tên miền từ môi trường chạy ứng dụng và kiểm cấu hình DNS tại đó.",
      "Gửi thử JSON ngắn hơn."
    ],
    "correct": "C",
    "explanation": "Lỗi xảy ra khi tìm địa chỉ máy chủ. Thử từ chính môi trường chạy giúp kiểm đúng cấu hình và đường truy cập DNS."
  },
  {
    "id": 40,
    "group": "Investigate",
    "title": "Phân biệt client ngắt kết nối và hết thời gian chờ",
    "prompt": "Dịch vụ dùng hai token hủy riêng: một token báo client ngắt kết nối, một token báo hết thời gian chờ. Cả hai trường hợp đều có thể gây ra OperationCanceledException.\n\nLog cần ghi gì để phân biệt hai nguyên nhân?",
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
    "prompt": "Một BackgroundService chạy lâu và xử lý nhiều job. AppDbContext được đăng ký scoped, nghĩa là mỗi DI scope có một instance riêng.\n\nVới mỗi job, worker nên tạo DbContext ở bước nào và giải phóng nó khi nào?",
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
    "title": "Tiếp tục nhập CSV sau khi worker dừng",
    "prompt": "Worker nhập từng dòng của một tệp CSV và lưu mỗi dòng trong một transaction riêng. Khi chạy lại sau sự cố, worker dùng cùng mã lần nhập và cùng tệp có số dòng giữ nguyên. Nên xử lý thế nào để tiếp tục mà không ghi trùng những dòng đã lưu?",
    "options": [
      "Chỉ lưu tổng số dòng đã đọc ở cuối tệp.",
      "Đánh dấu cả tệp đã nhập ngay trước khi bắt đầu.",
      "Lưu dấu đã nhập theo mã lần nhập và số dòng trong cùng transaction với dữ liệu của dòng.",
      "Chạy lại các dòng kể từ vị trí lưu trong bộ nhớ của worker."
    ],
    "correct": "C",
    "explanation": "Ghi dữ liệu và dấu hoàn tất cùng nhau giúp lần chạy lại nhận ra chính xác các dòng đã lưu."
  },
  {
    "id": 44,
    "group": "Design",
    "title": "Cấu hình quyền lợi theo từng câu lạc bộ",
    "prompt": "Các câu lạc bộ có quy tắc khác nhau để quyết định thành viên được hưởng quyền lợi nào và nút hiển thị chữ gì. Các bước xử lý còn lại giống nhau.\n\nNên tổ chức các quy tắc riêng thế nào để kiểm thử từng câu lạc bộ mà vẫn dùng chung các bước xử lý?",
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
    "prompt": "Một sản phẩm có bản tiếng Việt và tiếng Anh trong cùng một câu lạc bộ. Hai bản dịch dùng chung khóa bộ nhớ đệm, nên API đôi lúc trả sai ngôn ngữ. Nên đổi gì?",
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
    "prompt": "Hai request cùng mua một đơn vị của cùng một SKU, trong khi kho chỉ còn một đơn vị. Ứng dụng chạy hai instance dùng chung DB, và mỗi SKU có đúng một dòng lưu số lượng tồn kho. Chọn cách bảo đảm chỉ một request thành công.",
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
    "title": "Giới hạn thời gian khi thử lại",
    "prompt": "API có tổng cộng 3 giây cho lần gọi đầu, thời gian chờ và mọi lần thử lại. Lần đầu gặp lỗi tạm thời sau 2,6 giây.\n\nNếu thử lại, API nên dựa vào mốc nào để đặt thời hạn cho lần tiếp theo?",
    "options": [
      "Mỗi attempt tự tạo timeout 3 s từ đầu.",
      "Bỏ giới hạn thời gian khi bắt đầu retry.",
      "Giữ deadline chung, dùng thời gian còn lại để quyết định có retry không.",
      "Retry vô hạn nếu chưa nhận response."
    ],
    "correct": "C",
    "explanation": "Toàn bộ lượt gọi chỉ còn khoảng 0,4 giây. Thời gian chờ trước khi thử lại và thời gian gọi lần mới đều phải nằm trong phần còn lại."
  },
  {
    "id": 48,
    "group": "Design",
    "title": "Giới hạn tác động khi dịch vụ phụ bị chậm",
    "prompt": "Trang chi tiết sản phẩm có phần gợi ý tùy chọn. Trang phải hiển thị thông tin chính của sản phẩm đúng hạn, kể cả khi dịch vụ gợi ý phản hồi chậm. Nên xử lý thế nào?",
    "options": [
      "Chờ phần gợi ý xong rồi trả toàn bộ nội dung.",
      "Dùng chung một timeout dài cho mọi bước.",
      "Thử lại phần gợi ý đến khi có kết quả.",
      "Đặt thời hạn ngắn trong ngân sách chung và trả thông tin chính khi phần gợi ý quá hạn."
    ],
    "correct": "D",
    "explanation": "Phần tùy chọn có giới hạn thời gian riêng, nên sự cố của nó không kéo dài thời gian trả thông tin chính."
  },
  {
    "id": 49,
    "group": "API",
    "title": "Trả kết quả sau thao tác xóa",
    "prompt": "API đã xóa nhãn thành công. Theo hợp đồng API, phản hồi thành công có phần nội dung để trống. Mã trạng thái HTTP nào diễn đạt rõ nhất kết quả đó?",
    "options": [
      "204 No Content.",
      "202 Accepted.",
      "404 Not Found.",
      "304 Not Modified."
    ],
    "correct": "A",
    "explanation": "204 xác nhận thao tác đã hoàn tất và phản hồi không có body."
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
    "title": "Chọn kiểu dữ liệu cho phản hồi",
    "prompt": "Endpoint có thể trả JSON hoặc CSV. Hợp đồng quy định tôn trọng Accept nếu client chỉ yêu cầu một kiểu được hỗ trợ. Client gửi Accept: text/csv. Server nên trả gì?",
    "options": [
      "JSON với Content-Type: text/csv.",
      "CSV với Content-Type: application/json.",
      "CSV với Content-Type: text/csv.",
      "JSON và chỉ đổi phần mở rộng của URL."
    ],
    "correct": "C",
    "explanation": "Accept mô tả kiểu phản hồi client muốn. Content-Type cho biết kiểu dữ liệu thật của phản hồi."
  },
  {
    "id": 52,
    "group": "API",
    "title": "Báo kiểu nội dung gửi lên không hỗ trợ",
    "prompt": "Endpoint chỉ nhận request body có Content-Type: application/json. Client gửi tệp với Content-Type: application/xml. Status nào mô tả chính xác việc từ chối kiểu nội dung này?",
    "options": [
      "406 Not Acceptable.",
      "409 Conflict.",
      "422 Unprocessable Content.",
      "415 Unsupported Media Type."
    ],
    "correct": "D",
    "explanation": "415 nói về định dạng nội dung client gửi mà endpoint không hỗ trợ."
  },
  {
    "id": 53,
    "group": "API",
    "title": "Phản hồi API khi pageSize vượt giới hạn",
    "prompt": "Hợp đồng API yêu cầu báo lỗi đầu vào nếu pageSize nằm ngoài khoảng từ 1 đến 50. Với request bên dưới, chọn mã HTTP và nội dung lỗi phù hợp.",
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
    "prompt": "API tạo ảnh xem trước ngay trong HTTP request. Việc tạo lại toàn bộ ảnh thu nhỏ được giao cho worker qua hàng đợi.\n\nNếu client ngắt kết nối, việc tạo ảnh xem trước không cần tiếp tục. Job trong hàng đợi vẫn phải chạy dù request đã kết thúc. Mỗi việc nên dùng CancellationToken nào?",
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
    "title": "Thêm giá trị trạng thái vào hợp đồng JSON",
    "prompt": "API trả status là một chuỗi. Client cũ chỉ chấp nhận Paid và Pending, rồi báo lỗi khi gặp giá trị khác. API dự định trả Refunded. Cần xử lý thế nào trước khi gửi giá trị mới cho client cũ?",
    "options": [
      "Chỉ đổi thứ tự các trường trong JSON.",
      "Cập nhật client để xử lý giá trị mới hoặc chỉ cung cấp giá trị đó qua hợp đồng mà client đã chọn dùng.",
      "Đổi Refunded sang chữ thường, các client cũ sẽ tự hiểu.",
      "Khai báo Refunded trong tài liệu rồi triển khai server ngay."
    ],
    "correct": "B",
    "explanation": "Thêm giá trị vào tập hữu hạn có thể làm bộ đọc nghiêm ngặt báo lỗi, dù kiểu dữ liệu vẫn là chuỗi."
  },
  {
    "id": 56,
    "group": "API",
    "title": "Chọn dữ liệu cho cursor khi đơn hàng trùng giờ",
    "prompt": "API sắp xếp theo CreatedAt giảm dần, nếu trùng thì theo Id giảm dần. Cursor đánh dấu vị trí bắt đầu lấy trang tiếp theo. Cursor cần lưu những giá trị nào của dòng cuối trang hiện tại?",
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
    "prompt": "API trả trang 2 của danh sách đơn Paid. Trường total phải đếm tất cả các đơn Paid, kể cả các đơn ở trang khác. Nên viết truy vấn đếm và truy vấn lấy trang 2 thế nào?",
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
    "title": "Tìm bản ghi có cột NULL",
    "prompt": "Bảng Tickets có cột ClosedAt cho phép NULL. Cần lấy các phiếu chưa đóng, tức ClosedAt chưa có giá trị. Điều kiện SQL nào đúng?",
    "options": [
      "WHERE ClosedAt = NULL",
      "WHERE ClosedAt IS NULL",
      "WHERE ClosedAt <> NULL",
      "WHERE ClosedAt IS NOT NULL"
    ],
    "correct": "B",
    "explanation": "IS NULL kiểm tra trực tiếp giá trị thiếu. Phép so sánh bằng với NULL không cho kết quả TRUE."
  },
  {
    "id": 59,
    "group": "SQL/EF Core",
    "title": "Lọc theo hàm C# mà EF Core không dịch được",
    "prompt": "EF Core không dịch được hàm C# tự viết Normalize() sang SQL. Cần thay đổi gì để DB vẫn lọc theo tên đã chuẩn hóa?",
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
    "prompt": "Truy vấn LINQ sắp đơn hàng theo CreatedAt giảm dần, sau đó theo Id giảm dần. Đơn cuối của trang hiện tại có CreatedAt = t và Id = id.\n\nĐiều kiện Where nào chọn đúng các đơn nằm sau đơn đó theo thứ tự đã cho?",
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
    "prompt": "Một blog có 10 bài viết và 6 người đóng góp. Truy vấn nối cả hai bảng con với Blog theo BlogId, không lọc thêm và không dùng DISTINCT.\n\nNgay sau hai phép JOIN, SQL trả bao nhiêu dòng cho blog này?",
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
    "prompt": "EF Core đang bật tracking và query không dùng AsNoTracking(). Mỗi phần tử trong kết quả là một đối tượng ẩn danh chứa entity Blog và giá trị Url.\n\nEF Core có theo dõi thay đổi của entity Blog trong kết quả này không?",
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
    "title": "Hoàn tác hai thay đổi khi ghi lỗi",
    "prompt": "Chuyển 5 điểm từ tài khoản A sang B. Lệnh trừ ở A đã chạy, nhưng lệnh cộng ở B thất bại. Cần cơ chế nào để A không bị trừ điểm một mình?",
    "options": [
      "Hai transaction riêng, mỗi lệnh tự commit.",
      "Chạy lệnh cộng trước để giảm xác suất lỗi.",
      "Một transaction cho cả hai lệnh, rollback nếu bất kỳ lệnh nào lỗi.",
      "Chạy các lệnh cách nhau một giây."
    ],
    "correct": "C",
    "explanation": "Khi dùng chung một transaction và chỉ commit sau cả hai lệnh, có thể hoàn tác lệnh đã chạy nếu lệnh còn lại lỗi."
  },
  {
    "id": 64,
    "group": "SQL/EF Core",
    "title": "Lọc tổng số đơn theo từng khách",
    "prompt": "Cần lấy những khách hàng có ít nhất 3 đơn Paid. Bảng Orders có CustomerId và Status. Chọn hai thành phần SQL: một để lọc đơn trước khi nhóm theo khách hàng và một để lọc kết quả sau khi nhóm.",
    "options": [
      "WHERE Status = 'Paid' trước GROUP BY.",
      "WHERE COUNT(*) >= 3 trước GROUP BY.",
      "HAVING Status = 'Paid' để loại từng dòng đơn.",
      "HAVING COUNT(*) >= 3 sau GROUP BY CustomerId."
    ],
    "correct": "AD",
    "explanation": "WHERE lọc từng dòng đơn trước. HAVING áp điều kiện trên số dòng đã gom cho mỗi khách."
  },
  {
    "id": 65,
    "group": "SQL/EF Core",
    "title": "Dữ liệu thay đổi giữa lúc đếm và lấy trang",
    "prompt": "API chạy hai query: một để đếm tổng số đơn, một để lấy một trang. Nếu có đơn mới được thêm vào giữa hai query, số đếm và danh sách có thể được tính từ hai trạng thái khác nhau của DB.\n\nSQL Server đã bật ALLOW_SNAPSHOT_ISOLATION. Cần chạy hai query thế nào để cả hai đọc cùng một phiên bản dữ liệu?",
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
    "title": "Kiểm thử không gửi thông báo khi lưu thất bại",
    "prompt": "Bài test thay kho lưu trữ và bộ gửi email bằng hai đối tượng giả lập riêng. Cần xác nhận dịch vụ không gửi email nếu lưu thất bại.\n\nChọn hai bước trực tiếp kiểm tra hành vi này.",
    "options": [
      "Cấu hình fake lưu trữ báo lỗi khi lưu.",
      "Cấu hình lưu thành công rồi kiểm có email.",
      "Gọi service và xác nhận lỗi được báo ra, đồng thời số lần gửi email bằng 0.",
      "Chỉ xác nhận địa chỉ email có cú pháp hợp lệ."
    ],
    "correct": "AC",
    "explanation": "Phải kích hoạt đúng nhánh lỗi và kiểm hành vi quan sát được là không gửi email."
  },
  {
    "id": 67,
    "group": "Testing",
    "title": "Kiểm thử giới hạn độ dài tên",
    "prompt": "Tên hợp lệ khi có từ 1 đến 50 ký tự. Cần bắt riêng hai lỗi có thể có: từ chối tên dài đúng 50 và chấp nhận tên dài 51. Chọn hai trường hợp.",
    "options": [
      "Tên dài 49 ký tự phải bị từ chối.",
      "Tên dài 50 ký tự phải được chấp nhận.",
      "Tên dài 51 ký tự phải bị từ chối.",
      "Tên dài 52 ký tự phải được chấp nhận."
    ],
    "correct": "BC",
    "explanation": "Hai giá trị sát ranh giới bắt được từng lỗi lệch một đơn vị như mô tả."
  },
  {
    "id": 68,
    "group": "Testing",
    "title": "Chọn dữ liệu để phát hiện sắp xếp sai",
    "prompt": "Hàm trả giá sản phẩm theo thứ tự thấp đến cao. Ca test chỉ dùng [10, 20, 30] nên vẫn qua khi hàm trả nguyên đầu vào. Ca nào phát hiện trực tiếp lỗi đó?",
    "options": [
      "Đưa [] và kỳ vọng [].",
      "Đưa [20] và kỳ vọng [20].",
      "Đưa [30, 10, 20] và kỳ vọng [10, 20, 30].",
      "Đưa [10, 20, 30] và chỉ kiểm có 3 phần tử."
    ],
    "correct": "C",
    "explanation": "Đầu vào chưa được sắp giúp phân biệt hàm sắp xếp đúng với hàm trả nguyên thứ tự ban đầu."
  },
  {
    "id": 69,
    "group": "Testing",
    "title": "Kiểm thử thứ tự phân trang với dữ liệu trùng giờ",
    "prompt": "API trả hai đơn mỗi trang, sắp theo CreatedAt giảm dần rồi Id giảm dần. Dữ liệu test hiện chưa có đơn nào trùng CreatedAt.\n\nNên thêm những đơn nào và kiểm tra thứ tự trên hai trang thế nào để phát hiện lỗi?",
    "options": [
      "Thêm 100 dòng timestamp khác nhau.",
      "Assert chỉ HTTP 200 cả hai trang.",
      "Chỉ thử pageSize bằng tổng số hàng.",
      "Tạo các bản ghi cùng thời điểm nằm vắt qua hai trang. Kiểm tra danh sách ID cụ thể theo đúng thứ tự ở cả hai trang."
    ],
    "correct": "D",
    "explanation": "Ví dụ, ba đơn #12, #11 và #10 có cùng CreatedAt. Trang 1 phải có [12, 11] và trang 2 phải có [10]. Một lần chạy ra đúng thứ tự chưa chứng minh DB luôn dùng tiêu chí Id."
  },
  {
    "id": 70,
    "group": "Testing",
    "title": "Kiểm tra worker không gửi quá số lần cho phép",
    "prompt": "Worker được gửi tối đa ba lần, tính cả lần đầu. Bài test có thể dùng fake để bỏ qua thời gian chờ thật giữa các lần gửi. Ca test nào phát hiện được việc worker gọi lần thứ tư?",
    "options": [
      "Cho fake gửi luôn báo lỗi. Kiểm lỗi cuối và đúng ba lần gọi.",
      "Cho fake thành công ngay và chỉ kiểm không có lỗi.",
      "Cho fake thành công ở lần hai và chỉ kiểm kết quả.",
      "Cho fake luôn lỗi và chỉ kiểm có ít nhất một lần gọi."
    ],
    "correct": "A",
    "explanation": "Khi mọi lần đều thất bại, worker sẽ chạm giới hạn. Kiểm đúng số lần gọi bắt được lỗi thử quá giới hạn."
  },
  {
    "id": 71,
    "group": "Testing",
    "title": "Kiểm thử HTTP với dịch vụ ngoài được thay bằng fake",
    "prompt": "Cần gửi HTTP request vào ứng dụng ASP.NET Core để dùng routing, middleware và DI thật, rồi kiểm tra JSON phản hồi. Khi chạy test, dịch vụ bên ngoài phải được thay bằng fake. Nên thiết lập bài test thế nào?",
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
    "prompt": "Repository giả lập trong bài test luôn báo thành công, nên test hiện tại không phát hiện được việc quên SaveChangesAsync(). Nên viết bài test nào để biết đơn đã thực sự được lưu vào DB?",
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
    "prompt": "Khi nhận số lượng âm, API phải trả 400 và giữ nguyên dữ liệu. Ngoài mã 400, cần kiểm tra gì để chắc rằng request này không tạo hoặc sửa bản ghi?",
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
    "title": "Kiểm thử sự kiện do worker gửi",
    "prompt": "Sau khi đặt hàng, worker gửi sự kiện ở chế độ nền. Ngay khi thao tác đặt hàng hoàn tất, worker có thể vẫn chưa gửi xong.\n\nBài test nên chờ tín hiệu nào thay vì đợi một khoảng thời gian cố định?",
    "code": "await orderService.PlaceAsync(order, ct);",
    "options": [
      "Chờ fake subscriber báo đã nhận event. Đặt giới hạn chờ để test báo lỗi nếu tín hiệu không tới.",
      "Sleep cố định 50 ms trên mọi máy.",
      "Đợi 10 giây rồi tin event đã được gửi, không check.",
      "Đổi Task nền thành async void để không chặn test."
    ],
    "correct": "A",
    "explanation": "Đợi một tín hiệu trực tiếp thay vì đoán cần ngủ bao lâu. Giới hạn chờ chỉ để test không treo nếu event không được gửi."
  },
  {
    "id": 75,
    "group": "Debug",
    "title": "Truy cập danh sách ở vị trí Count",
    "prompt": "Danh sách có ba phần tử. Điều gì xảy ra khi vòng lặp chạy với i bằng 3?",
    "code": "var values = new List<int> { 10, 20, 30 };\nfor (var i = 0; i <= values.Count; i++)\n    Console.WriteLine(values[i]);",
    "options": [
      "Đọc được phần tử thứ ba.",
      "Nhận giá trị mặc định 0.",
      "Bỏ qua lần lặp vì List tự kiểm điều kiện vòng lặp.",
      "Ném ArgumentOutOfRangeException."
    ],
    "correct": "D",
    "explanation": "Ba phần tử nằm ở chỉ số 0, 1 và 2. Chỉ số bằng Count nằm ngoài danh sách."
  },
  {
    "id": 76,
    "group": "Debug",
    "title": "Kiểm tra đối tượng sau khi truy cập thuộc tính",
    "prompt": "customer có thể là null. Điều kiện C# nào kiểm tra được khách có trạng thái Active mà không truy cập thuộc tính khi customer là null?",
    "options": [
      "customer != null && customer.IsActive",
      "customer.IsActive && customer != null",
      "customer != null & customer.IsActive",
      "customer == null && customer.IsActive"
    ],
    "correct": "A",
    "explanation": "Với &&, C# chỉ đánh giá vế phải khi vế trái đúng. Kiểm null ở vế trái giúp tránh truy cập thuộc tính trên null."
  },
  {
    "id": 77,
    "group": "Debug",
    "title": "Coi các mã khác chữ hoa là cùng một mã",
    "prompt": "Một Dictionary<string, int> lưu mã SKU. Theo quy tắc nghiệp vụ, sku-7 và SKU-7 là cùng một mã, dù máy chạy dùng thiết lập ngôn ngữ nào. Nên tạo dictionary với bộ so sánh nào?",
    "options": [
      "StringComparer.Ordinal",
      "StringComparer.OrdinalIgnoreCase",
      "StringComparer.CurrentCulture",
      "EqualityComparer<string>.Default"
    ],
    "correct": "B",
    "explanation": "OrdinalIgnoreCase so định danh theo quy tắc nhất quán, bỏ phân biệt chữ hoa và chữ thường."
  },
  {
    "id": 78,
    "group": "Debug",
    "title": "Parse số thập phân từ định dạng cố định",
    "prompt": "Tệp trao đổi luôn dùng dấu chấm để phân cách phần thập phân và không dùng dấu phân nhóm hàng nghìn. Ứng dụng phải đọc chuỗi 12.50 thành cùng một giá trị số trên mọi máy. Nên làm gì?",
    "options": [
      "Parse bằng thiết lập vùng hiện tại.",
      "Bỏ mọi dấu chấm trước khi parse.",
      "Dùng decimal.TryParse với CultureInfo.InvariantCulture và kiểu số cho phép dấu thập phân.",
      "Đổi dấu chấm thành dấu phẩy trên mọi máy rồi parse theo mặc định."
    ],
    "correct": "C",
    "explanation": "Chỉ định format của tệp tách việc đọc dữ liệu khỏi thiết lập vùng của máy."
  },
  {
    "id": 79,
    "group": "Investigate",
    "title": "Tìm lỗi xuất hiện trên một instance",
    "prompt": "Ngay sau triển khai, khoảng một phần ba request lỗi. Có ba instance đứng sau bộ cân bằng tải. Dữ liệu nào kiểm nhanh xem lỗi có tập trung vào một instance không?",
    "options": [
      "Tổng số lỗi chung của cả dịch vụ.",
      "Danh sách route theo tài liệu API.",
      "Kích thước gói triển khai.",
      "Tỷ lệ lỗi theo instance, kèm phiên bản và cấu hình triển khai của từng instance."
    ],
    "correct": "D",
    "explanation": "Phân nhóm theo instance cho biết lỗi tập trung ở đâu. Phiên bản và cấu hình giúp chọn nơi kiểm tra tiếp."
  },
  {
    "id": 80,
    "group": "Investigate",
    "title": "Tìm đối tượng còn bị giữ trong bộ nhớ",
    "prompt": "Sau nhiều đợt tải giống nhau, ứng dụng đã trở lại trạng thái rảnh. Tuy vậy, lượng bộ nhớ managed còn sử dụng sau mỗi lần GC thế hệ 2 vẫn tăng. Bước nào giúp tìm loại đối tượng còn bị giữ trong bộ nhớ?",
    "options": [
      "So sánh hai ảnh chụp heap managed sau các đợt tải và xem các đường tham chiếu giữ những object tăng lên.",
      "Chỉ nhìn mức RAM cao nhất của tiến trình.",
      "Tăng giới hạn bộ nhớ rồi so thời gian đáp ứng.",
      "Đếm số request mà không thu thông tin heap."
    ],
    "correct": "A",
    "explanation": "So heap ở các điều kiện tương đương giúp tìm loại object tích tụ. Đường tham chiếu cho biết vì sao GC chưa thu hồi chúng."
  },
  {
    "id": 81,
    "group": "Investigate",
    "title": "Tìm nguồn dữ liệu cũ sau khi cập nhật",
    "prompt": "Ngay sau khi cập nhật giá, API lấy thông tin sản phẩm vẫn trả giá cũ. Ứng dụng dùng cache và có thể đọc từ bản sao DB. Cần thu thập thông tin gì để biết dữ liệu cũ đến từ cache hay do bản sao đồng bộ chậm?",
    "options": [
      "Số lần triển khai trong tháng.",
      "Giá trị và phiên bản ở DB chính, ở bản sao và ở cache, kèm nguồn mà request đọc thực tế đã dùng.",
      "Chỉ lấy log xác nhận client gửi đúng giá mới.",
      "So thời gian phản hồi trung bình của endpoint trước và sau."
    ],
    "correct": "B",
    "explanation": "Đối chiếu cùng bản ghi ở từng nguồn và xác định nguồn thực tế giúp khoanh vùng nơi còn giá cũ."
  },
  {
    "id": 82,
    "group": "Investigate",
    "title": "Tìm nơi công việc bị chậm trong hàng đợi",
    "prompt": "Người dùng chờ lâu mới nhận được báo cáo. Với mỗi JobId, cần ghi những thời điểm nào để đo riêng thời gian job nằm trong hàng đợi và thời gian worker xử lý?",
    "options": [
      "Giờ client mở trang và giờ client đóng trang.",
      "Chỉ giờ worker hoàn thành.",
      "Giờ job được đưa vào hàng đợi, bắt đầu xử lý và xử lý xong.",
      "Giờ tạo phiên bản ứng dụng và giờ khởi động DB."
    ],
    "correct": "C",
    "explanation": "Mốc bắt đầu trừ mốc đưa vào hàng đợi là thời gian chờ. Mốc hoàn thành trừ mốc bắt đầu là thời gian xử lý."
  },
  {
    "id": 83,
    "group": "Design",
    "title": "Cấu hình mật khẩu DB giữa các môi trường",
    "prompt": "Cùng một bản build được triển khai vào môi trường test và production. Hai môi trường dùng mật khẩu DB riêng và cần đổi mật khẩu mà không sửa mã nguồn. Chọn cách phù hợp.",
    "options": [
      "Lưu cả hai mật khẩu trong appsettings.json và chọn theo tên môi trường.",
      "Nhúng mật khẩu vào bản build tương ứng.",
      "Mã hóa mật khẩu trong mã nguồn và để khóa giải mã cùng chỗ.",
      "Cấp mật khẩu qua kho bí mật theo môi trường và tải qua cấu hình lúc chạy."
    ],
    "correct": "D",
    "explanation": "Cấu hình lúc chạy tách bí mật khỏi bản build. Mỗi môi trường có thể quản lý và đổi bí mật riêng."
  },
  {
    "id": 84,
    "group": "Design",
    "title": "Giới hạn số việc chạy đồng thời",
    "prompt": "Một worker nhận hàng nghìn job nhỏ. Mỗi job gửi request đến cùng một dịch vụ bên ngoài. Dịch vụ chỉ chịu được tối đa 8 request từ worker đang xử lý cùng lúc. Nên tổ chức các job thế nào?",
    "options": [
      "Giới hạn 8 lượt xử lý đồng thời và chờ có chỗ trước khi bắt đầu job tiếp theo.",
      "Khởi chạy mọi job cùng lúc rồi dùng Task.WhenAll để đợi.",
      "Chia đầu vào thành nhóm 8 rồi khởi chạy tất cả các nhóm cùng lúc.",
      "Đặt timeout 8 giây cho mỗi job mà không giới hạn số job đang chạy."
    ],
    "correct": "A",
    "explanation": "Giới hạn đồng thời kiểm soát số lời gọi đang chạy. Timeout chỉ giới hạn thời gian chờ của từng lời gọi."
  },
  {
    "id": 85,
    "group": "Design",
    "title": "Tách quy tắc giảm giá khỏi cách nhận yêu cầu",
    "prompt": "Cả API và job nhập đơn đều phải tính giảm giá theo cùng một quy tắc. Quy tắc chỉ cần danh sách mặt hàng, mã khách và cấu hình giảm giá. Nên đặt quy tắc ở đâu để cả hai cùng dùng?",
    "options": [
      "Trong middleware xử lý HTTP.",
      "Trong hàm nghiệp vụ nhận các dữ liệu cần thiết, để API và job cùng gọi.",
      "Sao chép vào controller và worker, rồi kiểm riêng.",
      "Trong thành phần hiển thị giỏ hàng ở frontend."
    ],
    "correct": "B",
    "explanation": "Quy tắc nghiệp vụ có đầu vào riêng giúp cả API và lô nhập áp dụng cùng một cách tính."
  },
  {
    "id": 86,
    "group": "Design",
    "title": "Xử lý khi người dùng gửi tệp lớn",
    "prompt": "Người dùng tải lên một tệp CSV lớn. Mỗi bản ghi nằm trên một dòng có độ dài giới hạn và có thể kiểm tra độc lập. Kết quả chỉ cần đếm số dòng lỗi. Chọn cách xử lý có mức dùng bộ nhớ gần như không đổi khi số dòng tăng.",
    "options": [
      "Đọc toàn bộ tệp vào string, rồi tách thành mảng các dòng.",
      "Tạo tất cả object trong một danh sách rồi mới kiểm tra.",
      "Đọc theo luồng, kiểm từng dòng và tăng bộ đếm mỗi khi gặp lỗi.",
      "Nén tệp trong bộ nhớ rồi giải nén toàn bộ trước khi kiểm tra."
    ],
    "correct": "C",
    "explanation": "Chỉ giữ dòng đang đọc và bộ đếm lỗi. Số dòng trong tệp tăng không làm tăng số bản ghi phải giữ trong bộ nhớ."
  },
  {
    "id": 87,
    "group": "Design",
    "title": "Dừng nhận job mới khi worker tắt",
    "prompt": "Nếu worker chưa xác nhận đã xử lý một job, hàng đợi có thể giao lại job đó. Khi nhận tín hiệu dừng, worker có một khoảng thời gian để kết thúc. Worker nên làm gì với các job đang xử lý để tránh mất job?",
    "options": [
      "Xác nhận tất cả job đã lấy rồi tắt ngay.",
      "Tiếp tục lấy job mới đến khi tiến trình bị dừng.",
      "Xác nhận trước khi xử lý để không có job trùng.",
      "Ngừng lấy job mới, hoàn tất job đang chạy trong thời gian cho phép và chỉ xác nhận job đã xử lý thành công."
    ],
    "correct": "D",
    "explanation": "Job chưa xác nhận được hàng đợi giao lại. Cần tính đến khả năng xử lý lặp nếu worker dừng sau khi lưu kết quả nhưng trước khi xác nhận."
  },
  {
    "id": 88,
    "group": "API",
    "title": "Tái sử dụng nội dung GET khi tài nguyên chưa đổi",
    "prompt": "Client đã lưu nội dung và ETag tương ứng. Client gửi GET với If-None-Match bằng ETag hiện tại của server. Server nên phản hồi thế nào để client biết có thể dùng lại nội dung đã lưu?",
    "options": [
      "304 Not Modified, không có body.",
      "412 Precondition Failed.",
      "204 No Content để thay thế nội dung đã lưu bằng rỗng.",
      "206 Partial Content gửi một phần JSON."
    ],
    "correct": "A",
    "explanation": "304 báo phiên bản client đang có vẫn dùng được. Server không cần gửi lại body."
  },
  {
    "id": 89,
    "group": "API",
    "title": "Báo đã vượt giới hạn số request",
    "prompt": "API từ chối request vì client đã vượt giới hạn gọi theo phút. Server biết có thể thử lại sau 15 giây. Chọn cặp status và header phù hợp.",
    "options": [
      "503 và Location: 15.",
      "429 và Retry-After: 15.",
      "400 và Content-Length: 15.",
      "409 và ETag: 15."
    ],
    "correct": "B",
    "explanation": "429 thể hiện client gửi quá nhiều request. Retry-After với giá trị 15 hướng dẫn chờ 15 giây."
  },
  {
    "id": 90,
    "group": "API",
    "title": "Phân biệt body vắng trường và đặt trường thành null",
    "prompt": "Theo hợp đồng PATCH, nếu client bỏ qua phone thì API giữ số cũ; nếu client gửi phone: null thì API xóa số cũ. Khi chuyển JSON thành đối tượng C#, thuộc tính phone kiểu string nullable nhận giá trị null trong cả hai trường hợp. API cần làm gì để phân biệt chúng?",
    "code": "Chỉ cập nhật tên: {\"name\":\"An\"}\nXóa số điện thoại: {\"phone\":null}",
    "options": [
      "Coi mọi giá trị null là yêu cầu xóa.",
      "Coi mọi giá trị null là bỏ qua.",
      "Biểu diễn riêng việc thuộc tính có xuất hiện hay không, rồi mới xét giá trị của nó.",
      "Tự điền một số điện thoại mặc định khi thấy null."
    ],
    "correct": "C",
    "explanation": "Hợp đồng cần hai thông tin độc lập: thuộc tính có mặt hay không và giá trị khi có mặt."
  },
  {
    "id": 91,
    "group": "API",
    "title": "Tra trạng thái thao tác bất đồng bộ",
    "prompt": "Client POST yêu cầu tạo một tệp. Server đã ghi yêu cầu vào hàng đợi nhưng chưa tạo tệp. API có URL /jobs/42 để client tra tiến độ. Phản hồi nào phù hợp?",
    "options": [
      "201 Created với URL tải tệp chưa tồn tại.",
      "204 No Content và không cung cấp thông tin tra cứu.",
      "200 OK với trạng thái tệp đã hoàn tất.",
      "202 Accepted với đường dẫn để tra trạng thái job."
    ],
    "correct": "D",
    "explanation": "202 cho biết yêu cầu đã được tiếp nhận nhưng xử lý chưa hoàn tất. Đường dẫn giúp client kiểm tra kết quả sau."
  },
  {
    "id": 92,
    "group": "API",
    "title": "Trả định danh lỗi ổn định cho client",
    "prompt": "API báo lỗi khi mã phiếu đã tồn tại. Client cần nhận ra lỗi này để hiển thị hướng dẫn riêng, còn câu thông báo có thể đổi theo ngôn ngữ. Client nên dựa vào thông tin nào trong phản hồi?",
    "options": [
      "Một mã lỗi ổn định trong body, chẳng hạn duplicate_reference.",
      "Toàn bộ câu thông báo tiếng Việt.",
      "Vị trí của lỗi trong mảng, kể cả khi chỉ có một lỗi.",
      "Header Date của phản hồi."
    ],
    "correct": "A",
    "explanation": "Mã lỗi là phần hợp đồng cho máy đọc. Thông báo có thể thay đổi theo ngôn ngữ mà không làm hỏng logic client."
  },
  {
    "id": 93,
    "group": "SQL/EF Core",
    "title": "Gộp giao dịch mà vẫn giữ các dòng giống nhau",
    "prompt": "Hai bảng chứa giao dịch của hai kênh bán. Báo cáo lấy Amount và OccurredAt từ cả hai bảng. Hai giao dịch khác nhau có thể trùng cả hai giá trị và vẫn phải được đếm riêng. Dùng toán tử SQL nào để gộp các dòng của hai kết quả?",
    "options": [
      "UNION",
      "UNION ALL",
      "INNER JOIN theo Amount và OccurredAt",
      "INTERSECT"
    ],
    "correct": "B",
    "explanation": "UNION ALL giữ nguyên mọi dòng từ cả hai kết quả. UNION loại các dòng trùng trên toàn bộ cột được chọn."
  },
  {
    "id": 94,
    "group": "SQL/EF Core",
    "title": "Đảm bảo mã phiếu duy nhất khi có nhiều request",
    "prompt": "Hai request có thể kiểm tra cùng lúc và cùng thấy mã phiếu chưa tồn tại. Mọi phiếu phải có mã duy nhất trong DB. Cần bảo đảm điều đó ở đâu?",
    "options": [
      "Chỉ kiểm AnyAsync trước khi lưu.",
      "Lưu danh sách mã vào bộ nhớ riêng của từng instance.",
      "Đặt ràng buộc duy nhất trong DB và xử lý lỗi xung đột khi ghi.",
      "Đợi ngẫu nhiên một khoảng trước khi ghi."
    ],
    "correct": "C",
    "explanation": "Ràng buộc DB thực thi với mọi lần ghi, kể cả khi hai request đều vượt qua bước kiểm tra trước."
  },
  {
    "id": 95,
    "group": "SQL/EF Core",
    "title": "Tránh đọc tất cả chi tiết chỉ để hỏi có tồn tại",
    "prompt": "Service chỉ cần biết khách 17 có ít nhất một đơn chưa thanh toán hay không. Biểu thức EF Core nào để DB thực hiện phép kiểm tra này?",
    "options": [
      "Tải tất cả đơn, sau đó kiểm bằng Any trong bộ nhớ.",
      "Lấy danh sách đơn rồi kiểm Count trên danh sách.",
      "Tải khách kèm toàn bộ chi tiết đơn, rồi kiểm trạng thái.",
      "Dùng AnyAsync với điều kiện CustomerId == 17 và trạng thái chưa thanh toán."
    ],
    "correct": "D",
    "explanation": "AnyAsync diễn đạt đúng nhu cầu kiểm tra tồn tại và không cần materialize danh sách đơn."
  },
  {
    "id": 96,
    "group": "SQL/EF Core",
    "title": "Chọn thứ tự cột cho index tìm đơn theo khách",
    "prompt": "Truy vấn lấy đơn của một CustomerId cụ thể, rồi sắp theo CreatedAt từ mới đến cũ. Trong các index sau, index nào phù hợp nhất?",
    "options": [
      "Index ghép (CustomerId, CreatedAt DESC).",
      "Index chỉ gồm CreatedAt.",
      "Index chỉ gồm Status.",
      "Index ghép (Status, CustomerId)."
    ],
    "correct": "A",
    "explanation": "Cột CustomerId đầu tiên hỗ trợ tìm vùng dữ liệu của một khách. Các dòng trong vùng đó đã có thứ tự theo CreatedAt."
  },
  {
    "id": 97,
    "group": "Testing",
    "title": "Kiểm thử hai tài khoản độc lập",
    "prompt": "Mỗi người dùng chỉ được thấy phiếu của mình. Bài test hiện chỉ tạo một người dùng và một phiếu. Cần thêm ca nào để phát hiện lỗi trả cả phiếu của người dùng khác?",
    "options": [
      "Tạo thêm một phiếu cùng chủ và kiểm tổng có hai phiếu.",
      "Tạo phiếu cho hai tài khoản, gọi API bằng tài khoản A và kiểm danh sách chỉ có mã phiếu của A.",
      "Gọi API bằng tài khoản A và chỉ kiểm status 200.",
      "Gọi API khi DB trống rồi kỳ vọng danh sách rỗng."
    ],
    "correct": "B",
    "explanation": "Dữ liệu của hai tài khoản giúp test phân biệt truy vấn có lọc chủ sở hữu với truy vấn lấy tất cả."
  },
  {
    "id": 98,
    "group": "Testing",
    "title": "Giữ dữ liệu riêng cho test chạy song song",
    "prompt": "Hai bài test tích hợp có thể chạy cùng lúc và cùng tạo khách mã TEST-01. Làm sao để mỗi bài luôn đọc đúng khách hàng do chính nó tạo, bất kể thứ tự chạy?",
    "options": [
      "Chờ 100 ms trước mỗi test.",
      "Bắt buộc test tạo khách chạy trước test còn lại.",
      "Cấp dữ liệu hoặc kho dữ liệu riêng cho từng test và dọn đúng phần mà test đó tạo.",
      "Dùng cùng mã, xóa toàn bộ bảng khách khi một test kết thúc."
    ],
    "correct": "C",
    "explanation": "Dữ liệu cô lập giúp mỗi test điều khiển điều kiện ban đầu mà không tác động test khác."
  },
  {
    "id": 99,
    "group": "Testing",
    "title": "Kiểm thử thao tác cập nhật một phần",
    "prompt": "Tài liệu có tiêu đề Cũ và mô tả Giữ nguyên. Client chỉ PATCH tiêu đề thành Mới. Ca test nào bắt được lỗi server vô tình xóa mô tả?",
    "options": [
      "Chỉ kiểm status thành công.",
      "Chỉ kiểm tiêu đề trong body gửi lên.",
      "Chỉ kiểm phản hồi có trường title.",
      "Đọc lại tài liệu và kiểm cả tiêu đề là Mới lẫn mô tả vẫn là Giữ nguyên."
    ],
    "correct": "D",
    "explanation": "Phải kiểm kết quả đã lưu của cả trường cần đổi và trường bị tác động ngoài ý muốn."
  },
  {
    "id": 100,
    "group": "Testing",
    "title": "Kiểm thử lỗi ghi trong một giao dịch",
    "prompt": "Service lưu phần thông tin chung và các dòng chi tiết của phiếu trong cùng transaction. Nếu ghi chi tiết thất bại, phần thông tin chung cũng phải được hủy bỏ. Bài test nào xác nhận được điều này?",
    "options": [
      "Dùng DB test, tạo lỗi ràng buộc ở bước ghi chi tiết, rồi dùng context mới xác nhận đầu phiếu không còn.",
      "Dùng mock ném lỗi và chỉ kiểm phương thức trả thất bại.",
      "Dùng DB test với dữ liệu hợp lệ rồi kiểm đầu phiếu tồn tại.",
      "Kiểm log có chữ rollback mà không truy vấn DB."
    ],
    "correct": "A",
    "explanation": "Ca này kích hoạt lỗi ở bước cần hoàn tác và đọc DB độc lập để xác nhận trạng thái cuối."
  },
  {
    "id": 101,
    "group": "Debug",
    "title": "Cập nhật số lượng còn hàng khi dùng chung cache",
    "prompt": "Hai request dùng chung các đối tượng sản phẩm lấy từ cache. Trang A cần thêm số lượng còn hàng mới nhất vào dữ liệu của mình, trong khi trang B vẫn dùng dữ liệu gốc. Làm sao để thay đổi của A không ảnh hưởng đến B và cũng không phải tải lại danh mục cho từng request?",
    "options": [
      "Tạo List<Product> mới từ danh sách gốc rồi sửa các Product bên trong.",
      "Tạo DTO riêng cho request, chép trường cần hiển thị và gắn số tồn lên DTO.",
      "Đổi danh sách gốc thành IReadOnlyList<Product> rồi sửa từng Product.",
      "Khóa quanh thao tác gán trên Product dùng chung rồi nhả khóa."
    ],
    "correct": "B",
    "explanation": "DTO thuộc riêng request. Sao chép danh sách hoặc khóa ghi không ngăn kết quả đã gán xuất hiện ở request đọc cùng object."
  },
  {
    "id": 102,
    "group": "Debug",
    "title": "Mã C# đọc sai khi thứ tự kết quả SQL thay đổi",
    "prompt": "Stored procedure trả ba tập kết quả theo thứ tự: sản phẩm, giá và quyền. Mã C# đọc chúng theo vị trí Tables[0], Tables[1] và Tables[2]. Sau khi chèn tập kết quả ảnh trước tập giá, vì sao mã cũ xử lý sai dù cả bốn lệnh SELECT đều thành công?",
    "options": [
      "SQL Server tự bỏ bảng ảnh khi có bảng giá.",
      "Tables[1] vẫn là bảng giá nếu tên cột giống trước.",
      "Đọc DataSet yêu cầu có đúng ba dòng.",
      "Bộ đọc dựa vào vị trí, nên Tables[1] giờ là bảng ảnh."
    ],
    "correct": "D",
    "explanation": "Thứ tự các tập kết quả là một phần của hợp đồng giữa C# và SQL."
  },
  {
    "id": 103,
    "group": "Debug",
    "title": "Cấu hình trống vẫn thắng giá trị mặc định",
    "prompt": "Ứng dụng dùng value ?? \"Newest\" để chọn cách sắp xếp. Bản ghi cấu hình đang dùng có value gồm đúng hai dấu cách. Khi chuyển giá trị này thành chế độ sắp xếp, ứng dụng báo không hợp lệ. Vì sao biểu thức không lấy \"Newest\"?",
    "options": [
      "Vì ?? chỉ dùng mặc định với null. Chuỗi trắng vẫn là một chuỗi.",
      "Vì kết quả ?? luôn ép kiểu sang số.",
      "Vì giá trị mặc định chỉ được đọc lần khởi động đầu tiên.",
      "Vì C# tự đổi chuỗi trắng thành null khi truy cập thuộc tính."
    ],
    "correct": "A",
    "explanation": "Nếu chuỗi trắng cũng phải được coi là thiếu, cần kiểm tra điều kiện đó ở bước xác thực cấu hình."
  },
  {
    "id": 104,
    "group": "SQL/EF Core",
    "title": "Lấy đủ ID cho các biến thể trong gói sản phẩm",
    "prompt": "Trang chi tiết gói G gọi một stored procedure để lấy các ID cần tra trong cache. Gói G chứa sản phẩm B, và B có các biến thể riêng. Procedure hiện chỉ trả ID của các biến thể gắn trực tiếp với G. Cần trả thêm những ID nào để trang hiển thị đầy đủ gói?",
    "options": [
      "Các ID sản phẩm đã bị ẩn trong cùng danh mục.",
      "Các ID nhóm quyền của người dùng đang xem.",
      "Các ID biến thể được tham chiếu qua cấu hình của B.",
      "Các ID hóa đơn từng bán B."
    ],
    "correct": "C",
    "explanation": "Gói lồng thêm một cấp quan hệ. Bộ lắp dữ liệu phải lấy cả ID ở cấp sản phẩm con để tái tạo đủ cấu trúc."
  },
  {
    "id": 105,
    "group": "Debug",
    "title": "Lỗi trùng khóa khi ghi cache một lô",
    "prompt": "Hai mục lựa chọn khác nhau cùng dẫn đến sản phẩm con có ID 72. Dữ liệu của sản phẩm con giống nhau ở cả hai mục. Khi dùng ToDictionary với ID sản phẩm làm khóa, đoạn mã báo lỗi. Nên xử lý dữ liệu này thế nào?",
    "options": [
      "Chỉ đổi tên biến dictionary.",
      "Sắp xếp các bản ghi theo ID để xử lý trùng.",
      "Dùng ID của sản phẩm cha làm khóa cho mọi sản phẩm con.",
      "Gộp các bản ghi theo ID trước khi tạo dictionary và lưu một bản cho mỗi ID."
    ],
    "correct": "D",
    "explanation": "Các quan hệ có thể cùng tham chiếu một bản ghi. Cache cần một giá trị duy nhất cho mỗi khóa sản phẩm."
  },
  {
    "id": 106,
    "group": "Debug",
    "title": "Bản cập nhật số lượng đến sai thứ tự",
    "prompt": "Instance B nhận hai bản cập nhật số lượng còn hàng qua Redis. Bản phiên bản 12 đến trước bản phiên bản 11. Instance lưu đè dữ liệu mỗi khi nhận một bản cập nhật, bất kể phiên bản. Sau cả hai lần nhận, B hiển thị số lượng từ phiên bản nào?",
    "options": [
      "Dữ liệu phiên bản 11, vì thông điệp cuối cùng ghi đè cache.",
      "Dữ liệu phiên bản 12, vì Redis tự so phiên bản trong payload.",
      "Hai phiên bản được cộng lại.",
      "Không còn dữ liệu vì thông điệp đến sai thứ tự."
    ],
    "correct": "A",
    "explanation": "Thứ tự phiên bản bên trong dữ liệu độc lập với thứ tự đến. Bộ nhận cần so phiên bản nếu muốn ngăn ghi đè bằng giá trị cũ."
  },
  {
    "id": 107,
    "group": "Debug",
    "title": "Mua bằng đúng giới hạn được phép",
    "prompt": "Mỗi tài khoản được mua tối đa 5 áo có cùng SKU. Khách đã mua 2 áo trong một đơn chưa hủy. Giỏ hiện có hai dòng cùng SKU, lần lượt 1 áo và 2 áo.\n\nNếu mua cả giỏ, khách có vượt giới hạn không? Chọn kết luận có cách tính đúng.",
    "options": [
      "Từ chối vì tổng đúng 5.",
      "Cho phép vì tổng đã mua và đang đặt bằng 5.",
      "Cho phép vì mỗi dòng được kiểm độc lập và có thể bỏ qua lịch sử.",
      "Từ chối vì có hai dòng cùng mã."
    ],
    "correct": "B",
    "explanation": "Tổng theo sản phẩm là 2 + 1 + 2. Chỉ vượt giới hạn khi tổng lớn hơn 5."
  },
  {
    "id": 108,
    "group": "Debug",
    "title": "Phân biệt mã hệ thống tự thêm và mã khách nhập",
    "prompt": "Khi mở trang, khách thấy mã FREESHIP do hệ thống tự thêm. Sau đó khách đổi sang nhận tại cửa hàng, nên giỏ bỏ FREESHIP. Nhưng tab cũ gửi cả FREESHIP và SAVE10, trong khi khách chỉ vừa nhập SAVE10. Server nên xử lý mã nào như mã khách vừa tự nhập?",
    "options": [
      "Cả hai mã vì chúng cùng có trong POST.",
      "FREESHIP vì nó đứng đầu.",
      "SAVE10 vì FREESHIP đã có trong giá trị form lúc hiển thị.",
      "Không mã nào vì giỏ hiện tại không còn FREESHIP."
    ],
    "correct": "C",
    "explanation": "So dữ liệu gửi lên với giá trị đã render giúp nhận ra phần người dùng vừa nhập, kể cả khi giỏ đã đổi."
  },
  {
    "id": 109,
    "group": "Debug",
    "title": "Xóa tác vụ đã hoàn tất khi một tác vụ khác đang chạy",
    "prompt": "Ứng dụng lưu tác vụ đang tải danh mục theo mã công ty. Khi tác vụ A hoàn tất, mục lưu của công ty đó đã chứa tác vụ B. A nên xử lý mục lưu đó thế nào khi kết thúc?",
    "options": [
      "Dọn toàn bộ bảng tác vụ của các công ty.",
      "Xóa nếu khóa tồn tại, bất kể giá trị hiện tại.",
      "Dùng mã phút hiện tại để quyết định có xóa không.",
      "Chỉ xóa nếu cả mã công ty và tham chiếu tác vụ vẫn khớp A."
    ],
    "correct": "D",
    "explanation": "So khớp cả khóa và giá trị bảo vệ tác vụ mới khỏi thao tác dọn dẹp của tác vụ cũ."
  },
  {
    "id": 110,
    "group": "Investigate",
    "title": "Tìm thấy dữ liệu trong Redis nhưng SQL vẫn chạy",
    "prompt": "Trang chi tiết lấy từ SQL thông tin về những sản phẩm có trong gói. Sau đó, ứng dụng tìm thấy dữ liệu của tất cả các sản phẩm đó trong Redis. Log ghi CacheHit, nhưng số truy vấn SQL vẫn tăng. Bạn sẽ kiểm tra gì trước?",
    "options": [
      "Lệnh SQL tăng có phải procedure lấy cấu trúc được gọi trước cache hay không.",
      "Số màu hiển thị trên trang.",
      "Redis đã xóa toàn bộ cache chưa.",
      "Có phải mọi CacheHit đều là số liệu sai."
    ],
    "correct": "A",
    "explanation": "CacheHit ở đây chỉ nói về dữ liệu từng thực thể. Truy vấn cấu trúc có thể vẫn chạy trên đường phục vụ đó."
  },
  {
    "id": 111,
    "group": "Investigate",
    "title": "Tìm bước dùng nhiều CPU khi hiển thị gói",
    "prompt": "Trang chi tiết lấy dữ liệu nén từ Redis, giải nén, đọc JSON rồi ghép dữ liệu để hiển thị gói sản phẩm. Khi mở các gói lớn, ứng dụng dùng nhiều CPU hơn dù số truy vấn SQL vẫn thấp. Nên đo gì để biết bước nào dùng nhiều CPU?",
    "options": [
      "Chỉ ghi thời gian kết nối SQL.",
      "Đo riêng giải nén, đọc JSON và lắp cấu trúc theo kích thước payload, trên cùng tải.",
      "Chỉ đếm số dòng trong bảng Product.",
      "So tốc độ mạng giữa hai máy người dùng."
    ],
    "correct": "B",
    "explanation": "Đo từng bước cùng kích thước đầu vào giúp xác định chi phí nằm ở định dạng payload hay cách lắp cấu trúc."
  },
  {
    "id": 112,
    "group": "Investigate",
    "title": "Nhiều instance cùng tải một danh mục",
    "prompt": "Trong mỗi instance, nếu nhiều request cần danh mục của cùng một công ty, chúng chờ chung một lần tải. Sau khi triển khai bốn instance mới, trace cho thấy bốn truy vấn giống nhau chạy cùng lúc. Bạn sẽ kiểm tra gì trước?",
    "options": [
      "Số danh mục cha trong cơ sở dữ liệu.",
      "Số tài khoản quản trị đang đăng nhập.",
      "Instance nào phát từng truy vấn và cache của mỗi instance đã được làm nóng hay chưa.",
      "Giá hiển thị của sản phẩm đầu tiên."
    ],
    "correct": "C",
    "explanation": "Cơ chế gộp tác vụ trong bộ nhớ chỉ có phạm vi một tiến trình. Phân nhóm trace theo instance kiểm tra trực tiếp giả thuyết này."
  },
  {
    "id": 113,
    "group": "Investigate",
    "title": "DB đã cập nhật số lượng nhưng trang vẫn hiện số cũ",
    "prompt": "Sau khi đặt hàng thành công, DB đã cập nhật số lượng còn trong kho. Trang sản phẩm do một instance phục vụ vẫn hiển thị số cũ. Các instance nhận bản cập nhật cache qua Redis.\n\nChọn hai bước để tìm xem số lượng mới bị bỏ sót ở đâu, từ lúc dữ liệu đổi trong DB đến lúc trang hiển thị.",
    "options": [
      "So thời gian tải ảnh giữa hai lần mở trang.",
      "Xác nhận lần làm mới tồn đã đọc sau commit và đã gửi bản cập nhật cho đúng mã sản phẩm.",
      "Đối chiếu thông báo mà instance đã nhận với bản tồn mà request đọc thực tế.",
      "Chỉ kiểm tổng tồn của cả danh mục."
    ],
    "correct": "BC",
    "explanation": "Đối chiếu từng bước cho cùng mã hàng giúp tìm nơi tín hiệu bị mất hoặc nơi vẫn trả bản cũ."
  },
  {
    "id": 114,
    "group": "Investigate",
    "title": "Kiểm tra tải SQL khi Redis gặp lỗi",
    "prompt": "Khi Redis lỗi, trang chi tiết lấy toàn bộ dữ liệu cần hiển thị từ SQL. Nên đối chiếu những số liệu nào trong cùng khoảng thời gian để biết việc chuyển sang SQL có làm DB bận hơn không?",
    "options": [
      "Lỗi Redis, tỷ lệ chạy nhánh DB fallback, số lượt gọi procedure đầy đủ và tải DB.",
      "Chỉ số lượng người đăng nhập trong tuần.",
      "Tỷ lệ thành công của gửi email.",
      "Kích thước image triển khai."
    ],
    "correct": "A",
    "explanation": "Tín hiệu đi từ Redis lỗi sang nhánh fallback rồi đến procedure giúp kiểm tra chuỗi nguyên nhân thay vì chỉ nhìn hai biểu đồ chạy cùng lúc."
  },
  {
    "id": 115,
    "group": "Investigate",
    "title": "Tìm điều kiện lọc làm sản phẩm biến mất",
    "prompt": "Trang danh mục lọc sản phẩm theo trạng thái hiển thị, danh mục cha, quyền thành viên và số lượng còn hàng. Sản phẩm 17 có trong dữ liệu ban đầu nhưng không xuất hiện với một nhóm thành viên. Làm sao xác định bước nào đã loại sản phẩm đó?",
    "options": [
      "Bật tất cả quyền để xem có hiện không.",
      "Ghi kết quả từng điều kiện lọc cho sản phẩm 17 trên request tái hiện, kèm loại thành viên và phiên bản tồn.",
      "Chỉ đo thời gian tải danh mục.",
      "So ảnh sản phẩm giữa hai trang."
    ],
    "correct": "B",
    "explanation": "Kết quả từng điều kiện cho biết chính xác bước loại sản phẩm, đồng thời giữ được ngữ cảnh nơi lỗi xuất hiện."
  },
  {
    "id": 116,
    "group": "Investigate",
    "title": "Kết nối DB thành công nhưng trang chi tiết gói báo lỗi",
    "prompt": "Instance vừa triển khai kết nối được DB và chạy được SELECT 1. Tuy nhiên, khi mở trang chi tiết gói mới, lệnh gọi stored procedure của trang báo lỗi. Nên kiểm tra gì để tìm nguyên nhân?",
    "options": [
      "DNS của trình duyệt đầu tiên.",
      "Tăng timeout cho SELECT 1.",
      "Gọi trang mẫu qua instance mới và đối chiếu sự tồn tại, quyền gọi và tập kết quả của procedure.",
      "Chỉ xác nhận container đang chạy."
    ],
    "correct": "C",
    "explanation": "Kiểm tra kết nối DB chỉ xác nhận một truy vấn đơn giản. Thử luồng thật kiểm thêm các phụ thuộc mà trang cần."
  },
  {
    "id": 117,
    "group": "Investigate",
    "title": "Vì sao hủy đơn mà hạn mức chưa được trả lại",
    "prompt": "Khách đã mua 4 sản phẩm trong hạn mức 5. Đơn đó vừa bị hủy, nhưng trang vẫn báo khách không thể mua thêm 2. Kiểm tra gì để phân biệt DB tính nhầm số lượng đã mua và ứng dụng vẫn dùng lịch sử cũ trong cache?",
    "options": [
      "Kiểm tra người dùng đã đổi mật khẩu chưa.",
      "Xóa toàn bộ cache rồi kết luận nguyên nhân.",
      "Kiểm tồn kho hiện tại rồi dùng nó thay cho lịch sử.",
      "Đọc tổng mua trực tiếp từ SQL và so với bản cache của đúng công ty, tài khoản và sản phẩm."
    ],
    "correct": "D",
    "explanation": "Nếu SQL đã loại đơn hủy mà cache vẫn tính 4, cần tập trung vào quá trình làm mới cache."
  },
  {
    "id": 118,
    "group": "Investigate",
    "title": "Một instance vẫn dùng thứ tự sắp xếp cũ",
    "prompt": "Sau khi quản trị viên đổi cách sắp xếp sản phẩm của công ty A, trang do một trong ba instance phục vụ vẫn hiển thị thứ tự cũ. Cần đối chiếu thông tin gì để tìm nguyên nhân?",
    "options": [
      "Giá trị đã lưu của A và log nhận thông báo, nạp lại cấu hình của từng instance.",
      "Tổng số ảnh trên trang chủ.",
      "Thời điểm phiên đăng nhập của quản trị viên hết hạn.",
      "Chỉ số đơn tạo trong ngày."
    ],
    "correct": "A",
    "explanation": "Một giá trị lưu đúng nhưng được áp dụng khác nhau giữa các tiến trình gợi ý cần kiểm đường đồng bộ và nạp lại."
  },
  {
    "id": 119,
    "group": "Design",
    "title": "Lưu riêng thông tin sản phẩm và số lượng còn hàng",
    "prompt": "Tên, ảnh và mô tả sản phẩm ít thay đổi, còn số lượng có thể bán thay đổi sau mỗi giao dịch. Hiện mỗi lần số lượng đổi, ứng dụng phải tạo lại toàn bộ dữ liệu cho trang chi tiết. Nên tổ chức dữ liệu thế nào để giảm việc làm lại và vẫn hiển thị số lượng mới?",
    "options": [
      "Chỉ cache dữ liệu chi tiết trong một bản chung với hạn dài.",
      "Cache thông tin và ảnh riêng, làm mới snapshot tồn theo mã sản phẩm và ghép khi đọc.",
      "Lưu snapshot tồn vào cache ảnh rồi đợi ảnh hết hạn.",
      "Tắt mọi loại cache khi có một đơn mới."
    ],
    "correct": "B",
    "explanation": "Hai nhóm dữ liệu có tần suất đổi khác nhau. Làm mới phần nhỏ thay vì dựng lại cả cấu trúc giảm chi phí sau giao dịch."
  },
  {
    "id": 120,
    "group": "Design",
    "title": "Giới hạn thời gian sử dụng dữ liệu cũ trong cache",
    "prompt": "Mỗi lần đọc một mục cache, instance lại kéo dài thời hạn của mục đó. Một instance bỏ lỡ thông báo xóa cache qua Redis, và mục cần xóa vẫn liên tục được đọc. Làm sao giới hạn thời gian instance có thể tiếp tục dùng dữ liệu cũ?",
    "options": [
      "Gia hạn thêm mỗi khi có lỗi kết nối.",
      "Chỉ gửi thông báo ở mức ưu tiên cao.",
      "Thêm tuổi tối đa tính từ lần tải dữ liệu, độc lập với lần đọc gần nhất.",
      "Tắt việc đồng bộ giữa các instance và giữ cache vô thời hạn."
    ],
    "correct": "C",
    "explanation": "Với thời hạn theo lần truy cập, dữ liệu nóng có thể tồn tại lâu. Mốc tuổi tuyệt đối buộc tải lại dù bản ghi vẫn được đọc."
  },
  {
    "id": 121,
    "group": "Design",
    "title": "Tách thay đổi nhỏ giữa các đơn vị khỏi hạ tầng chung",
    "prompt": "Các câu lạc bộ dùng chung ứng dụng nhưng cần cách sắp xếp sản phẩm riêng. Quản trị viên phải đổi được cách sắp xếp của từng câu lạc bộ. Khi chưa có cấu hình riêng, ứng dụng dùng cách mặc định. Nên tổ chức cấu hình thế nào?",
    "options": [
      "Dùng cùng một thứ tự cấu hình toàn hệ thống.",
      "Tạo một bản triển khai riêng cho mỗi câu lạc bộ.",
      "Lưu đoạn ORDER BY tùy ý cho mỗi câu lạc bộ.",
      "Lưu lựa chọn theo công ty, xác thực danh sách chế độ đã hỗ trợ và dùng mặc định rõ ràng khi thiếu."
    ],
    "correct": "D",
    "explanation": "Phạm vi theo công ty và tập giá trị cho phép giúp cấu hình dùng chung mà mỗi đơn vị vẫn kiểm soát lựa chọn của mình."
  },
  {
    "id": 122,
    "group": "Design",
    "title": "Triển khai cách lấy dữ liệu mới theo từng cửa hàng",
    "prompt": "Cách lấy dữ liệu mới dùng một stored procedure. DB cần có procedure đó và kết quả trả về phải đúng định dạng mà giao diện cần. Nhóm muốn thử ở một cửa hàng trước và có thể chuyển nhanh về cách lấy dữ liệu cũ nếu gặp lỗi. Nên triển khai theo kế hoạch nào?",
    "options": [
      "Triển khai procedure và code tương thích trước, thử ở một cửa hàng bằng cờ cấu hình, theo dõi và tắt cờ nếu cần.",
      "Bật cờ cho mọi cửa hàng rồi mới cài procedure.",
      "Gỡ ngay đường đọc cũ trong bản đầu tiên.",
      "Bật theo từng request ngẫu nhiên mà không ghi nhận đường đọc."
    ],
    "correct": "A",
    "explanation": "Cờ theo cửa hàng giảm phạm vi tác động. Chuẩn bị phụ thuộc trước và giữ đường cũ cho phép quay lại nhanh."
  },
  {
    "id": 123,
    "group": "Design",
    "title": "Chuyển traffic sang bộ container mới",
    "prompt": "Hệ thống có hai nhóm container sau bộ cân bằng tải. Nên đưa nhóm chạy bản mới vào phục vụ và rút nhóm chạy bản cũ theo thứ tự nào để giảm gián đoạn cho những người đang tải trang?",
    "options": [
      "Dừng nhóm cũ để giải phóng tài nguyên rồi mới khởi động nhóm mới.",
      "Khởi động nhóm mới, chờ sẵn sàng, chuyển traffic và cho request đang chạy ở nhóm cũ kết thúc trước khi dừng.",
      "Chuyển traffic trước rồi để health check loại dần lỗi.",
      "Giữ hai nhóm sau bộ cân bằng tải nhưng gửi mọi request đồng thời đến cả hai."
    ],
    "correct": "B",
    "explanation": "Kiểm tra sẵn sàng trước khi chuyển khách, sau đó ngừng nhận việc mới ở nhóm cũ và cho việc hiện tại hoàn tất."
  },
  {
    "id": 124,
    "group": "Design",
    "title": "Hai phiên bản dùng Redis với định dạng dữ liệu khác nhau",
    "prompt": "Hai phiên bản ứng dụng cùng đọc Redis trong lúc triển khai. Bản mới dùng định dạng dữ liệu mà bản cũ không đọc được. Nên đặt khóa cache thế nào để cả hai phiên bản vẫn hoạt động và có thể quay về bản cũ nếu cần?",
    "options": [
      "Ghi định dạng mới vào mọi khóa cũ sau lần đọc đầu tiên.",
      "Xóa cả Redis mỗi lần một instance mới khởi động.",
      "Dùng namespace phiên bản riêng cho payload mới và giữ namespace cũ trong thời gian cần rollback.",
      "Thêm thời hạn dài hơn vào các khóa cũ rồi ghi đè payload."
    ],
    "correct": "C",
    "explanation": "Namespace theo định dạng ngăn hai bộ đọc diễn giải sai payload của nhau trong giai đoạn chạy song song."
  },
  {
    "id": 125,
    "group": "Design",
    "title": "Cập nhật số lượng còn hàng sau khi đặt hàng",
    "prompt": "Sau khi giao dịch tạo đơn được lưu thành công, API cần trả trang cảm ơn nhanh. Việc cập nhật số lượng còn hàng trên trang sản phẩm có thể giao cho worker. Worker không có HttpContext của request đặt hàng. Cần gửi kèm những dữ liệu tối thiểu nào để worker thực hiện việc này?",
    "options": [
      "Toàn bộ HttpContext và controller của request.",
      "Chỉ HTML của trang cảm ơn.",
      "Một delegate đóng trên request scoped service để dùng sau.",
      "Mã công ty, mã đơn và tập SKU bị ảnh hưởng, đủ để worker tự mở phạm vi xử lý."
    ],
    "correct": "D",
    "explanation": "Dữ liệu công việc rõ ràng giúp worker đọc lại nguồn chính xác bằng phạm vi của nó sau khi request kết thúc."
  },
  {
    "id": 126,
    "group": "Design",
    "title": "Hai request cùng mua phần còn lại của hạn mức",
    "prompt": "Khách đã mua 4 sản phẩm trong hạn mức 5. Hai request đến hai instance, mỗi request muốn mua thêm 1. Chọn cách bảo đảm chỉ một đơn được chấp nhận.",
    "options": [
      "Trong DB, khóa theo công ty và tài khoản, kiểm kết quả lấy khóa rồi kiểm hạn mức và ghi đơn trong cùng giao dịch.",
      "Khóa bộ nhớ cục bộ trên từng instance và kiểm cache.",
      "Kiểm lần lượt ở frontend trước khi gửi hai request.",
      "Cho hai đơn qua rồi chỉ xóa cache của tài khoản."
    ],
    "correct": "A",
    "explanation": "Việc kiểm và ghi phải được điều phối ở nơi dùng chung giữa các instance. Kiểm kết quả lấy khóa tránh tiếp tục khi không khóa được."
  },
  {
    "id": 127,
    "group": "API",
    "title": "Phân biệt tìm kiếm nhanh và dữ liệu chi tiết",
    "prompt": "Ô tìm kiếm chỉ hiển thị tên, SKU và ID. Trang chi tiết cần thêm giá, ảnh, biến thể và quyền. Nên thiết kế phản hồi API thế nào để việc tìm kiếm không phải tải cả dữ liệu của trang chi tiết?",
    "options": [
      "Mỗi ký tự nhập sẽ tải đầy đủ mọi trang chi tiết.",
      "Trả DTO gọn có danh sách giới hạn cho autocomplete, chỉ gọi dữ liệu chi tiết khi người dùng chọn kết quả.",
      "Dùng tài liệu chi tiết đầy đủ rồi bỏ dữ liệu không cần ở client.",
      "Luôn trả tên nhưng loại ID nên client phải tìm lần nữa bằng tên."
    ],
    "correct": "B",
    "explanation": "Hợp đồng nhỏ theo nhu cầu giúp giảm truy vấn, payload và xử lý JSON trong luồng gõ tìm kiếm."
  },
  {
    "id": 128,
    "group": "API",
    "title": "Thông báo giỏ hàng vượt hạn mức ở dòng cụ thể",
    "prompt": "API xác định hai sản phẩm có mã 17 và 21 vượt hạn mức. Giao diện phải đánh dấu mọi dòng trong giỏ chứa một trong hai mã sản phẩm này và hiển thị thông báo theo ngôn ngữ của khách.\n\nPhản hồi cần có thông tin gì cho mỗi sản phẩm vi phạm?",
    "options": [
      "Chỉ một câu thông báo tiếng Việt.",
      "Chỉ số lượng dòng vi phạm là 2.",
      "Mã sản phẩm và mã lỗi ổn định để giao diện tra thông báo tương ứng.",
      "Toàn bộ SQL dùng để kiểm lịch sử."
    ],
    "correct": "C",
    "explanation": "Mã sản phẩm liên kết lỗi với các dòng trong giỏ. Mã lỗi ổn định cho phép dịch thông báo mà không phải phân tích câu chữ."
  },
  {
    "id": 129,
    "group": "API",
    "title": "Kiểm tra quyền xem chi tiết sản phẩm",
    "prompt": "Danh mục đã lọc sản phẩm theo loại thành viên. Người dùng vẫn có thể gửi thẳng request xem chi tiết bằng ID, kể cả khi sản phẩm không xuất hiện trong danh mục của họ. Nếu trang chi tiết áp dụng cùng quy tắc, endpoint cần kiểm tra quyền gì?",
    "options": [
      "Chỉ kiểm URL có định dạng đúng.",
      "Tin rằng sản phẩm ẩn ở danh mục sẽ không bao giờ được gọi trực tiếp.",
      "Dựa vào tên trang trước đó do client gửi.",
      "Kiểm sản phẩm thuộc công ty và người gọi có quyền xem trước khi trả dữ liệu."
    ],
    "correct": "D",
    "explanation": "Endpoint chi tiết là một đường đọc riêng. Quyền cần được xác định bằng dữ liệu của request và sản phẩm, kể cả khi client biết ID."
  },
  {
    "id": 130,
    "group": "API",
    "title": "Thêm dữ liệu tùy chọn cho trang chi tiết cũ",
    "prompt": "Trang mới cần thông tin biến thể của sản phẩm con. Client cũ đọc mảng items và bỏ qua các trường nó chưa biết. Nên bổ sung dữ liệu biến thể thế nào để client cũ vẫn đọc được các mục hiện có?",
    "options": [
      "Thêm mảng variants tùy chọn trong từng item và giữ các trường hiện có với cùng kiểu, cùng ý nghĩa.",
      "Đổi items thành object có khóa theo ID.",
      "Đưa toàn bộ biến thể vào trường itemId dạng chuỗi.",
      "Bỏ items rồi yêu cầu client gọi endpoint mới."
    ],
    "correct": "A",
    "explanation": "Thêm trường tùy chọn ở đúng cấp dữ liệu giữ cấu trúc mà client cũ dựa vào."
  },
  {
    "id": 131,
    "group": "API",
    "title": "Báo lỗi qua HTTP khi Redis mất kết nối",
    "prompt": "Công cụ giám sát gọi một endpoint để kiểm tra kết nối Redis và chỉ dựa vào mã HTTP để nhận biết thành công hay thất bại. Khi Redis mất kết nối, endpoint vẫn trả 200 và chỉ ghi lỗi trong nội dung phản hồi. Cần đổi phản hồi thế nào?",
    "options": [
      "Đổi chữ trong body thành màu đỏ.",
      "Trả status không thành công, chẳng hạn 503, kèm nội dung chẩn đoán gọn.",
      "Trả 204 và chuyển lỗi sang log client.",
      "Giữ 200 và thêm khoảng trắng để phân biệt."
    ],
    "correct": "B",
    "explanation": "Tín hiệu status phải biểu đạt được trạng thái mà hệ thống giám sát cần. Nội dung chỉ bổ sung chẩn đoán."
  },
  {
    "id": 132,
    "group": "API",
    "title": "Ý nghĩa của số lượng còn hàng trên trang",
    "prompt": "Số lượng còn hàng trên trang có thể cập nhật chậm hơn DB. Khách thấy còn 1 sản phẩm, nhưng người khác có thể mua trước. API nên mô tả ý nghĩa của trường Available và cách xử lý khi khách đặt mua thế nào?",
    "options": [
      "Available là số lượng được giữ riêng cho mọi người đang xem.",
      "Khi Available dương, client có thể bỏ kiểm tra lúc đặt.",
      "Available là số lượng tham khảo tại thời điểm đọc. Luồng đặt mua kiểm lại và có thể trả hết hàng.",
      "Luôn trả Available bằng số lớn để tránh khách bỏ giỏ."
    ],
    "correct": "C",
    "explanation": "Thông tin hiển thị không giữ hàng. Luồng ghi mới quyết định được khả năng mua tại thời điểm giao dịch."
  },
  {
    "id": 133,
    "group": "API",
    "title": "Xem giá vận chuyển theo từng lựa chọn",
    "prompt": "Khách được miễn cước với phương thức có phí lớn hơn 0. Trang hiển thị hai phương thức: nhận tại cửa hàng có phí 0 và giao tiêu chuẩn có phí 8. Hiện API lấy mức phí của phương thức khách đang chọn để xét ưu đãi cho cả hai. Cần đổi cách xét ưu đãi thế nào?",
    "options": [
      "Chỉ tính lại sau khi hoàn tất thanh toán.",
      "Dùng 8 làm cước cho mọi tùy chọn.",
      "Dùng số lượng sản phẩm để thay cho giá từng tùy chọn.",
      "Tính ưu đãi riêng theo cước gốc của từng tùy chọn trước khi trả danh sách."
    ],
    "correct": "D",
    "explanation": "Hai lựa chọn có cước đầu vào khác nhau nên mỗi lựa chọn phải có kết quả riêng."
  },
  {
    "id": 134,
    "group": "API",
    "title": "Kiểm hạn mức khi sửa một dòng giỏ hàng",
    "prompt": "Giỏ có sản phẩm 17 và 21. Khi khách tăng số lượng của sản phẩm 17, API sửa giỏ chỉ kiểm hạn mức của sản phẩm đó. Bước đặt hàng sẽ kiểm cả giỏ. Sản phẩm 17 có thể nằm trên nhiều dòng do có nhiều lựa chọn đóng gói. Nên lấy số lượng nào trong giỏ để kiểm hạn mức cho lần sửa này?",
    "options": [
      "Tổng số lượng của sản phẩm 17 trên mọi dòng sau lần sửa.",
      "Chỉ số lượng mới trên dòng vừa sửa.",
      "Chỉ phần tăng thêm so với trước khi sửa.",
      "Tổng số lượng của 17 và 21 cộng chung."
    ],
    "correct": "A",
    "explanation": "Phạm vi kiểm là một mã sản phẩm, nhưng số lượng phải tính trên mọi dòng mang mã đó. Quy tắc độc lập theo sản phẩm không cần tính đến mã 21 ở bước này."
  },
  {
    "id": 135,
    "group": "SQL/EF Core",
    "title": "Lấy nhiều tập kết quả mà không lặp dữ liệu",
    "prompt": "Một sản phẩm có 4 ảnh và 3 mức giá độc lập. Nối cả hai bảng trong một SELECT tạo 12 dòng.\n\nỨng dụng cần lấy đủ ảnh và giá trong một lần gọi DB. Làm sao tránh việc mỗi ảnh bị lặp lại cho từng mức giá?",
    "options": [
      "Dùng TOP 4 trên JOIN để còn tối đa bốn dòng.",
      "Trả từng tập ảnh và giá bằng các SELECT riêng trong cùng procedure, rồi ghép theo ProductID.",
      "Dùng INNER JOIN ảnh với giá theo số thứ tự.",
      "Dùng DISTINCT trên tất cả cột và giả định sẽ còn bảy dòng."
    ],
    "correct": "B",
    "explanation": "Nhiều result set trong một lần gọi giữ đủ hai tập mà không tạo tích của các quan hệ độc lập."
  },
  {
    "id": 136,
    "group": "SQL/EF Core",
    "title": "Lựa chọn điều kiện JOIN cho dữ liệu nhiều công ty",
    "prompt": "Hai bảng Product và ProductPrice đều có CompanyID. Mã sản phẩm chỉ duy nhất trong phạm vi một công ty. Khi lấy giá của sản phẩm 17 cho công ty 3, cần nối và lọc theo những cột nào để không lấy nhầm giá của công ty khác?",
    "options": [
      "JOIN theo ProductID và lọc p.ID = 17, không cần CompanyID.",
      "Chỉ JOIN theo CompanyID.",
      "JOIN theo cả ProductID lẫn CompanyID, đồng thời lọc sản phẩm theo công ty 3 và ID 17.",
      "JOIN theo tên hiển thị rồi lấy dòng đầu."
    ],
    "correct": "C",
    "explanation": "Một ID nội bộ được tái sử dụng giữa các công ty. Khóa ghép đảm bảo giá thuộc đúng sản phẩm trong đúng phạm vi."
  },
  {
    "id": 137,
    "group": "SQL/EF Core",
    "title": "Tính số lượng đã mua khi chưa có lịch sử",
    "prompt": "Truy vấn dùng SUM(Quantity) để tính số lượng đã mua trong các đơn chưa hủy của một tài khoản. Nếu không có đơn nào phù hợp, nên dùng biểu thức SQL nào cho Purchased để phép so sánh Purchased + Requested > SellLimit vẫn cho kết quả đúng?",
    "options": [
      "SUM(Quantity) + 0",
      "COUNT(Quantity) để thay cho tổng số lượng",
      "SUM(DISTINCT Quantity)",
      "COALESCE(SUM(Quantity), 0)"
    ],
    "correct": "D",
    "explanation": "SUM trên tập rỗng trả NULL. Thay NULL bằng 0 cho phép so sánh đúng mà vẫn giữ tổng số lượng nếu có đơn."
  },
  {
    "id": 138,
    "group": "SQL/EF Core",
    "title": "Chỉ tính lịch sử mua đã được lưu thành công",
    "prompt": "Truy vấn kiểm tra hạn mua đang đọc lịch sử đơn bằng NOLOCK. Một giao dịch khác đánh dấu đơn là đã hủy nhưng chưa commit. Sau đó giao dịch lỗi và DB hoàn tác thay đổi. Cần sửa truy vấn ở đâu để chỉ tính lịch sử đã commit?",
    "options": [
      "Bỏ NOLOCK khỏi luồng kiểm lịch sử và chọn mức cô lập đọc dữ liệu đã commit, phù hợp với giao dịch đặt đơn.",
      "Giữ NOLOCK rồi thêm DISTINCT.",
      "Thêm ORDER BY vào truy vấn SUM.",
      "Chuyển phép SUM thành COUNT."
    ],
    "correct": "A",
    "explanation": "NOLOCK có thể đọc trạng thái chưa commit. Một lần đọc như vậy có thể loại nhầm đơn khỏi tổng lịch sử."
  },
  {
    "id": 139,
    "group": "SQL/EF Core",
    "title": "Đo chi phí trước khi thêm index cho kiểm hạn mua",
    "prompt": "Stored procedure kiểm hạn mua cho một tài khoản với 20 sản phẩm. Nhóm nghi truy vấn đọc quá nhiều dữ liệu lịch sử. Cần thu thập gì để biết bảng nào bị đọc nhiều và số dòng SQL Server ước lượng có sát số dòng thực tế không?",
    "options": [
      "Chỉ xem độ dài file procedure.",
      "Lấy actual execution plan cùng số logical reads trên đầu vào đại diện.",
      "Chỉ đếm số cột trong bảng đơn hàng.",
      "Lấy kích thước image của API."
    ],
    "correct": "B",
    "explanation": "Execution plan thực tế cho số dòng ước lượng và số dòng thực. Logical reads chỉ ra lượng đọc theo bảng."
  },
  {
    "id": 140,
    "group": "SQL/EF Core",
    "title": "Đưa danh sách mã sản phẩm vào một lần gọi SQL",
    "prompt": "Một lần kiểm giỏ có thể gửi hàng chục cặp mã sản phẩm và số lượng. Cần gửi cả lô bằng một câu lệnh cố định, không ghép chuỗi SQL từ dữ liệu giỏ. Stored procedure đã biết cách đọc JSON. Nên truyền dữ liệu vào thế nào?",
    "options": [
      "Ghép các dòng giỏ thành các mệnh đề OR rồi nối vào SQL.",
      "Gọi procedure riêng cho từng dòng giỏ.",
      "Truyền danh sách mã và số lượng dưới dạng một tham số JSON, rồi đọc thành tập dòng bằng OPENJSON.",
      "Gửi một chuỗi chỉ có tên sản phẩm, rồi tìm lại mọi ID theo tên."
    ],
    "correct": "C",
    "explanation": "Tham số JSON giữ lô dữ liệu tách khỏi văn bản lệnh. OPENJSON cho phép xử lý các mục dưới dạng một tập dòng trong cùng lượt gọi."
  },
  {
    "id": 141,
    "group": "Debug",
    "title": "Ghép dữ liệu theo khóa mà không quét lại cả danh sách",
    "prompt": "Stored procedure trả về 500 sản phẩm con và 2.000 ảnh. Mã C# hiện quét lại cả 2.000 ảnh cho mỗi sản phẩm để ghép theo ProductID. Nên tổ chức dữ liệu ảnh thế nào để giảm số lần tìm mà mỗi sản phẩm vẫn nhận đủ ảnh?",
    "options": [
      "Sắp ảnh theo tên rồi vẫn quét đủ danh sách cho từng sản phẩm.",
      "Giữ một ảnh cuối cùng cho mỗi sản phẩm trong dictionary.",
      "Mở truy vấn SQL riêng cho từng sản phẩm con.",
      "Tạo lookup nhóm ảnh theo ProductID một lần rồi truy cập nhóm tương ứng cho mỗi sản phẩm."
    ],
    "correct": "D",
    "explanation": "Lookup dùng lại kết quả nhóm thay vì quét tất cả ảnh cho từng sản phẩm. Mỗi khóa vẫn có thể chứa nhiều ảnh."
  },
  {
    "id": 142,
    "group": "SQL/EF Core",
    "title": "Giữ nhóm OR khi thêm điều kiện công ty",
    "prompt": "Sản phẩm phải thuộc công ty 3. Trong các sản phẩm của công ty đó, cần lấy sản phẩm có tên hoặc SKU khớp từ khóa. Điều kiện WHERE nào áp dụng đúng cả hai yêu cầu?",
    "options": [
      "CompanyID = @company AND (Title LIKE @term OR Sku = @sku)",
      "CompanyID = @company AND Title LIKE @term OR Sku = @sku",
      "CompanyID = @company OR (Title LIKE @term AND Sku = @sku)",
      "CompanyID = @company AND Title LIKE @term AND Sku = @sku"
    ],
    "correct": "A",
    "explanation": "Ngoặc nhóm hai cách khớp từ khóa. Điều kiện công ty được áp dụng cho cả hai nhánh."
  },
  {
    "id": 143,
    "group": "Testing",
    "title": "So sánh dữ liệu chi tiết từ cache và DB",
    "prompt": "Trang chi tiết phải hiển thị cùng dữ liệu dù lấy từ cache hay DB. Với gói chứa sản phẩm con có biến thể riêng, cần tạo dữ liệu test thế nào để phát hiện trang lấy từ cache bị thiếu ảnh của biến thể con?",
    "options": [
      "Chỉ kiểm một sản phẩm đơn, không có ảnh.",
      "Tạo gói có biến thể con với ảnh đặc trưng. Đọc cả hai đường và đối chiếu ảnh, biến thể và liên kết cha con.",
      "Kiểm cache trả status thành công cho bất kỳ ID nào.",
      "Chỉ đối chiếu tên của gói cha."
    ],
    "correct": "B",
    "explanation": "Dữ liệu có quan hệ lồng và một ảnh nhận diện bắt trực tiếp lỗi bỏ sót một nhánh khi dựng từ cache."
  },
  {
    "id": 144,
    "group": "Testing",
    "title": "Kiểm tra mã đọc cũ với stored procedure mới",
    "prompt": "Ứng dụng cũ đọc giá từ tập kết quả thứ hai. Trong lúc triển khai, ứng dụng cũ có thể gọi stored procedure mới. Chọn hai việc cần làm trong một bài test để phát hiện tập kết quả giá bị đổi vị trí hoặc một cột giá bị đổi kiểu.",
    "options": [
      "Chỉ kiểm tên procedure không đổi.",
      "Gọi procedure mới trên DB thử bằng bộ đọc của ứng dụng cũ.",
      "Xác nhận bộ đọc ánh xạ được đúng ID và giá mẫu đã biết trước.",
      "Chỉ kiểm procedure mới chạy thành công trong công cụ SQL."
    ],
    "correct": "BC",
    "explanation": "Cặp tương thích cần kiểm là bộ đọc cũ với đầu ra mới. Dữ liệu mẫu khiến lỗi ánh xạ nhìn thấy được."
  },
  {
    "id": 145,
    "group": "Testing",
    "title": "Kiểm tra hai request dùng chung một lần tải danh mục",
    "prompt": "Bài test cần xác nhận hai request của cùng công ty chỉ khiến một instance tải danh mục gốc một lần. Làm sao để request thứ hai vào lúc lần tải do request đầu tiên bắt đầu vẫn chưa xong?",
    "options": [
      "Dùng Sleep ngẫu nhiên trước mỗi request.",
      "Chạy tuần tự và kiểm tổng một lần.",
      "Chỉ kiểm cả hai trả cùng tên sản phẩm.",
      "Giữ lượt tải đầu bằng tín hiệu, đợi yêu cầu thứ hai đi vào đường tải rồi mới nhả tín hiệu. Xác nhận chỉ có một lần tải."
    ],
    "correct": "D",
    "explanation": "Xác nhận yêu cầu thứ hai đã đến điểm cần kiểm trước khi nhả lượt tải đầu. Chỉ khởi chạy yêu cầu thứ hai chưa bảo đảm hai lượt tải thật sự chồng thời gian."
  },
  {
    "id": 146,
    "group": "Testing",
    "title": "Kiểm cache dùng lại đúng phạm vi thành viên",
    "prompt": "Hai thành viên cùng công ty dùng chung dữ liệu sản phẩm gốc, nhưng chỉ nhóm A được xem giá ưu đãi. Cần bài test nào để phát hiện lỗi cache lưu kết quả dành cho A rồi trả luôn kết quả đó cho B?",
    "options": [
      "Cho A làm nóng cache trước, gọi lại với B trên cùng cache và kiểm B không nhận giá ưu đãi.",
      "Tắt cache cho cả hai request rồi so giá.",
      "Dùng hai cache tách biệt cho A và B.",
      "Cấp quyền nhóm A cho cả hai rồi kiểm kết quả giống nhau."
    ],
    "correct": "A",
    "explanation": "Dùng lại cache theo thứ tự A rồi B buộc B đi qua dữ liệu A đã làm nóng, nơi lỗi phạm vi có thể lộ ra."
  },
  {
    "id": 147,
    "group": "Testing",
    "title": "Bảo vệ request đang xử lý khi rút instance cũ",
    "prompt": "Cần thử thế nào trên môi trường mô phỏng bộ cân bằng tải để xác nhận request đặt hàng đang xử lý vẫn hoàn tất khi instance cũ được rút khỏi nhóm phục vụ?",
    "options": [
      "Chỉ kiểm cả hai instance có cùng phiên bản Docker.",
      "Bắt đầu một checkout có điểm chờ, chuyển traffic, xác nhận request đó hoàn tất và request mới vào nhóm mới.",
      "Tắt máy cũ khi chưa có traffic rồi kiểm trang chủ.",
      "Gửi một request sau khi dừng hết máy cũ và chỉ kiểm DNS."
    ],
    "correct": "B",
    "explanation": "Ca kiểm tạo đúng tình huống cần bảo vệ: request cũ còn chạy trong lúc request mới đã chuyển sang nhóm khác."
  },
  {
    "id": 148,
    "group": "Testing",
    "title": "Kiểm tra trang chi tiết khi Redis lỗi",
    "prompt": "Khi Redis không hoạt động, trang chi tiết vẫn lấy được dữ liệu từ SQL. Bài test nào kiểm tra cả dữ liệu người dùng nhận được và số lần ứng dụng phải tải lại dữ liệu từ SQL?",
    "options": [
      "Cho Redis trống và SQL cũng báo lỗi rồi chỉ kiểm log.",
      "Bật Redis và kiểm lần gọi thành công bình thường.",
      "Cho Redis lỗi với một batch, trả dữ liệu mẫu từ procedure đầy đủ, rồi kiểm trang trả đủ dữ liệu và chỉ gọi fallback một lần.",
      "Chỉ kiểm cache có gửi lỗi tới công cụ ghi log."
    ],
    "correct": "C",
    "explanation": "Kịch bản này kiểm được hai yêu cầu quan sát được: vẫn phục vụ đầy đủ và không chạy lặp truy vấn fallback."
  },
  {
    "id": 149,
    "group": "Testing",
    "title": "Miễn phí vận chuyển khi so hai tùy chọn",
    "prompt": "Khách đủ điều kiện miễn cước. Nhận tại cửa hàng vốn có phí 0, còn giao tiêu chuẩn có phí 8. Chỉ phương thức có phí lớn hơn 0 mới được áp dụng voucher. Bài test nào phát hiện được lỗi gán voucher cho cả hai phương thức?",
    "options": [
      "Chỉ kiểm tổng phí cuối cùng của cả hai đều bằng 0.",
      "Chỉ kiểm phương thức nhận tại cửa hàng xuất hiện.",
      "Chỉ kiểm khách có quyền dùng voucher.",
      "Kiểm phí cuối của cả hai là 0, đồng thời chỉ giao tiêu chuẩn có mã giảm phí áp dụng."
    ],
    "correct": "D",
    "explanation": "Tổng phí giống nhau không thể cho biết voucher đã được gán đúng phương thức. Kiểm cả mã áp dụng làm lộ khác biệt."
  },
  {
    "id": 150,
    "group": "Testing",
    "title": "Giữ đơn hợp lệ và bỏ cả hai tên trạng thái hủy",
    "prompt": "Lịch sử có ba đơn của cùng một sản phẩm: Paid mua 2, Cancel mua 3 và Cancelled mua 4. Cancel và Cancelled đều có nghĩa là đơn đã hủy. Bài test nào phát hiện truy vấn chỉ loại một trong hai trạng thái đã hủy?",
    "options": [
      "Đưa đủ ba đơn vào DB thử và xác nhận tổng đã mua bằng 2.",
      "Chỉ đưa đơn Paid và xác nhận tổng là 2.",
      "Chỉ kiểm truy vấn trả số không âm.",
      "Chỉ kiểm kết quả nhỏ hơn tổng 9."
    ],
    "correct": "A",
    "explanation": "Dùng cả hai giá trị hủy cùng một đơn hợp lệ giúp phát hiện bỏ sót bất kỳ trạng thái hủy nào."
  },
  {
    "id": 151,
    "group": "Debug",
    "title": "Hai luồng làm mất một lượt tăng bộ đếm",
    "prompt": "Hai luồng cùng đọc counter = 40 rồi mỗi luồng thực hiện phép tăng dựa trên giá trị vừa đọc. Giả sử cả hai đọc trước khi bên nào ghi. Vì sao kết quả có thể là 41?",
    "options": [
      "Mỗi luồng đọc 40 rồi cùng ghi 41 vì phép tăng gồm đọc, tính và ghi.",
      "Kiểu int chỉ cộng được một lần trên mỗi tiến trình.",
      "CLR tự bỏ phép tăng của luồng đến sau.",
      "Hai phép tăng được cộng thành 42 rồi giảm về 41."
    ],
    "correct": "A",
    "explanation": "Phép tăng thông thường không bảo đảm nguyên tử. Với một biến đếm độc lập, Interlocked.Increment thực hiện phép tăng nguyên tử."
  },
  {
    "id": 152,
    "group": "Debug",
    "title": "Vì sao chờ Task.Result có thể làm treo cửa sổ?",
    "prompt": "Ứng dụng desktop có một luồng giao diện. Đoạn xử lý sự kiện trên luồng đó gọi LoadAsync().Result. Bên trong LoadAsync(), await phải chờ I/O. Khi I/O xong, phần mã sau await được lên lịch chạy lại trên luồng giao diện. Vì sao giao diện có thể bị treo?",
    "options": [
      "I/O không thể chạy nếu ứng dụng có cửa sổ.",
      "Luồng UI bị Result chặn, còn phần tiếp theo cần chính luồng đó để hoàn tất Task.",
      "Result tự tạo một worker mới nhưng worker không thấy biến cục bộ.",
      "await làm mất kết quả nếu được gọi từ UI."
    ],
    "correct": "B",
    "explanation": "Hai bên chờ nhau. Dùng await xuyên suốt để trả quyền điều khiển về vòng lặp của UI."
  },
  {
    "id": 153,
    "group": "Debug",
    "title": "WhenAll đợi cả hai việc khi một việc lỗi",
    "prompt": "Task A lỗi sau 10 ms. Task B độc lập, hoàn thành sau 200 ms. Cả hai được đưa vào Task.WhenAll, và B không nhận tín hiệu hủy. Khối catch quanh await chạy khi nào?",
    "options": [
      "Ngay khi A lỗi, rồi B tự bị hủy.",
      "Ngay khi A lỗi, dù B vẫn chạy và không bị hủy.",
      "Sau khi B hoàn thành, vì Task tổng hợp đợi cả hai đạt trạng thái kết thúc.",
      "Không chạy vì B hoàn thành thành công."
    ],
    "correct": "C",
    "explanation": "WhenAll đợi tất cả tác vụ thành phần kết thúc. Một lỗi không tự gửi tín hiệu hủy cho các tác vụ khác."
  },
  {
    "id": 154,
    "group": "Debug",
    "title": "Xử lý khi thao tác chờ quyền chạy bị hủy",
    "prompt": "SemaphoreSlim cho tối đa bốn tác vụ chạy cùng lúc. WaitAsync(token) bị hủy khi tác vụ vẫn đang chờ, nhưng khối finally vẫn gọi Release().\n\nNên đặt WaitAsync và khối try/finally thế nào?",
    "options": [
      "Đổi WaitAsync thành Sleep.",
      "Gọi Release hai lần để bù thao tác chờ.",
      "Bắt lỗi hủy rồi vẫn đi vào phần được bảo vệ.",
      "Đặt await WaitAsync trước khối try giữ suất, rồi chỉ Release trong finally sau khi đã lấy suất."
    ],
    "correct": "D",
    "explanation": "Chỉ trả suất đã lấy thành công. Nếu WaitAsync lỗi trước try, phần trả suất không chạy."
  },
  {
    "id": 155,
    "group": "Debug",
    "title": "ConcurrentDictionary vẫn chạy hàm tải hai lần",
    "prompt": "Hai request cùng gọi GetOrAdd(k, factory) khi khóa k chưa có. Mỗi lần factory chạy, nó bắt đầu một truy vấn DB. Cả hai truy vấn có thể bắt đầu dù chỉ một giá trị được lưu. Làm sao để hai request trong cùng tiến trình chờ chung một lần tải?",
    "options": [
      "Lưu Lazy<Task<T>> và chỉ đọc Value của Lazy mà GetOrAdd trả về.",
      "Giữ factory cũ vì GetOrAdd bảo đảm factory chỉ chạy một lần.",
      "Đổi kiểu khóa từ số sang chuỗi.",
      "Đọc ContainsKey rồi mới gọi factory và gán kết quả."
    ],
    "correct": "A",
    "explanation": "GetOrAdd có thể gọi factory ở nhiều luồng. Lazy trì hoãn công việc đến lúc truy cập giá trị của phần tử thắng."
  },
  {
    "id": 156,
    "group": "Debug",
    "title": "Thêm việc vào hàng đợi đã đầy",
    "prompt": "Hàng đợi Channel có giới hạn sức chứa và đang đầy. FullMode được đặt là Wait, nhưng đoạn mã đưa dữ liệu vào hàng đợi dùng TryWrite. TryWrite trả về gì và phần tử mới có vào hàng đợi không?",
    "options": [
      "Chặn thread đến khi có chỗ.",
      "TryWrite trả false ngay và job chưa vào hàng đợi.",
      "Tự hủy job cũ nhất để nhường chỗ.",
      "Bỏ qua giới hạn và thêm job mới."
    ],
    "correct": "B",
    "explanation": "TryWrite là thao tác thử ghi ngay. FullMode.Wait cho phép dùng WriteAsync để chờ có chỗ, nếu chính sách của producer muốn chờ."
  },
  {
    "id": 157,
    "group": "Debug",
    "title": "Ghi đồng thời làm mất phần tử kết quả",
    "prompt": "Tám task cùng gọi Add trên một List<Result>. Đôi lúc danh sách bị thiếu kết quả. Thứ tự đầu ra không quan trọng. Cần làm gì để các task vẫn chạy đồng thời mà không cùng ghi vào một danh sách?",
    "options": [
      "Đặt biến List thành readonly.",
      "Thêm await Task.Yield trước mỗi Add.",
      "Để mỗi task trả về Result riêng, rồi tập hợp kết quả sau khi các task hoàn tất.",
      "Tăng Capacity của List để đảm bảo không cấp phát lại."
    ],
    "correct": "C",
    "explanation": "Mỗi task sở hữu kết quả riêng. Sau khi đợi xong, một nơi tổng hợp mà không có ghi đồng thời lên List."
  },
  {
    "id": 158,
    "group": "Debug",
    "title": "Hai lần lấy khóa ngược thứ tự",
    "prompt": "Luồng A giữ khóa X rồi chờ Y. Luồng B giữ khóa Y rồi chờ X. Cả hai cần giữ cả hai khóa để cập nhật. Nên tổ chức việc lấy khóa thế nào để hai luồng không chờ lẫn nhau?",
    "options": [
      "Đổi tên cả hai khóa thành cùng tên biến ở mỗi hàm.",
      "Giảm số log bên trong khóa.",
      "Dùng Task.Run cho một trong hai luồng.",
      "Quy định cả hai đường xử lý luôn lấy X trước Y."
    ],
    "correct": "D",
    "explanation": "Thứ tự khóa nhất quán loại khả năng một bên giữ Y rồi chờ X trong khi bên kia đang giữ X."
  },
  {
    "id": 159,
    "group": "Debug",
    "title": "Hủy một request làm hỏng lượt tải dùng chung",
    "prompt": "Ba request đang chờ chung một Task tải dữ liệu. Task dùng token của request đầu tiên. Khi client đầu tiên ngắt kết nối, hai request còn lại vẫn cần kết quả. Nên dùng token hủy thế nào để request đầu tiên có thể ngừng chờ mà lần tải chung vẫn tiếp tục?",
    "options": [
      "Task dùng chung có thời hạn riêng. Mỗi request dùng token của mình để dừng chờ kết quả.",
      "Truyền token của request nhanh nhất cho cả ba.",
      "Hủy cả ba khi bất kỳ người dùng nào rời trang.",
      "Bỏ mọi thời hạn và để từng request chờ mãi."
    ],
    "correct": "A",
    "explanation": "Vòng đời của công việc chia sẻ khác với vòng đời của từng người chờ. Dừng chờ riêng không hủy công việc cho người khác."
  },
  {
    "id": 160,
    "group": "Investigate",
    "title": "Phân biệt thiếu worker thread và CPU bão hòa",
    "prompt": "Khi tăng tải, API chậm rõ rệt. CPU khoảng 35%, ngày càng có nhiều việc phải chờ trong ThreadPool, và nhiều luồng đang đứng chờ tại Task.Result.\n\nGiả thuyết nào giải thích được cả ba dấu hiệu?",
    "options": [
      "CPU đã đầy và cần thêm core ngay.",
      "Nghi thiếu thread khả dụng do chờ đồng bộ. Đối chiếu stack chặn và xu hướng hàng đợi ThreadPool.",
      "DB chắc chắn thiếu index vì CPU ứng dụng thấp.",
      "Cần tăng lượng request thử trước khi đọc thêm số liệu."
    ],
    "correct": "B",
    "explanation": "Thread bị giữ trong lúc đợi I/O có thể kéo chậm công việc xếp hàng dù CPU còn rảnh. Stack và counter kiểm tra được giả thuyết này."
  },
  {
    "id": 161,
    "group": "Investigate",
    "title": "Cùng một triệu request nhưng áp lực khác nhau",
    "prompt": "Đợt A nhận đều 1.000.000 request trong 24 giờ. Đợt B nhận đều 1.000.000 request trong 10 phút. Nên dùng đại lượng nào để so sánh lượng request đến API trong hai đợt?",
    "options": [
      "Chỉ số 1.000.000 vì hai đợt có cùng tổng.",
      "Chỉ thời gian của request nhanh nhất.",
      "Request mỗi giây theo khung thời gian, số request đang xử lý và ngân sách độ trễ.",
      "Số máy của đợt trước mà không cần số liệu tải."
    ],
    "correct": "C",
    "explanation": "A xấp xỉ 11,6 request mỗi giây, B xấp xỉ 1.667. Số đang xử lý còn phụ thuộc thời gian mỗi request."
  },
  {
    "id": 162,
    "group": "Investigate",
    "title": "Trung bình tốt nhưng một nhóm bị chậm",
    "prompt": "Thời gian phản hồi trung bình của API vẫn ổn định sau triển khai, nhưng người dùng thuộc một nhóm công ty báo trang tải rất chậm. Cần xem số liệu gì để phát hiện nhóm bị chậm?",
    "options": [
      "Chỉ tổng số request của cả tuần.",
      "Chỉ request phản hồi nhanh nhất của mỗi công ty.",
      "Độ trễ trung bình gộp thêm nhiều route.",
      "Xem p95 hoặc p99 theo route và nhóm công ty, kèm số mẫu và tỷ lệ lỗi."
    ],
    "correct": "D",
    "explanation": "Phân vị thể hiện phần đuôi của độ trễ. Chia đúng nhóm và nhìn số mẫu giúp tránh kết luận dựa vào vài lượt đo."
  },
  {
    "id": 163,
    "group": "Investigate",
    "title": "Tìm điểm nghẽn trong một phân vùng hàng đợi",
    "prompt": "Hệ thống đưa job vào các phân vùng theo công ty. Worker ở hầu hết phân vùng vẫn còn rảnh, nhưng một số job phải chờ lâu. Nên xem số liệu gì theo từng phân vùng để biết nơi nào đang dồn nhiều việc?",
    "options": [
      "Tốc độ nhận, xử lý và tuổi job cũ nhất của từng phân vùng, cùng tỷ trọng của các công ty.",
      "Chỉ tổng số job đã hoàn tất trong ngày.",
      "Thời gian tạo file Docker của worker.",
      "Chỉ số CPU trung bình của mọi tiến trình."
    ],
    "correct": "A",
    "explanation": "Số trung bình toàn hệ thống có thể che một điểm nghẽn cục bộ. Backlog và tuổi job cho từng phân vùng chỉ ra nơi bị dồn tải."
  },
  {
    "id": 164,
    "group": "Investigate",
    "title": "Chờ kết nối lâu dù truy vấn SQL vẫn nhanh",
    "prompt": "Mỗi request lấy kết nối DB rồi giữ kết nối trong lúc chờ một dịch vụ HTTP chậm. Khi tải tăng, các request phải chờ lấy kết nối lâu hơn dù SQL vẫn chạy nhanh. Nên đo gì để xác nhận nguyên nhân?",
    "options": [
      "Số cột mỗi bảng.",
      "Thời gian giữ kết nối từ lúc lấy đến lúc trả, và phần thời gian chồng với lời gọi HTTP.",
      "Chỉ thời gian của SELECT chậm nhất.",
      "Tỷ lệ cache hit của trình duyệt."
    ],
    "correct": "B",
    "explanation": "Giữ kết nối qua bước không dùng DB làm giảm số kết nối sẵn có, ngay cả khi thời gian thực thi SQL thấp."
  },
  {
    "id": 165,
    "group": "Investigate",
    "title": "Nhận diện số lần thử lại bị nhân qua nhiều tầng",
    "prompt": "Gateway, API và thư viện HTTP đều có thể thử gửi lại yêu cầu tới cùng một dịch vụ. Khi dịch vụ đích gặp lỗi, số request đến đó tăng mạnh dù số request người dùng gửi không tăng. Chọn hai loại dữ liệu giúp kiểm tra nguyên nhân.",
    "options": [
      "Số lần thử theo từng tầng gắn cùng mã request gốc.",
      "Kích thước nội dung trang chủ.",
      "Tỷ lệ số lượt gọi dịch vụ đích trên mỗi request gốc trong cửa sổ lỗi.",
      "Số route đăng ký lúc khởi động."
    ],
    "correct": "AC",
    "explanation": "Xem cả số lần thử theo tầng và tỷ lệ khuếch đại giúp phân biệt retry lồng nhau với tăng lưu lượng thật."
  },
  {
    "id": 166,
    "group": "Investigate",
    "title": "GC tăng sau khi trả danh sách rất lớn",
    "prompt": "Bộ nhớ của tiến trình tăng rồi giảm trở lại sau khi GC chạy. Trang danh sách vẫn chậm và CPU tăng khi phản hồi chứa nhiều dữ liệu. Nên thu thập số liệu gì để biết ứng dụng có đang cấp phát nhiều đối tượng tồn tại trong thời gian ngắn không?",
    "options": [
      "Chỉ lấy heap sau khi mọi request kết thúc.",
      "Đếm số kết nối Redis đang mở.",
      "Nhìn số dòng trong bảng Product.",
      "Đo tốc độ cấp phát, thời gian GC và kiểu object được cấp phát theo request có payload lớn."
    ],
    "correct": "D",
    "explanation": "Bộ nhớ cuối kỳ có thể ổn định dù chi phí cấp phát và thu gom cao lúc xử lý request."
  },
  {
    "id": 167,
    "group": "Investigate",
    "title": "Xác định vì sao tăng instance không tăng thông lượng",
    "prompt": "Sau khi tăng số instance API từ 4 lên 8, hệ thống vẫn xử lý được cùng số request mỗi giây. Thời gian chờ SQL tăng và CPU của DB gần mức tối đa. Nên kiểm tra gì trước khi tăng thêm instance API?",
    "options": [
      "Đo thông lượng, CPU và thời gian chờ ở DB tại từng mức tải, rồi đối chiếu số truy vấn trên mỗi request.",
      "Chỉ đo CPU trung bình của API.",
      "Đếm số cổng mạng mở trên từng container.",
      "Chỉ kiểm API có phân đều số request hay không."
    ],
    "correct": "A",
    "explanation": "Khi tầng dùng chung đã bão hòa, thêm API có thể chỉ làm nhiều công việc xếp hàng tại DB."
  },
  {
    "id": 168,
    "group": "Investigate",
    "title": "Kiểm lưu lượng mà công cụ thử tải thực sự gửi",
    "prompt": "Công cụ kiểm thử được đặt mục tiêu gửi 5.000 request mỗi giây, nhưng máy chạy công cụ đã dùng hết CPU. Server ghi nhận ít request hơn mục tiêu. Cần kiểm tra gì trước khi kết luận về sức chịu tải của server?",
    "options": [
      "Tăng số request mục tiêu trên cùng máy cho đến khi server lỗi.",
      "So tốc độ gửi thực tế, tài nguyên máy phát tải và tốc độ nhận phía server.",
      "Bỏ qua số liệu máy phát tải vì mục tiêu đã ghi 5.000.",
      "Chỉ đọc p50 của server."
    ],
    "correct": "B",
    "explanation": "Máy phát tải có thể là nút nghẽn. Cần xác nhận tải thực sự đến server trước khi diễn giải kết quả."
  },
  {
    "id": 169,
    "group": "Design",
    "title": "Ước lượng số request đang xử lý",
    "prompt": "Trong trạng thái ổn định, API xử lý trung bình 2.000 request mỗi giây. Từ lúc vào hệ thống đến lúc hoàn tất, mỗi request mất trung bình 100 ms.\n\nTại một thời điểm bất kỳ, trung bình có bao nhiêu request đang chờ hoặc đang được xử lý?",
    "options": [
      "20.",
      "2.000.",
      "200.",
      "20.000."
    ],
    "correct": "C",
    "explanation": "Lấy tốc độ đến nhân với thời gian trung bình trong hệ thống: 2.000 × 0,1 giây = 200. Đây là mức trung bình, còn đỉnh tải cần đo riêng."
  },
  {
    "id": 170,
    "group": "Design",
    "title": "Giới hạn hàng đợi khi đầu vào vượt đầu ra",
    "prompt": "Có 1.000 công việc mới mỗi giây trong 10 giây. Nhóm xử lý chỉ hoàn tất 600 công việc mỗi giây. Hàng đợi ban đầu trống và chỉ chứa được 1.000 công việc chờ.\n\nAPI nên xử lý thế nào khi hết chỗ?",
    "options": [
      "Cam kết nhận cả 10.000 job dù không thể lưu chúng.",
      "Để phía ứng dụng giữ thêm vô hạn trong RAM.",
      "Thêm retry ngay trong request mỗi khi hàng đợi đầy.",
      "Chỉ xác nhận job khi đã nhận vào hàng đợi. Khi đầy, từ chối phần vượt bằng phản hồi quá tải phù hợp."
    ],
    "correct": "D",
    "explanation": "Nếu nhận tất cả, số công việc chờ tăng khoảng 400 mỗi giây. Hàng đợi kín sau khoảng 2,5 giây. Chỉ xác nhận những công việc đã vào hàng đợi để bên gọi biết yêu cầu nào chưa được nhận."
  },
  {
    "id": 171,
    "group": "Design",
    "title": "Giới hạn tải khi nén ảnh trong API",
    "prompt": "Một request đọc tệp qua mạng rồi nén ảnh. Khi nhiều request đến cùng lúc, việc nén khiến CPU chạy hết công suất. Nên tổ chức hai bước thế nào để API vẫn phản hồi và việc nén vẫn thực hiện được?",
    "options": [
      "Dùng I/O async cho bước đọc. Đưa nén sang số worker giới hạn hoặc tách tài nguyên nếu cần.",
      "Bọc toàn bộ nén ảnh bằng Task.Run cho mọi request và để chạy không giới hạn.",
      "Thêm async vào chữ ký hàm nén để tự giảm CPU.",
      "Tăng kích cỡ tệp trước khi nén."
    ],
    "correct": "A",
    "explanation": "Async giúp nhường thread khi chờ I/O. Bước thuần CPU vẫn cần thời gian CPU, nên cần giới hạn lượng việc đồng thời."
  },
  {
    "id": 172,
    "group": "Design",
    "title": "Tính giới hạn chung của dịch vụ phụ thuộc",
    "prompt": "Dịch vụ phụ xử lý được tối đa 80 request cùng lúc từ toàn hệ thống. Có thể chạy đồng thời tối đa 8 instance API giống nhau. Nếu mỗi instance có cùng một giới hạn cố định, nên đặt tối đa bao nhiêu request cùng lúc cho mỗi instance?",
    "options": [
      "80.",
      "10.",
      "40.",
      "640."
    ],
    "correct": "B",
    "explanation": "Tám instance nhân 10 là 80. Nếu số instance hoặc cách chia thay đổi, phải tính lại hoặc dùng cơ chế điều phối phù hợp."
  },
  {
    "id": 173,
    "group": "Design",
    "title": "Giảm tải khi nhiều bản cache hết hạn cùng lúc",
    "prompt": "Ứng dụng nạp trước hàng nghìn mục vào cache và đặt cùng thời hạn cho chúng. Khi các mục hết hạn cùng lúc, nhiều request phải truy vấn DB để nạp lại các mục khác nhau. Làm sao để chúng hết hạn rải ra theo thời gian mà vẫn có thời hạn lưu tối đa?",
    "options": [
      "Xóa tất cả khóa mỗi phút để dễ theo dõi.",
      "Đặt cùng một TTL lớn hơn cho cả lô.",
      "Thêm độ lệch ngẫu nhiên nhỏ trong khoảng TTL cho phép, giữ giới hạn tuổi cao nhất.",
      "Tăng số lần retry DB để mọi khóa được điền ngay."
    ],
    "correct": "C",
    "explanation": "Phân bố thời điểm hết hạn làm giảm số khóa cần tải lại cùng lúc. Giới hạn trên giữ được cam kết về độ mới."
  },
  {
    "id": 174,
    "group": "Design",
    "title": "Không để báo cáo lấy hết tài nguyên checkout",
    "prompt": "Ứng dụng vừa chạy báo cáo nặng vừa xử lý đặt hàng. Khi nhiều báo cáo chạy cùng lúc, các request đặt hàng không lấy được kết nối DB. Cách nào bảo vệ việc đặt hàng trong tình huống này?",
    "options": [
      "Dùng chung pool mà tăng timeout checkout.",
      "Cho báo cáo ưu tiên vì mỗi lượt chạy lâu hơn.",
      "Cho request checkout retry vô hạn tới khi có kết nối.",
      "Giới hạn riêng việc chạy báo cáo và dành ngân sách kết nối cho checkout, trong giới hạn tổng của DB."
    ],
    "correct": "D",
    "explanation": "Tách ngân sách giúp tải báo cáo không chiếm toàn bộ tài nguyên dùng chung. Vẫn phải giữ tổng kết nối trong khả năng DB."
  },
  {
    "id": 175,
    "group": "Design",
    "title": "Giữ thứ tự theo đơn mà vẫn chạy song song",
    "prompt": "Các sự kiện của mỗi đơn đến hàng đợi theo đúng thứ tự. Sự kiện của cùng một đơn phải được xử lý lần lượt, còn sự kiện của hai đơn khác nhau có thể được xử lý đồng thời. Nên tổ chức hàng đợi thế nào?",
    "options": [
      "Phân vùng theo OrderId, xử lý tuần tự trong phân vùng và cho các phân vùng chạy song song.",
      "Dùng một worker xử lý tuần tự toàn bộ hệ thống.",
      "Dùng chia vòng tròn theo từng event, bỏ qua OrderId.",
      "Cho mỗi event tự chạy Task.Run không giới hạn."
    ],
    "correct": "A",
    "explanation": "Dùng cùng khóa đưa event của một đơn về cùng luồng có thứ tự. Các phân vùng khác nhau vẫn có thể chạy đồng thời."
  },
  {
    "id": 176,
    "group": "Design",
    "title": "Một job lỗi dữ liệu không chặn cả hàng đợi",
    "prompt": "Một job luôn thất bại vì dữ liệu sai. Các job sau độc lập. Cần giữ job lỗi để điều tra nhưng không để nó chiếm worker vô hạn. Nên làm gì?",
    "options": [
      "Luôn đưa job lỗi về đầu hàng đợi để thử lại ngay.",
      "Giới hạn lần thử phù hợp, sau đó đưa job vào nơi lưu lỗi có ngữ cảnh và tiếp tục với job khác.",
      "Bỏ qua lỗi và đánh dấu đã chạy thành công.",
      "Dừng mọi worker khi có lỗi dữ liệu đầu tiên."
    ],
    "correct": "B",
    "explanation": "Lưu riêng job lỗi giữ được thông tin xử lý lại. Giới hạn thử lại giúp job độc hại không giữ worker mãi."
  },
  {
    "id": 177,
    "group": "API",
    "title": "Trả lỗi theo nguyên nhân từ chối request",
    "prompt": "Khách A gửi vượt giới hạn request của tài khoản. Khách B vẫn trong giới hạn của mình, nhưng hệ thống tạm thời không nhận thêm việc vì hàng đợi chung đã đầy. Cặp mã HTTP nào diễn đạt đúng hai trường hợp?",
    "options": [
      "A: 503, B: 429.",
      "A: 500, B: 400.",
      "A: 429, B: 503.",
      "A: 404, B: 409."
    ],
    "correct": "C",
    "explanation": "429 diễn đạt việc người gọi vượt giới hạn. 503 diễn đạt dịch vụ tạm không sẵn sàng vì quá tải chung."
  },
  {
    "id": 178,
    "group": "API",
    "title": "Giảm số lần hỏi trạng thái job",
    "prompt": "Có 100.000 client đang chờ job hoàn tất. Mỗi client gọi API kiểm tra trạng thái mỗi giây, dù hầu hết phản hồi vẫn là Pending. Nên hướng dẫn client kiểm tra lại thế nào để giảm số request mà họ vẫn theo dõi được job?",
    "options": [
      "Mọi client chuyển sang hỏi mỗi 100 ms.",
      "Mọi client cùng hỏi vào đúng đầu mỗi phút.",
      "Gọi luôn API tạo job mỗi khi thấy Pending.",
      "Cho client tăng dần khoảng chờ giữa các lần hỏi và thêm độ lệch để tránh cùng gọi một lúc."
    ],
    "correct": "D",
    "explanation": "Chờ lâu hơn giảm số lượt hỏi. Độ lệch rải request theo thời gian, đặc biệt khi nhiều client bắt đầu chờ cùng lúc."
  },
  {
    "id": 179,
    "group": "API",
    "title": "Trả kết quả khi dữ liệu phụ bị quá thời hạn",
    "prompt": "Trang sản phẩm cần tên và giá. Hợp đồng API quy định suggestions luôn là mảng và có thể để rỗng khi phần gợi ý không khả dụng.\n\nNếu đã có thông tin sản phẩm nhưng phần gợi ý chưa trả kết quả khi hết thời gian chờ, API nên trả gì?",
    "options": [
      "Trả sản phẩm với suggestions là mảng rỗng, đồng thời đo lỗi của phần gợi ý.",
      "Trả 500 và bỏ dữ liệu chính.",
      "Bỏ suggestions khỏi body mặc dù hợp đồng yêu cầu.",
      "Trả suggestions là chuỗi lỗi."
    ],
    "correct": "A",
    "explanation": "Dữ liệu bắt buộc vẫn sẵn có. Mảng rỗng giữ kiểu mà client nhận, còn số liệu riêng giúp quan sát lỗi của phần tùy chọn."
  },
  {
    "id": 180,
    "group": "API",
    "title": "Giữ ổn định mức tải khi cho truy vấn hàng loạt",
    "prompt": "API cho phép đọc tối đa 100 ID khác nhau trong mỗi request để giới hạn khối lượng xử lý. Client gửi 130 ID khác nhau. Phản hồi nào giúp client biết cách gửi lại mà vẫn giữ được giới hạn này?",
    "options": [
      "Âm thầm trả 100 kết quả rồi báo đã xử lý cả 130.",
      "Báo lỗi đầu vào và giới hạn 100 rõ ràng để client chia lô.",
      "Nạp tất cả 130 rồi cắt kết quả sau bước đọc DB.",
      "Chạy cùng yêu cầu 130 ID ba lần để tăng độ tin cậy."
    ],
    "correct": "B",
    "explanation": "Xác thực giới hạn trước khi truy vấn giúp kiểm soát chi phí. Phản hồi rõ ràng cho phép client quyết định cách chia lô."
  },
  {
    "id": 181,
    "group": "API",
    "title": "Truyền thời hạn còn lại từ gateway tới dịch vụ sau",
    "prompt": "Gateway sẽ ngừng chờ sau 800 ms kể từ khi nhận request. API đã dùng 600 ms trước khi gọi dịch vụ phụ. Nếu kết quả về sau thời hạn của gateway thì không còn hữu ích. API nên đặt thời gian chờ dịch vụ phụ thế nào?",
    "options": [
      "Cho dịch vụ phụ thêm 800 ms vì đó là một lời gọi mới.",
      "Chờ dịch vụ phụ vô hạn và để gateway tự ngắt kết nối.",
      "Truyền thời hạn chung và chỉ cho dịch vụ phụ dùng tối đa phần thời gian còn lại, có chừa thời gian để trả phản hồi.",
      "Chuyển sang gọi hai dịch vụ phụ cùng lúc và đợi cả hai quá 800 ms."
    ],
    "correct": "C",
    "explanation": "Mỗi tầng dùng phần ngân sách còn lại của request. Cấp lại toàn bộ thời hạn ở từng tầng làm việc tiếp tục sau khi kết quả không còn được dùng."
  },
  {
    "id": 182,
    "group": "API",
    "title": "Ngăn phản hồi cũ ghi đè tìm kiếm mới",
    "prompt": "Người dùng gõ ab rồi gõ thêm c để thành abc. Kết quả của abc về trước và đã hiển thị, nhưng kết quả của ab về muộn và ghi đè lên màn hình. Khi không kịp hủy request cũ, làm sao để giao diện chỉ hiển thị kết quả mới nhất?",
    "options": [
      "Hiển thị kết quả theo thứ tự server trả về.",
      "Chỉ đổi thứ tự sắp xếp kết quả.",
      "Thêm thời gian chờ cố định cho request mới.",
      "Gắn số thứ tự ở client và chỉ áp kết quả nếu số đó vẫn là lượt tìm hiện tại."
    ],
    "correct": "D",
    "explanation": "So theo thứ tự yêu cầu thay vì thứ tự hoàn tất giúp bỏ qua kết quả đã lỗi thời."
  },
  {
    "id": 183,
    "group": "API",
    "title": "Trả một tệp lớn mà không gom toàn bộ RAM",
    "prompt": "API tạo một tệp CSV khoảng 500 MB. Client có thể tải theo luồng và không cần biết Content-Length trước. Nên tạo và gửi tệp thế nào để lượng bộ nhớ sử dụng chỉ phụ thuộc vào kích thước bộ đệm?",
    "options": [
      "Ghi từng lô dữ liệu vào response stream và tôn trọng nhịp ghi khi client đọc chậm.",
      "Dựng một string chứa đủ 500 MB rồi gửi.",
      "Chuyển cả tệp sang Base64 trong RAM trước khi trả.",
      "Đọc toàn bộ và chia thành mảng lớn ở bước cuối."
    ],
    "correct": "A",
    "explanation": "Truyền theo luồng không cần giữ toàn bộ tệp. Chờ ghi giúp tránh tạo thêm dữ liệu nhanh hơn tốc độ client nhận."
  },
  {
    "id": 184,
    "group": "API",
    "title": "Cô lập client gửi quá nhiều request song song",
    "prompt": "Hai khách hàng dùng chung API. Khách A có nhiều request chạy lâu cùng lúc, khiến request của khách B phải chờ. Cần giới hạn số request đang chạy của từng khách, kể cả khi số request gửi mỗi giây thấp. Cách nào trực tiếp nhất?",
    "options": [
      "Chỉ giới hạn kích thước HTTP body.",
      "Dùng giới hạn đồng thời theo khách hàng, bên cạnh giới hạn tổng của hệ thống.",
      "Chỉ đặt số request tối đa theo ngày.",
      "Chỉ hạ thời gian cache của khách B."
    ],
    "correct": "B",
    "explanation": "Số request đang chạy phản ánh công việc đang chiếm tài nguyên. Hạn mức theo khách ngăn một bên chiếm hết suất. Nếu giới hạn áp dụng trên toàn cụm, các instance cần thực thi chung giới hạn đó."
  },
  {
    "id": 185,
    "group": "SQL/EF Core",
    "title": "Tính số truy vấn khi một endpoint gọi nhiều lần",
    "prompt": "Vào giờ cao điểm, API nhận 1.500 request mỗi giây. Mỗi request cần chạy 6 câu SQL. Khi thử với các câu lệnh tương đương, DB duy trì được khoảng 5.000 câu mỗi giây trong ngưỡng độ trễ mục tiêu.\n\nNếu mỗi request vẫn chạy 6 câu SQL, lượng truy vấn cần xử lý có nằm trong mức DB đã đạt được khi kiểm thử không?",
    "options": [
      "Cần khoảng 250 câu mỗi giây, thấp hơn mốc đã đo.",
      "Cần khoảng 1.500 câu mỗi giây, thấp hơn mốc đã đo.",
      "Cần khoảng 9.000 câu mỗi giây, cao hơn mốc đã đo.",
      "Cần khoảng 5.000 câu mỗi giây vì DB tự đặt trần cho nhu cầu của API."
    ],
    "correct": "C",
    "explanation": "API cần 1.500 × 6 = 9.000 câu SQL mỗi giây. Đây là tải yêu cầu, không phải số câu DB chắc chắn xử lý xong. Cần giảm truy vấn trên mỗi lượt hoặc hạn chế tải rồi đo lại."
  },
  {
    "id": 186,
    "group": "SQL/EF Core",
    "title": "Chọn số kết nối tối đa theo giới hạn DB",
    "prompt": "DB dành tối đa 120 kết nối cho API. Có thể chạy cùng lúc 6 instance, mỗi instance dùng đúng một pool và đặt cùng giới hạn.\n\nMỗi pool được phép mở tối đa bao nhiêu kết nối để tổng không vượt 120?",
    "options": [
      "120 trên mỗi instance.",
      "60 trên mỗi instance.",
      "30 trên mỗi instance.",
      "20 trên mỗi instance."
    ],
    "correct": "D",
    "explanation": "6 × 20 = 120. Nếu mỗi instance có nhiều pool, phải cộng giới hạn các pool trước khi tính tổng."
  },
  {
    "id": 187,
    "group": "SQL/EF Core",
    "title": "Giảm thời gian giữ kết nối DB",
    "prompt": "API đọc một dòng từ DB rồi chờ dịch vụ vận chuyển 800 ms. Request HTTP đến dịch vụ đó không cần DB, và không có transaction nào bao trùm cả hai bước. Cách nào giúp API giữ kết nối DB trong thời gian ngắn hơn?",
    "options": [
      "Đọc xong dữ liệu cần thiết, giải phóng reader và kết nối trước khi gọi HTTP.",
      "Giữ reader mở để tiện dùng lại sau HTTP.",
      "Tăng thời hạn chờ lấy kết nối để giữ flow hiện tại.",
      "Mở thêm một kết nối trong lúc chờ HTTP."
    ],
    "correct": "A",
    "explanation": "Trả kết nối sau bước SQL cho phép request khác dùng nó trong lúc request hiện tại chờ mạng."
  },
  {
    "id": 188,
    "group": "SQL/EF Core",
    "title": "Giảm chi phí đọc sâu ở các trang lớn",
    "prompt": "Trang đơn hàng sắp theo ID tăng dần. Người dùng chỉ cần xem trang tiếp theo sau đơn cuối đã hiển thị. Ở các trang sâu, OFFSET buộc DB bỏ qua hàng triệu dòng. Nên truy vấn trang tiếp theo thế nào?",
    "options": [
      "Tải toàn bộ vào RAM rồi lấy trang.",
      "Dùng điều kiện Id > ID cuối, ORDER BY Id và giới hạn số dòng, với index hỗ trợ.",
      "Dùng OFFSET lớn hơn và bỏ ORDER BY.",
      "Dùng điều kiện Id >= ID cuối nhưng bỏ giới hạn số dòng."
    ],
    "correct": "B",
    "explanation": "Định vị theo khóa cuối có thể tận dụng index và tránh lướt qua toàn bộ các hàng trước. Dấu > tránh trả lại hàng cuối."
  },
  {
    "id": 189,
    "group": "SQL/EF Core",
    "title": "Báo cáo đọc bản sao trong khi xác nhận đơn cần số mới",
    "prompt": "Sau khi đặt hàng, khách cần thấy ngay đơn vừa tạo, còn báo cáo tổng hợp có thể chậm vài giây. Hệ thống có DB chính và bản sao đọc cập nhật bất đồng bộ. Mỗi loại truy vấn nên đọc từ đâu?",
    "options": [
      "Mọi truy vấn đi vào bản sao ngay khi ghi thành công.",
      "Dùng bản sao cho xác nhận đơn và DB chính cho báo cáo.",
      "Đọc xác nhận đơn từ DB chính, cho báo cáo đọc bản sao nếu độ trễ đồng bộ trong mức cho phép.",
      "Chọn nguồn ngẫu nhiên cho tất cả truy vấn đọc."
    ],
    "correct": "C",
    "explanation": "Đọc DB chính hỗ trợ yêu cầu thấy ngay dữ liệu vừa ghi. Bản sao có lợi cho luồng chấp nhận độ trễ."
  },
  {
    "id": 190,
    "group": "SQL/EF Core",
    "title": "Tìm từ khóa ở giữa tên sản phẩm",
    "prompt": "Ô tìm kiếm cần khớp từ khóa ở bất kỳ vị trí nào trong tên. Truy vấn hiện dùng LIKE với dấu phần trăm ở cả hai đầu. Với kiểu tìm này, index B-tree thông thường trên Title không giúp SQL tìm theo tiền tố. Nên thử hướng nào nếu vẫn phải hỗ trợ tìm từ khóa nằm ở giữa tên?",
    "options": [
      "Đổi thành khớp tiền tố nhưng giữ nguyên mô tả tính năng.",
      "Thêm một index B-tree giống hệt rồi kỳ vọng seek được mọi chuỗi con.",
      "Bỏ giới hạn số kết quả để DB trả nhanh hơn.",
      "Đánh giá cơ chế lập chỉ mục hỗ trợ chuỗi con, như n-gram, rồi đo trên dữ liệu thật."
    ],
    "correct": "D",
    "explanation": "B-tree sắp theo đầu chuỗi nên không có mốc seek rõ cho tìm giữa chuỗi. Cần cơ chế phù hợp ngữ nghĩa tìm kiếm."
  },
  {
    "id": 191,
    "group": "SQL/EF Core",
    "title": "Tránh giữ transaction mở trong lúc chờ HTTP",
    "prompt": "Trong lúc transaction SQL đang mở, quy trình đặt hàng vừa đọc và ghi dữ liệu, vừa gọi một dịch vụ HTTP để lấy thông tin tham khảo. Bước gọi HTTP không cần giữ khóa DB. Nên tổ chức các bước thế nào để giữ khóa trong thời gian ngắn hơn mà vẫn bảo vệ dữ liệu ghi?",
    "options": [
      "Nếu dữ liệu tham khảo cho phép, gọi HTTP trước rồi mở transaction ngắn và kiểm lại điều kiện ghi cần thiết.",
      "Mở transaction sớm hơn để có sẵn kết nối lúc gọi HTTP.",
      "Giữ transaction mở và tăng timeout cho mọi truy vấn.",
      "Đưa HTTP sang Task.Run nhưng chờ hoàn tất bên trong transaction."
    ],
    "correct": "A",
    "explanation": "Transaction mở lâu có thể kéo dài thời gian giữ khóa. Kiểm lại điều kiện ngay tại bước ghi giúp giữ tính đúng khi dùng dữ liệu chuẩn bị trước."
  },
  {
    "id": 192,
    "group": "SQL/EF Core",
    "title": "Giảm truy vấn tổng đếm ở màn hình cuộn vô hạn",
    "prompt": "Giao diện chỉ cần biết sau trang hiện tại còn mục nào để tải không. Đếm tất cả các mục khớp bộ lọc tốn nhiều công hơn lấy 20 dòng. Làm sao trả được hasMore mà không cần chạy COUNT?",
    "options": [
      "Lấy đúng 20 dòng rồi luôn trả hasMore nếu có đủ 20, kể cả khi hết dữ liệu.",
      "Lấy tối đa 21 dòng theo điều kiện và thứ tự hiện tại, trả 20 dòng đầu và đặt hasMore dựa vào dòng thứ 21.",
      "Trả hasMore luôn true để client tự thử đến hết.",
      "Đếm toàn bộ dữ liệu rồi mới áp bộ lọc."
    ],
    "correct": "B",
    "explanation": "Dòng thừa chứng minh có dữ liệu ở lượt tiếp theo của truy vấn hiện tại. Client chỉ nhận tối đa 20 dòng."
  },
  {
    "id": 193,
    "group": "Testing",
    "title": "Tái hiện lỗi hai lần tăng nhưng chỉ ghi nhận một lần",
    "prompt": "Bộ đếm bắt đầu bằng 40. Mỗi luồng đọc biến, cộng 1 rồi ghi lại. Bài test cần tái hiện một cách chủ động tình huống chạy hai lần tăng nhưng giá trị cuối vẫn là 41.\n\nNên điều phối việc đọc và ghi của hai luồng thế nào?",
    "options": [
      "Chạy lặp nhiều lần rồi hy vọng sẽ gặp lỗi.",
      "Chỉ tăng số thread và dựa vào Sleep.",
      "Dùng rào đồng bộ để cả hai đọc xong rồi mới cho cả hai ghi, sau đó kiểm giá trị cuối.",
      "Cho hai thread chạy tuần tự rồi kiểm kết quả."
    ],
    "correct": "C",
    "explanation": "Rào đồng bộ ép đúng thứ tự gây lỗi. Test không phải phụ thuộc may rủi theo tốc độ máy."
  },
  {
    "id": 194,
    "group": "Testing",
    "title": "Kiểm tra job tiếp theo vẫn chạy sau khi job đầu lỗi",
    "prompt": "Bộ giới hạn chỉ cho một job chạy tại một thời điểm. Job đầu được phép chạy nhưng sau đó ném lỗi. Bài test nào phát hiện được việc job đầu không giải phóng chỗ cho job tiếp theo?",
    "options": [
      "Chỉ kiểm job đầu ném đúng loại lỗi.",
      "Tăng số suất lên hai trước khi chạy test.",
      "Kiểm số log in ra mà không gửi thêm job.",
      "Sau lỗi của job đầu, gửi job thứ hai và xác nhận nó lấy được suất trong thời hạn kiểm thử."
    ],
    "correct": "D",
    "explanation": "Job sau không thể chạy nếu suất duy nhất bị giữ lại. Ca này kiểm hành vi thực của người dùng bộ hạn chế."
  },
  {
    "id": 195,
    "group": "Testing",
    "title": "Kiểm tra API chỉ cấp mã cho job đã vào hàng đợi",
    "prompt": "Hàng đợi chứa tối đa hai job. API chỉ được trả mã theo dõi cho job đã vào hàng đợi. Cần chuẩn bị bài test nào để kiểm tra quy tắc này?",
    "options": [
      "Chặn consumer, nạp đủ hai job, gửi job thứ ba và kiểm bị từ chối, đồng thời hai job đầu vẫn còn.",
      "Chạy consumer tối đa tốc độ rồi gửi một job.",
      "Gửi ba job tuần tự và đợi từng job hoàn thành trước khi gửi tiếp.",
      "Chỉ kiểm cấu hình capacity trong mã nguồn."
    ],
    "correct": "A",
    "explanation": "Giữ consumer ở trạng thái chờ tạo tình huống đầy xác định. Kiểm phản hồi và hàng đợi cho biết job nào thực sự được nhận."
  },
  {
    "id": 196,
    "group": "Testing",
    "title": "Mô phỏng một triệu request trong cửa sổ cao điểm",
    "prompt": "Bài kiểm thử cần gửi một triệu request trong 10 phút. Kịch bản có 30 giây mà tốc độ gửi tăng gấp đôi so với mức thông thường của bài kiểm thử.\n\nNgoài tốc độ gửi thực tế, cần đo gì ở API và DB trong đợt tăng tải và sau khi đợt đó kết thúc?",
    "options": [
      "Chỉ số request thực hiện được ở một thời điểm cuối.",
      "Độ trễ p95 hoặc p99, lỗi và từ chối, số đang xử lý hoặc backlog, cùng chỉ số bão hòa DB.",
      "Chỉ CPU máy phát tải và kích thước bản build.",
      "Chỉ trung bình latency của request thành công."
    ],
    "correct": "B",
    "explanation": "Độ trễ và tỷ lệ lỗi phản ánh trải nghiệm người dùng. Số việc đang chờ và mức bão hòa DB giúp tìm điểm nghẽn và đo thời gian trở lại bình thường."
  },
  {
    "id": 197,
    "group": "Testing",
    "title": "Một request ngừng chờ, request còn lại vẫn nhận kết quả",
    "prompt": "Hai request A và B đang chờ chung một lần tải danh mục. Bài test nào chứng minh rằng khi hủy A, B vẫn nhận được kết quả và ứng dụng vẫn chỉ tải danh mục một lần?",
    "options": [
      "Hủy A trước khi B bắt đầu rồi kiểm A báo hủy.",
      "Cho hai lượt tải riêng rồi hủy một.",
      "Chờ cả A và B đã gắn vào cùng lượt tải, hủy A, sau đó hoàn tất lượt tải và kiểm B nhận dữ liệu với một lần gọi.",
      "Cho lượt tải xong rồi mới hủy A."
    ],
    "correct": "C",
    "explanation": "Hủy trong lúc hai bên cùng chờ kiểm đúng phạm vi token. Đếm lần gọi phát hiện việc B phải tải lại."
  },
  {
    "id": 198,
    "group": "Testing",
    "title": "Kiểm worker phục hồi sau lỗi một job",
    "prompt": "Một worker xử lý tuần tự. Job đầu ném lỗi, job thứ hai hợp lệ. Cần biết worker tiếp tục và lỗi được ghi nhận. Ca nào kiểm cả hai?",
    "options": [
      "Chỉ gọi riêng hàm của job lỗi và kiểm exception.",
      "Gửi hai job hợp lệ rồi đếm kết quả.",
      "Chỉ nhìn trạng thái tiến trình chạy.",
      "Đưa job lỗi rồi job hợp lệ vào cùng hàng đợi, đợi tín hiệu job sau hoàn tất và kiểm có bản ghi lỗi của job đầu."
    ],
    "correct": "D",
    "explanation": "Ca kiểm chạy qua vòng lặp worker thật. Kết quả job sau và log của job trước xác nhận hai hành vi độc lập."
  },
  {
    "id": 199,
    "group": "Testing",
    "title": "Kiểm tra hệ thống sau một đợt quá tải",
    "prompt": "Trong đợt tăng tải, hàng đợi đầy và API từ chối một số request. Sau khi số request đến mỗi giây giảm xuống dưới mức hệ thống xử lý được, cần theo dõi gì để biết hệ thống đã phục hồi?",
    "options": [
      "Đo thời gian để backlog về mức ổn định và độ trễ, tỷ lệ lỗi trở lại ngưỡng trong khi vẫn có lưu lượng bình thường.",
      "Dừng mọi request rồi chỉ kiểm tiến trình chưa tắt.",
      "Đợi đến khi dashboard CPU giảm một lần.",
      "Chỉ kiểm số request từ chối trong lúc burst."
    ],
    "correct": "A",
    "explanation": "Đo sau burst dưới tải bình thường cho thấy hệ thống đã tiêu hóa backlog và phục vụ trở lại, thay vì chỉ nhàn vì không còn request."
  },
  {
    "id": 200,
    "group": "Testing",
    "title": "Kiểm giới hạn đồng thời ở dịch vụ đích",
    "prompt": "Có 12 công việc sẵn sàng gửi request HTTP. Bộ giới hạn phải cho tối đa 3 request chạy cùng lúc và vẫn để cả 12 công việc hoàn tất.\n\nBài test nào đo trực tiếp được số request HTTP chạy cùng lúc khi vẫn còn việc đang chờ?",
    "options": [
      "Chỉ kiểm tổng cộng có 12 lời gọi.",
      "Dùng fake HTTP giữ các lời gọi bằng tín hiệu, ghi đỉnh số lời gọi đang chạy, rồi xác nhận đỉnh không quá 3 và cả 12 hoàn tất.",
      "Kiểm thời gian tổng đúng bằng bốn lần timeout.",
      "Chạy từng công việc tuần tự rồi kiểm bộ giới hạn."
    ],
    "correct": "B",
    "explanation": "Đo số lời gọi đang chạy khi các lời gọi đầu còn bị giữ và các việc còn lại đã được đưa vào xử lý. Sau khi nhả tín hiệu, kiểm cả 12 hoàn tất để phát hiện mất việc."
  }
]);
const GROUPS = ["Debug", "Investigate", "Design", "API", "SQL/EF Core", "Testing"];
const SIZE = GROUPS.length * 2;
const letters = "ABCD";
const KEY = "warehouse-dotnet-quiz-v2";
const BANK_REVISION = 1;
const REVISED_QUESTION_IDS = new Set([12, 26, 29, 35, 39, 43, 48, 49, 51, 52, 55, 58, 63, 64, 66, 67, 68, 70]);
const COMMENT_LIMIT = 1000;
const CONFIDENCE = { unknown: "Chưa biết đáp án", unsure: "Chưa chắc về cách giải" };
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
function newAttempt(recentIds = []) {
  const recency = new Map(recentIds.map((id, index) => [id, index]));
  const next = GROUPS.flatMap(group => {
    return shuffle(bank.filter(q => q.group === group))
      .sort((a, b) => (recency.get(a.id) ?? -1) - (recency.get(b.id) ?? -1))
      .slice(0, 2);
  }).map(q => ({id:q.id, order:shuffle([...letters]).join("")}));
  const rows = shuffle(next);
  const selected = new Set(rows.map(row => row.id));
  const recent = [...recentIds.filter(id => !selected.has(id)), ...selected];
  return { rows, recent, bankRevision: BANK_REVISION, answers: {}, confidence: {}, reviews: {}, graded: false };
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
      if (saved.bankRevision !== BANK_REVISION && REVISED_QUESTION_IDS.has(id)) continue;
      const flag = saved.confidence?.[id];
      if (Object.hasOwn(CONFIDENCE, flag)) confidence[id] = flag;
      const review = saved.reviews?.[id];
      const comment = typeof review?.comment === "string" ? review.comment.slice(0, COMMENT_LIMIT) : "";
      if (review?.unclear === true || comment.trim()) reviews[id] = { unclear: review?.unclear === true, comment };
      const choice = saved.answers?.[id];
      if (typeof choice === "string" && /^[A-D]{1,4}$/.test(choice) && new Set(choice).size === choice.length &&
          (byId.get(id).correct.length > 1 || choice.length === 1)) answers[id] = [...choice].sort().join("");
    }
    const currentIds = new Set(saved.rows.map(row => row.id));
    const recent = Array.isArray(saved.recent)
      ? [...new Set(saved.recent.filter(id => byId.has(id) && !currentIds.has(id))), ...currentIds]
      : [...currentIds];
    const restored = { rows:saved.rows, recent, bankRevision: BANK_REVISION, answers, confidence, reviews, graded:false };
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
  $("#progress-label").textContent = count + "/" + SIZE + " câu đã trả lời hoặc đánh dấu chưa biết";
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
    const prompt = make("div");
    prompt.className = "question-prompt";
    for (const paragraph of q.prompt.split("\n\n")) prompt.append(make("p", paragraph));
    card.append(prompt);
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
    if (q.code) addCode(q.code, q.codeLabel);
    if (q.codeAfter) addCode(q.codeAfter, q.codeAfterLabel);
    const type = make("p", multi ? "Chọn tất cả đáp án đúng" : "Chọn một đáp án");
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
    comment.placeholder = "Chi tiết nào chưa rõ? Bạn dựa vào đâu để chọn đáp án?";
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
      (chosen ? "Bạn chọn " + display(row, chosen) + " · " : "") + "Đáp án " + display(row, answer) + ". " + q.explanation));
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
    notice.textContent = "Còn " + missing.length + " câu cần trả lời hoặc đánh dấu chưa biết.";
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
  attempt = newAttempt(attempt.recent);
  notice.textContent = "";
  copyState.textContent = "";
  render();
  cards.get(attempt.rows[0].id).inputs[0].focus();
});
render();

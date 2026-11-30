# .NET Backend Exam: Inventory Reservations

**Mức:** Junior → Middle · **Thời gian:** 75 phút, bắt đầu sau khi chạy được smoke checks.

Đây là API nội bộ của một kho giả lập. Khi giữ hàng, số lượng khả dụng giảm ngay. Nhân viên kho vừa báo sai tồn sau khi hủy, đồng thời cần lọc danh sách để xử lý các phiếu còn hiệu lực.

## Chạy local

Cần **.NET 8 SDK**; không cần DB, Docker, API key hay gói NuGet bên ngoài. Chạy ở thư mục gốc:

```sh
dotnet run --project src/Warehouse.Api --no-launch-profile -- --urls http://127.0.0.1:5080
```

Mở terminal thứ hai, cũng ở thư mục gốc:

```sh
dotnet run --project checks/Warehouse.Checks
```

Smoke checks chỉ kiểm tra API khởi động, tồn kho ban đầu, tạo phiếu và từ chối khi vượt tồn; **không** kiểm tra yêu cầu mới. Chạy trên API vừa khởi động. Dữ liệu ở RAM: restart API để reset. Mỗi lần reset có `SKU-101: 10`, `SKU-202: 4` và chưa có phiếu.

Ví dụ chạy thủ công trong PowerShell:

```powershell
$base = "http://127.0.0.1:5080"
Invoke-RestMethod "$base/api/stock/SKU-101"
Invoke-RestMethod "$base/api/reservations" -Method Post -ContentType "application/json" -Body '{"sku":"SKU-101","quantity":3}'
Invoke-RestMethod "$base/api/reservations?page=1&pageSize=10"
```

## Đề bài

### 1. Đọc code và tái hiện (15 phút)

Bắt đầu từ `Program.cs`. Trong `SUBMISSION.md`, mô tả luồng tạo và hủy phiếu từ HTTP đến nơi ghi dữ liệu. Tái hiện lỗi này trên bản gốc và ghi **request, kết quả thực tế, kết quả mong đợi và nguyên nhân**: kho có 10, giữ 3 thì còn 7, nhưng sau khi hủy thành công vẫn còn 7 thay vì về 10.

### 2. Sửa lỗi hủy phiếu (25 phút)

- Hủy phiếu đang `active`: trả **200** với trạng thái `cancelled`, hoàn đúng số lượng về đúng SKU.
- Gọi hủy lại cùng ID: giữ **200**, không hoàn thêm. Hai request hủy đồng thời cũng không được hoàn hai lần.
- ID không tồn tại: **404**, không ảnh hưởng tồn kho. Giữ nguyên hợp đồng tạo phiếu và shape phản hồi hiện có.

### 3. Thêm bộ lọc cho danh sách (25 phút)

`GET /api/reservations?page=1&pageSize=10&status=active`

- `status` là tùy chọn. Bỏ tham số thì giữ behavior cũ. Chỉ chấp nhận `active` hoặc `cancelled`, không phân biệt hoa thường. Giá trị rỗng hoặc không hợp lệ trả **400**.
- Lọc trước khi phân trang. `total` là số phiếu sau khi lọc, không phải số phiếu của trang hiện tại. Giữ thứ tự ID mới nhất trước; trang ngoài phạm vi trả danh sách rỗng và vẫn giữ `total`.
- Giữ shape `{ items, total, page, pageSize }` và validation cũ: `page ≥ 1`, `1 ≤ pageSize ≤ 50`.

### 4. Kiểm thử và bàn giao (10 phút)

Nộp các check tự động có thể chạy lại: hủy thường, hủy lặp, lọc với dữ liệu nhiều trạng thái và có phân trang, status không hợp lệ. Có thể mở rộng console checks có sẵn hoặc dùng framework khác nếu kèm lệnh chạy. Điểm cộng trong mục kiểm thử nếu có kiểm tra đồng thời đáng tin cậy.

Tạo nhánh làm bài (ví dụ `submission/nhut`), commit rồi gửi link nhánh hoặc commit trong chat, **không cần mở PR**. Trong `SUBMISSION.md`, ghi lệnh chạy test, điều chưa kiểm tra, và 2–4 câu về cách giữ tính nhất quán nếu sau này chạy nhiều instance với SQL Server. Không cần triển khai DB.

**Cách làm mình đề xuất:** dùng IDE, debugger và tài liệu; không nhờ AI giải nếu muốn đo năng lực tự làm. Nếu dùng AI, ghi rõ phần được hỗ trợ và phần anh đã tự kiểm chứng.

| Tiêu chí | Điểm |
| --- | ---: |
| Đọc luồng và chứng minh nguyên nhân lỗi | 20 |
| Hủy đúng, không hoàn trùng, giữ hợp đồng API | 30 |
| Lọc, phân trang, validation và tương thích ngược | 25 |
| Kiểm thử có giá trị và chạy lại được | 20 |
| Bàn giao và lý giải khi mở rộng | 5 |

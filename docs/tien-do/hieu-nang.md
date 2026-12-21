# Tiến độ luồng Hiệu năng

Chỉ luồng `hieu-nang` sửa tệp này. Trạng thái dùng đúng các từ trong `docs/QUY_TRINH.md`.

## Số đo cơ sở (bản khung 0.1, ngày 21/12/2026)

| Chỉ số | Kết quả | Cách đo |
| --- | --- | --- |
| JavaScript sau gzip | 142 KB (575,8 KB chưa nén) | `npm run build && npm run budget` |
| CSS sau gzip | 1,6 KB | như trên |
| Toàn bộ `dist` | 567 KB | như trên |
| Số tệp JavaScript | 1 (Three.js nằm chung với mã game) | xem `dist/assets` |
| Tốc độ mô phỏng | 535 ván mỗi giây, máy 2 nhân | `npm run sim -- 2000` |
| Khung hình mỗi giây | Chưa đo trên thiết bị thật | `?fps=1&tudong=30` |
| Thời gian tới lúc chơi được | Chưa đo | |

## Bảng nhiệm vụ

| Mã | Nhiệm vụ | Trạng thái | Phụ thuộc | PR | Tiêu chí xong |
| --- | --- | --- | --- | --- | --- |
| HN-001 | Kịch bản đo tự động và bảng số đo cơ sở | Sẵn sàng | | | `npm run do` (tên lệnh do bạn đặt) chạy trình duyệt không giao diện với `?seed=11&tudong=30` (có hoạt cảnh), ghi khung hình trung bình, khung chậm nhất, số lệnh vẽ, số tam giác; kết quả điền vào bảng trên |
| HN-002 | Tách Three.js và sân khấu thành phần nạp sau | Sẵn sàng | | | Giao diện 2D hiện trước khi Three.js tải xong; JavaScript ban đầu dưới 40 KB sau gzip; thêm giới hạn này vào `budget.json`; cần sửa `src/main.ts` nên nêu rõ trong PR |
| HN-003 | Kiểm thử khói trên trình duyệt trong CI | Sẵn sàng | | | CI mở bản build, chạy `?nhanh=1&tudong=40` ở ba cỡ khung, trượt nếu có lỗi trong bảng điều khiển |
| HN-004 | Kiểm tra mô hình và ảnh trong CI | Sẵn sàng | | | Đọc mọi `.glb` đếm tam giác, đo dung lượng ảnh; trượt khi vượt `budget.json`; trượt khi tài nguyên thiếu dòng trong `NGUON_TAI_NGUYEN.md` |
| HN-005 | Tự hạ chất lượng khi máy yếu | Sẵn sàng | HN-001 | | Dưới 30 khung hình trong 2 giây thì giảm tỷ lệ điểm ảnh; có nút "Giảm hiệu ứng"; phần trong `src/stage` gửi yêu cầu cho do-hoa |
| HN-006 | Chơi được khi mất mạng | Sẵn sàng | HN-002 | | Sau lần tải đầu, tắt mạng vẫn mở và chơi được; bản mới thay bản cũ ở lần mở kế tiếp |
| HN-007 | Kiểm tra rò bộ nhớ qua 20 ván | Sẵn sàng | HN-001 | | Bộ nhớ sau ván 20 không cao hơn ván 2 quá 10%; nếu rò ở `src/stage` thì gửi yêu cầu kèm số đo |
| HN-008 | Tăng tốc mô phỏng | Sẵn sàng | | | Đo phần tốn thời gian của `applyAction`; gửi yêu cầu cho gameplay kèm đề xuất; mục tiêu 2.000 ván mỗi giây |
| HN-009 | Kiểm tra phạm vi sửa của PR | Sẵn sàng | | | CI đọc tiêu đề PR lấy tên luồng, báo các tệp bị sửa ngoài bản đồ sở hữu trong `AGENTS.md` |

## Nhật ký

- 21/12/2026 — Khởi tạo. CI chạy `npm run check`; triển khai GitHub Pages khi gộp vào `main`.

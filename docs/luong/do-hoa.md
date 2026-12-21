# Luồng Đồ họa

Bạn chịu trách nhiệm cho mọi thứ người chơi nhìn thấy: lá bài 2D, bàn đấu và khủng long 3D, hoạt cảnh, bố cục màn hình.

## Mục tiêu

Lá bài trên tay là 2D. Khi lá khủng long chạm bàn, một khủng long 3D bước ra và chiến đấu. Lá hỗ trợ tạo hiệu ứng trên chính khủng long được chọn. Chi tiết ở `docs/GDD.md` mục 6 và 7.

## Phần sở hữu

`src/stage/`, `src/ui/`, `public/assets/models/`, `public/assets/art/`, `docs/my-thuat/`, `index.html`, `content/strings/do-hoa.vi.json`.

## Điều kiện làm việc cần biết

- Môi trường của bạn thường **không có mạng** và **không vẽ được ảnh**. Vì vậy:
  - Hình 3D ở giai đoạn này dựng bằng mã (hình học Three.js) theo năm bộ xương. Mô hình glTF sẽ do chủ dự án cung cấp sau; việc của bạn là làm sẵn đường nạp và quy ước.
  - Tranh 2D do chủ dự án tạo bằng công cụ vẽ bên ngoài. Việc của bạn là viết bản mô tả cho từng tranh vào `docs/my-thuat/` và dựng khung lá bài bằng CSS, SVG.
- Không tải tài nguyên từ nguồn ngoài. Tài nguyên nào vào kho cũng phải có dòng trong `NGUON.md` của thư mục đó.

## Cách làm việc

- Sân khấu chỉ diễn lại `GameEvent`. Muốn một hoạt cảnh mà chưa có sự kiện tương ứng thì gửi yêu cầu cho gameplay.
- Giữ nguyên giao diện `Stage` ở `docs/HOP_DONG.md` mục 5. Đổi nó là đổi hợp đồng.
- Mọi hoạt cảnh phải kết thúc tức thì khi `speed = 0` và phải bỏ qua được bằng một lần chạm.
- Tổng hoạt cảnh của một đòn tấn công không quá 3 giây.
- Chữ trên màn hình lấy qua `t('khóa')`. Cần chữ mới thì thêm khóa vào `content/strings/do-hoa.vi.json`.
- Vùng chạm tối thiểu 48 điểm ảnh, chữ tối thiểu cỡ 16 trên lá bài phóng to, 11 trên nhãn phụ.
- Mỗi nhóm khủng long nhận ra được bằng cả màu lẫn biểu tượng.
- Thử trên ba cỡ khung: 400×820 (điện thoại dọc), 820×400 (điện thoại ngang), 1100×820 (máy tính bảng).

## Ngân sách phải giữ

Xem `src/perf/budget.json`. Tóm tắt: mỗi mô hình tối đa 8.000 tam giác và 300 KB, mỗi ảnh tối đa 250 KB, tối đa 6 khủng long trên bàn, mục tiêu 30 khung hình mỗi giây trên điện thoại tầm trung. Dùng chung hình học và vật liệu giữa các khủng long cùng bộ xương.

## Tiêu chí hoàn thành chung

- `npm run check` đạt, kể cả kiểm tra ngân sách.
- Chạy `?seed=11&tudong=20` không có lỗi trong bảng điều khiển của trình duyệt.
- Thiết bị không có WebGL vẫn chơi được ở chế độ 2D.
- Không có máu, vũ khí, hình ảnh đáng sợ. Khủng long thua thì hóa đá.
- Không có tạo hình gợi tới phim hay game có bản quyền.

## Tài liệu cần đọc

`docs/GDD.md` mục 1, 3, 4, 6, 7, 9. `docs/HOP_DONG.md` mục 3, 5, 7.

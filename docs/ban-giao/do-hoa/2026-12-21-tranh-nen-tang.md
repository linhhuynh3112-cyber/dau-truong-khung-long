# Bàn giao: tranh nền tảng và bộ nhận diện cam–đen

- **Luồng:** do-hoa (việc do chủ dự án giao trực tiếp, đã vào `main`)
- **Ngày:** 2026-12-21
- **Nhánh / PR:** `main`
- **Trạng thái nhiệm vụ:** Xong

## Đã làm

- Chốt bộ nhận diện ở `docs/my-thuat/NHAN_DIEN.md`: phong cách hồ sơ loài, tông cam–đen.
- Thêm tranh cho 7 lá (`public/assets/art/`) và mặt sau lá bài `mat-sau.webp`.
- `src/ui/style.css` đổi sang tông cam–đen. Lá bài trên tay có ô tranh ở nửa trên; giá ở góc trái, Sức mạnh ở góc phải.
- Tay bài đối thủ hiện bằng các mặt sau lá bài thu nhỏ.
- Ô trên sân khấu 3D đổi sang màu đá tối.

## Cách kiểm tra

`npm run dev`, mở `?seed=1`: tay bài có Thợ Săn Nhanh và Lưng Gai kèm tranh. Ảnh mẫu: `docs/anh/ban-khung-0.2.png`.

## Số đo

Mỗi tranh 67–92 KB, giới hạn 250 KB. Toàn bộ `dist` khoảng 1.170 KB, giới hạn 6.000 KB.

## Chưa làm và lý do

- 23 khủng long và 12 lá hỗ trợ chưa có tranh.
- Chưa có phông chữ riêng, chưa có biểu tượng nhóm, chưa phóng to lá bài khi chạm giữ.
- Khủng long 3D vẫn là hình khối, chưa theo tranh.

## Vấn đề đã biết

- Mỗi tranh có một vệt mờ ở góc trên phải, nơi tranh gốc có ô chữ đã được xóa. Ô Sức mạnh đang che vệt này; nếu đổi bố cục lá bài thì vệt sẽ lộ.
- Tranh Thợ Săn Nhanh nền tối, sáu tranh còn lại nền rừng: chưa đồng bộ.
- Bố cục màn hình ngang trên điện thoại vẫn vỡ như bàn giao trước.

## Cần chủ dự án quyết định

Không.

## Yêu cầu đã gửi luồng khác

`docs/yeu-cau/2026-12-21-chu-du-an-gui-gameplay-them-loai-co-tranh.md`.

## Phiên sau nên bắt đầu từ

DH-001, trên nền `docs/my-thuat/NHAN_DIEN.md`.

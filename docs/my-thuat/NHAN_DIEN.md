# Bộ nhận diện: Hồ sơ loài, tông cam–đen

Nền tảng đồ họa của game là bộ tranh lá bài do chủ dự án cung cấp ngày 21/12/2026 (QĐ-009). Mọi tranh, khung, màn hình làm sau đều theo phong cách này.

## Cảm giác chung

Một bộ hồ sơ khảo sát khủng long: nền đen than, viền và chữ màu cam nóng như dung nham, các vòng tròn ngắm và vạch chéo cảnh báo, khủng long vẽ chi tiết kiểu tranh minh họa. Mạnh mẽ nhưng không đáng sợ: không máu, không cảnh săn mồi.

## Bảng màu

| Vai trò | Mã màu | Dùng cho |
| --- | --- | --- |
| Nền | `#140d08` | Nền trang, nền lá bài |
| Nền bảng | `#23170e` | Nút, hộp thoại |
| Cam chính | `#ff7a1a` | Viền bàn đấu, nút chính, giá Thức ăn |
| Cam sáng | `#ffb347` | Tiêu đề, Trứng |
| Chữ | `#f6ead9` | Chữ thường |
| Chữ phụ | `#bfa88c` | Tên khoa học, ghi chú |
| Thức ăn | `#7fd06a` | Biểu tượng Thức ăn (khác màu Trứng để trẻ không nhầm) |
| Săn Mồi | `#ff5a4d` | Viền và nhãn nhóm |
| Giáp Sừng | `#e0953a` | Viền và nhãn nhóm |
| Cổ Dài | `#6fc27d` | Viền và nhãn nhóm |
| Bay Lượn | `#f2c832` | Viền và nhãn nhóm |
| Dưới Nước | `#4fa8f0` | Viền và nhãn nhóm |

Các biến tương ứng nằm ở đầu `src/ui/style.css`.

## Chữ

- Tiêu đề và tên lá bài: đậm, nghiêng, viết hoa cho nhãn ngắn.
- Chữ trên lá bài luôn do game vẽ bằng tiếng Việt. Không dùng chữ có sẵn trong tranh.
- Phông phải có đủ dấu tiếng Việt. Hiện dùng phông hệ thống; chọn phông riêng là việc của DH-001.

## Lá bài

| Phần | Quy ước |
| --- | --- |
| Tranh | Nửa trên lá bài, tỷ lệ gần 4:3, cắt từ tranh gốc |
| Giá Thức ăn | Vòng tròn cam ở góc trên trái của tranh |
| Sức mạnh | Ô đen viền màu nhóm ở góc trên phải của tranh |
| Tên, tên khoa học, nhóm, kỹ năng | Nửa dưới, trên nền đen |
| Viền | Màu của nhóm |
| Lá hỗ trợ | Viền kép; chưa có tranh |
| Mặt sau | `public/assets/art/mat-sau.webp`: dấu chân ba ngón trong vòng ngắm |

Lá chưa có tranh hiện một ô nền tối có quầng sáng màu nhóm.

## Tranh lá bài

- Tệp: `public/assets/art/<mã lá>.webp`, rộng 640 điểm ảnh, dưới 250 KB.
- Bố cục: một con khủng long (hoặc một bầy cùng loài) chiếm phần lớn khung, nhìn nghiêng hoặc ba phần tư, đầu ở nửa trên.
- Nền: rừng nguyên sinh có thác nước, hoặc nền tối có vòng ngắm cam. Ưu tiên nền rừng để cả bộ thống nhất.
- Góc trên phải của tranh sẽ bị ô Sức mạnh che: không đặt chi tiết quan trọng ở đó.
- Tranh gốc dạng lá bài đầy đủ được cắt bằng `docs/my-thuat/cong-cu/cat.py`; tọa độ cắt từng tranh nằm ở `viec.json` cùng thư mục.

## Tranh đã có

| Lá bài | Tệp | Ghi chú |
| --- | --- | --- |
| Bạo Chúa | `bao_chua.webp` | Nền rừng. Còn một bản nền tối ở `tranh-cho-gan/` |
| Thợ Săn Nhanh | `tho_san_nhanh.webp` | Nền tối, một bầy ba con |
| Hàm Sắt | `ham_sat.webp` | Nền rừng |
| Tháp Canh | `thap_canh.webp` | Nền rừng |
| Sấm Rền | `sam_ren.webp` | Nền rừng |
| Ba Sừng | `ba_sung.webp` | Nền rừng |
| Lưng Gai | `lung_gai.webp` | Nền rừng |

Còn 23 khủng long và 12 lá hỗ trợ chưa có tranh. Năm tranh của loài chưa có trong bộ bài nằm ở `docs/my-thuat/tranh-cho-gan/`.

## Không dùng

Bộ tranh gốc có năm lá không đưa vào kho: Indominus Rex, Indoraptor (hai bản), Blue Raptor và D-Rex. Đây là sinh vật và cá thể riêng của một loạt phim, không phải loài có thật (xem `AGENTS.md`, mục an toàn và pháp lý).

Với tranh làm sau:

- Chỉ vẽ loài có thật, hoặc loài lai do dự án tự sáng tác với tên và tạo hình riêng.
- Không vẽ lại biểu tượng, logo, tên gọi hay tạo hình đặc trưng của phim và game khác.
- Không ghi đặc điểm hư cấu của phim như sự thật khoa học. Ví dụ: không ghi Dilophosaurus phun nọc độc.

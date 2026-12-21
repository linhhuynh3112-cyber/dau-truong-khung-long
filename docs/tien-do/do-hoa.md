# Tiến độ luồng Đồ họa

Chỉ luồng `do-hoa` sửa tệp này. Trạng thái dùng đúng các từ trong `docs/QUY_TRINH.md`.

## Hiện trạng (bản khung 0.1, ngày 21/12/2026)

- Sân khấu 3D chạy được với hình khối tạm theo năm bộ xương, ba hoạt cảnh: xuất hiện, lao tới, hóa đá.
- Giao diện 2D tối thiểu: thanh Trứng và Thức ăn, sáu ô, tay bài, báo trước kết quả tấn công.
- Chưa có tranh, chưa có mô hình glTF, chưa có kéo thả, chưa có hiệu ứng lá hỗ trợ.

Ảnh chụp: `docs/anh/ban-khung-0.1.png`.

## Bảng nhiệm vụ

| Mã | Nhiệm vụ | Trạng thái | Phụ thuộc | PR | Tiêu chí xong |
| --- | --- | --- | --- | --- | --- |
| DH-001 | Bộ nhận diện và khung lá bài 2D | Sẵn sàng | | | Lá bài dựng bằng CSS, SVG đủ 7 thành phần của GDD mục 4; mỗi nhóm có màu và biểu tượng riêng; bản mô tả màu, chữ ở `docs/my-thuat/NHAN_DIEN.md` |
| DH-002 | Bàn đấu 3D: nền, ánh sáng, ô theo nhóm | Sẵn sàng | | | Ô của Dưới Nước thành hồ nước, Bay Lượn lơ lửng; không quá 40 lệnh vẽ khi đủ 6 khủng long |
| DH-003 | Khủng long dựng bằng mã theo năm bộ xương, bản đẹp hơn | Sẵn sàng | | | Mỗi bộ xương nhận ra được dáng loài; cỡ theo giá Thức ăn; dưới 2.000 tam giác mỗi con; dùng chung hình học |
| DH-004 | Hoạt cảnh theo sự kiện | Sẵn sàng | DH-003 | | Đủ các khoảnh khắc ở bảng GDD mục 6: xuất hiện, đứng chờ, đòn đánh theo nhóm, Khắc chế +2, hóa thạch, vỡ Trứng, thắng ván; một đòn không quá 3 giây; chạm để bỏ qua |
| DH-005 | Hiệu ứng lá hỗ trợ | Sẵn sàng | DH-004 | | Sáu lá đã lập trình có hiệu ứng đúng bảng GDD mục 6, diễn trên khủng long được chọn; Hợp nhóm có hiệu ứng lớn hơn |
| DH-006 | Bố cục màn hình ngang và kéo thả | Sẵn sàng | DH-001 | | Kéo lá từ tay thả vào ô; ô hợp lệ sáng lên; mũi tên xanh +2 hoặc đỏ khi kéo qua ô đối diện; vòng tương khắc ở góc; đạt ba cỡ khung |
| DH-007 | Đường nạp mô hình glTF | Sẵn sàng | DH-003 | | Lá có `moHinh` thì nạp `.glb` khi sắp xuất hiện, phát đúng sáu tên đoạn chuyển động; lỗi nạp thì dùng hình khối; có một mô hình thử tự dựng bằng mã và xuất ra |
| DH-008 | Bản mô tả tranh cho 42 lá | Sẵn sàng | DH-001 | | `docs/my-thuat/TRANH_LA_BAI.md` có mô tả từng lá: dáng, góc nhìn, màu, nền; một phong cách thống nhất; không gợi tới tác phẩm có bản quyền |
| DH-009 | Màn hình Trang chủ, Kết quả, Sổ tay | Sẵn sàng | DH-001 | | Ba màn hình khung theo bảng GDD mục 7; chữ lấy từ `vi.json` |
| DH-010 | Khung thoại và chân dung cho cốt truyện | Bị chặn | Chờ yêu cầu từ cot-truyen (CT-001) | | Hiện cảnh truyện trước và sau ván theo dữ liệu `content/story` |

## Nhật ký

- 21/12/2026 — Khởi tạo. Sân khấu khối tạm, giao diện tối thiểu.

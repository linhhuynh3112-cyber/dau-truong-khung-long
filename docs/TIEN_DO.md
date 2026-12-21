# Tiến độ chung

Số liệu sống nằm ở [BANG_TIN.md](BANG_TIN.md), do máy tự gộp viết lại sau mỗi lần chạy: PR đang mở, PR bị từ chối, số nhiệm vụ đã xong và việc kế tiếp của từng luồng. Tại máy, chạy `npm run tiendo`.

Tệp này do chủ dự án giữ và chỉ ghi các mốc lớn.

| Luồng | Nhiệm vụ | Bàn giao |
| --- | --- | --- |
| Đồ họa | [tien-do/do-hoa/](tien-do/do-hoa/) | [ban-giao/do-hoa/](ban-giao/do-hoa/) |
| Gameplay | [tien-do/gameplay/](tien-do/gameplay/) | [ban-giao/gameplay/](ban-giao/gameplay/) |
| Cốt truyện | [tien-do/cot-truyen/](tien-do/cot-truyen/) | [ban-giao/cot-truyen/](ban-giao/cot-truyen/) |
| Hiệu năng | [tien-do/hieu-nang/](tien-do/hieu-nang/) | [ban-giao/hieu-nang/](ban-giao/hieu-nang/) |

## Mốc lớn

Các mốc theo lộ trình ở `docs/GDD.md` mục 11. Tiêu chí của từng luồng ở từng mốc: `docs/PHAT_TRIEN.md` mục 1.

**Mốc hiện tại: M1.**

| Mốc | Điều kiện đạt | Trạng thái |
| --- | --- | --- |
| M0. Bản khung | Game chạy được, bốn luồng có việc, máy tự gộp hoạt động | Đạt ngày 21/12/2026 |
| M1. Luật đủ | Đủ 30 khủng long và 12 lá hỗ trợ được lập trình; người đi trước thắng 48–52% | Chưa đạt |
| M2. Bản mẫu 2D chơi được với trẻ | Kéo thả, khung lá bài, ba ván hướng dẫn, máy ba mức | Chưa đạt |
| M3. Lát cắt 3D | Năm khủng long 3D có đủ hoạt cảnh, 30 khung hình mỗi giây trên điện thoại tầm trung | Chưa đạt |
| M4. Bản đầy đủ | Đủ nội dung bản đầu tiên ở GDD mục 8; chơi được khi mất mạng | Chưa đạt |
| M5. Mở rộng | Không có điểm kết thúc: bộ bài, vùng và chế độ mới theo `docs/PHAT_TRIEN.md` mục 5 | Chưa tới |

## Việc đang chờ chủ dự án

- Chọn giấy phép cho kho mã (QĐ-005).
- Xác nhận các quyết định "Đang áp dụng" trong `docs/QUYET_DINH.md`, trong đó có các ngưỡng của quy luật phát triển liên tục (QĐ-010).
- Cài đặt Codex cloud cho bốn tài khoản theo `docs/LOI_NHAC_CODEX.md`.
- Ghi tên công cụ đã tạo bộ tranh và xác nhận điều khoản dùng thương mại vào `public/assets/art/NGUON.md` (QĐ-009).

# Tiến độ luồng Gameplay

Chỉ luồng `gameplay` sửa tệp này. Trạng thái dùng đúng các từ trong `docs/QUY_TRINH.md`.

## Số đo cơ sở (bản khung 0.1, ngày 21/12/2026)

`npm run sim -- 2000`, hai máy Trứng Non đấu nhau:

| Chỉ số | Kết quả | Ngưỡng |
| --- | --- | --- |
| Người đi trước thắng | 68,1% | 48–52% |
| Người đi sau thắng | 28,1% | |
| Hòa | 3,8% | |
| Ván kéo tới hết 12 lượt | 20,3% | |
| Số lượt trung bình, tính cả hai bên | 14,7 | 14–18 |

Người đi trước đang có lợi thế lớn. Đây là việc đầu tiên cần xử lý (GP-001).

## Bảng nhiệm vụ

| Mã | Nhiệm vụ | Trạng thái | Phụ thuộc | PR | Tiêu chí xong |
| --- | --- | --- | --- | --- | --- |
| GP-001 | Giảm lợi thế người đi trước | Sẵn sàng | | | Thử ít nhất 3 phương án bằng mô phỏng, chọn một, tỷ lệ thắng người đi trước 48–52% trên 5.000 ván; đề xuất ghi vào bàn giao để chủ dự án chốt |
| GP-002 | Kỹ năng "khi xuất hiện": Tiếng gầm, Quật đuôi, Kéo xuống vực | Sẵn sàng | | | Ba `it.todo` tương ứng thành test đạt; `daLapTrinh: true`; phát `skillTriggered` |
| GP-003 | Kỹ năng Đuôi gai, Giáp cứng, Lượn qua, Đổi gió | Sẵn sàng | | | Bốn `it.todo` thành test đạt; Đổi gió cần hành động mới hoặc tham số chọn ô, cập nhật `docs/HOP_DONG.md` |
| GP-004 | Sáu lá hỗ trợ còn lại: Giáp Đá, Gió Lốc, Sóng Thần, Hóa Thạch Sống Lại, Mưa Thiên Thạch, Ngụy Trang | Sẵn sàng | | | Mỗi lá có test thường và test biên; `daLapTrinh: true`; mô phỏng không treo |
| GP-005 | Máy mức Thợ Săn và Bạo Chúa | Sẵn sàng | GP-002, GP-003, GP-004 | | Thợ Săn thắng Trứng Non trên 65%; Bạo Chúa thắng Thợ Săn trên 60%; mỗi nước đi dưới 50 ms |
| GP-006 | Chế độ Khủng Long Con cho lớp 1–2 | Sẵn sàng | | | Bật bằng cấu hình: không Thức ăn, 4 Trứng, mỗi lượt 1 khủng long và 1 hỗ trợ, chỉ lá không kỹ năng; có test |
| GP-007 | Thay lời `RuleError` bằng mã lỗi, lời nằm trong `vi.json` | Sẵn sàng | | | `src/rules` không còn chuỗi tiếng Việt hiển thị; gửi yêu cầu cho do-hoa để giao diện dịch mã lỗi |
| GP-008 | Báo cáo cân bằng theo nhóm và theo lá | Sẵn sàng | GP-004 | | `npm run sim` in tỷ lệ thắng theo nhóm và 5 lá lệch nhất; đạt ngưỡng ở `docs/luong/gameplay.md` hoặc có đề xuất chỉnh số |
| GP-009 | Hai người một máy | Sẵn sàng | | | Bộ luật và `App` không giả định người chơi 1 là máy; gửi yêu cầu cho do-hoa về màn hình che tay bài |
| GP-010 | Ván đấu theo kịch bản cho hướng dẫn chơi | Bị chặn | Chờ yêu cầu từ cot-truyen (CT-002) | | Tạo được ván với bộ bài và thứ tự rút định sẵn; có test |

## Nhật ký

- 21/12/2026 — Khởi tạo. Bộ luật lõi, 4 kỹ năng, 6 lá hỗ trợ, máy Trứng Non, 22 test đạt, 8 mục chờ làm.

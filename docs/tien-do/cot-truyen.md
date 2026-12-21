# Tiến độ luồng Cốt truyện

Chỉ luồng `cot-truyen` sửa tệp này. Trạng thái dùng đúng các từ trong `docs/QUY_TRINH.md`.

## Hiện trạng (bản khung 0.1, ngày 21/12/2026)

- Có một chương mẫu hai cảnh để thử khuôn dữ liệu. Nội dung chỉ là chỗ giữ chỗ.
- `content/strings/vi.json` có 53 khóa cho giao diện tối thiểu, chưa được rà giọng văn.
- Chưa có nhân vật, chưa có hướng dẫn chơi, chưa có thẻ kiến thức.

## Bảng nhiệm vụ

| Mã | Nhiệm vụ | Trạng thái | Phụ thuộc | PR | Tiêu chí xong |
| --- | --- | --- | --- | --- | --- |
| CT-001 | Sổ tay truyện: thế giới, nhân vật dẫn đường, giọng văn, năm vùng | Sẵn sàng | | | `content/story/SO_TAY_TRUYEN.md` dưới 1.500 chữ; ba phương án tên và tính cách nhân vật dẫn đường để chủ dự án chọn; gửi yêu cầu cho do-hoa về khung thoại |
| CT-002 | Kịch bản ba ván hướng dẫn | Sẵn sàng | CT-001 | | Ba tệp kịch bản theo GDD mục 7, mỗi bước một câu; gửi yêu cầu cho gameplay về ván theo kịch bản |
| CT-003 | Rà toàn bộ lời trong `vi.json` | Sẵn sàng | | | Mọi câu đúng quy tắc ở `docs/luong/cot-truyen.md`; không đổi tên khóa; danh sách câu đã sửa trong bàn giao |
| CT-004 | Thẻ kiến thức cho 30 loài | Sẵn sàng | | | `content/handbook/<ma>.json` cho từng loài: thời kỳ, chiều dài, thức ăn, nơi tìm thấy hóa thạch; mọi dữ kiện có `canKiemChung: true`; `validate` kiểm tra khuôn |
| CT-005 | Phiêu lưu chương 1 và 2 | Sẵn sàng | CT-001 | | Mỗi chương 5 trận và 1 trận trùm, có cảnh trước trận, sau thắng, sau thua; đạt `validate` |
| CT-006 | Phiêu lưu chương 3, 4, 5 | Sẵn sàng | CT-005 | | Như CT-005; kết truyện khép lại câu chuyện về Trứng |
| CT-007 | Câu đố vui sau trận | Sẵn sàng | CT-004 | | Ba câu mỗi loài, ba lựa chọn, một đáp án; chỉ dùng dữ kiện có trong thẻ kiến thức |
| CT-008 | Rà lời kỹ năng và biệt danh trên 42 lá | Sẵn sàng | | | Bảng lời cũ và lời mới gửi cho gameplay qua `docs/yeu-cau/`; mỗi lời tối đa 20 chữ |
| CT-009 | Danh sách câu cần lồng tiếng | Sẵn sàng | CT-002, CT-003 | | `content/LONG_TIENG.md`: mã câu, lời, người nói, ghi chú giọng đọc |
| CT-010 | Bộ phát cảnh truyện theo sự kiện | Sẵn sàng | CT-001 | | `src/story` chọn đúng cảnh theo `gameStarted`, `gameEnded`; có test; phần hiển thị gửi yêu cầu cho do-hoa |

## Nhật ký

- 21/12/2026 — Khởi tạo. Chương mẫu và bộ nạp chương.

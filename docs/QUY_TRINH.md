# Quy trình làm việc song song

Bốn luồng AI làm cùng lúc trên một kho mã. Quy trình này tồn tại để bốn luồng không giẫm chân nhau và để chủ dự án duyệt nhanh.

## Vòng đời một nhiệm vụ

1. **Nhận việc.** Đọc các tệp nêu trong `AGENTS.md`, chọn nhiệm vụ Sẵn sàng có mã nhỏ nhất của luồng mình.
2. **Tạo nhánh** từ `main` mới nhất: `<luồng>/<MÃ>-<mô-tả-ngắn>`. Ví dụ `gameplay/GP-002-ky-nang-khi-xuat-hien`.
3. **Đánh dấu Đang làm** trong `docs/tien-do/<luồng>.md` ngay ở commit đầu tiên.
4. **Làm việc** trong phần sở hữu của luồng. Việc cần luồng khác thì viết yêu cầu vào `docs/yeu-cau/`.
5. **Tự kiểm tra:** `npm run check` đạt. Thay đổi nhìn thấy được thì mở `npm run dev` và thử bằng tay hoặc bằng `?tudong=12`.
6. **Ghi lại:** cập nhật tiến độ thành Chờ duyệt, viết tệp bàn giao.
7. **Mở PR** vào `main` theo mẫu. Tiêu đề: `[<luồng>] <MÃ>: <việc đã làm>`.
8. **Chủ dự án duyệt và gộp.** Sau khi gộp, phiên kế tiếp của luồng đổi trạng thái thành Xong.

## Trạng thái nhiệm vụ

| Trạng thái | Ý nghĩa |
| --- | --- |
| Sẵn sàng | Đủ thông tin, không bị chặn, chưa ai làm |
| Đang làm | Đã có nhánh, chưa mở PR |
| Chờ duyệt | Đã mở PR |
| Xong | PR đã gộp vào `main` |
| Bị chặn | Chờ luồng khác hoặc chờ chủ dự án quyết định; ghi rõ chờ gì |
| Hoãn | Chủ dự án quyết định chưa làm |

## Quy ước commit và PR

- Commit viết tiếng Việt, mở đầu bằng mã nhiệm vụ: `GP-002: thêm kỹ năng Tiếng gầm và test`.
- Một PR chỉ chứa một nhiệm vụ. Mục tiêu dưới 400 dòng thay đổi, không tính dữ liệu và tài nguyên.
- PR không sửa tệp ngoài phần sở hữu của luồng. CI sẽ chạy `npm run check`.
- Trước khi mở PR, gộp `main` mới nhất vào nhánh và chạy lại `npm run check`.

## Tránh xung đột

- **Tiến độ và bàn giao tách theo luồng.** Mỗi luồng chỉ sửa tệp tiến độ và thư mục bàn giao của mình, nên hai luồng không bao giờ sửa cùng một tệp ghi chép.
- **Tệp bàn giao và tệp yêu cầu là tệp mới,** không sửa tệp cũ của người khác.
- **`content/strings/vi.json`:** thêm khóa mới vào cuối nhóm tiền tố của mình (`stage.`, `log.`, `story.`…). Không sắp xếp lại, không đổi định dạng cả tệp.
- **`data/cards.json`:** chỉ `gameplay` sửa. `do-hoa` cần điền `moHinh`, `tranh` thì gửi yêu cầu kèm danh sách mã lá và đường dẫn.
- **`src/main.ts`:** tệp nối dây, thuộc chủ dự án. Cần nối thêm mô-đun thì gửi yêu cầu, hoặc nêu rõ trong PR để chủ dự án quyết định.
- Gặp xung đột khi gộp `main`: giữ nguyên thay đổi của luồng khác ở phần của họ, chỉ giải quyết ở phần của mình. Không chắc thì dừng và ghi vào bàn giao.

## Yêu cầu liên luồng

Khi cần luồng khác làm gì đó, tạo tệp `docs/yeu-cau/<NĂM-THÁNG-NGÀY>-<từ>-gui-<đến>-<mô-tả>.md` theo mẫu trong `docs/yeu-cau/README.md`. Luồng nhận đọc thư mục này đầu mỗi phiên, biến yêu cầu thành nhiệm vụ trong bảng tiến độ của mình và ghi mã nhiệm vụ vào tệp yêu cầu.

## Đổi hợp đồng

Hợp đồng là những chỗ nhiều luồng cùng dựa vào: kiểu dữ liệu, sự kiện, khuôn tệp. Quy trình đổi nằm ở cuối `docs/HOP_DONG.md`. Tóm tắt: ưu tiên thêm, tránh đổi tên và xóa; PR đổi hợp đồng có tiêu đề bắt đầu bằng `[hop-dong]`; chủ dự án phải duyệt.

## Việc của chủ dự án

- Duyệt và gộp PR. Thứ tự gợi ý khi nhiều PR chờ: `[hop-dong]` trước, rồi `gameplay`, `hieu-nang`, `cot-truyen`, `do-hoa`.
- Trả lời các mục "Cần chủ dự án quyết định" trong tệp bàn giao và ghi kết quả vào `docs/QUYET_DINH.md`.
- Cập nhật mốc lớn trong `docs/TIEN_DO.md`.
- Chơi thử bản trên GitHub Pages sau mỗi đợt gộp.

## Định nghĩa "xong"

Một nhiệm vụ xong khi đủ cả sáu điều:

1. Đạt tiêu chí ghi trong dòng nhiệm vụ.
2. `npm run check` đạt.
3. Không sửa tệp ngoài phần sở hữu.
4. Không vi phạm mục an toàn và pháp lý của `AGENTS.md`.
5. Tiến độ đã cập nhật và có tệp bàn giao.
6. PR đã được gộp.

# Bàn giao

Mỗi phiên làm việc của một luồng kết thúc bằng một tệp bàn giao. Phiên sau không nhớ gì về phiên trước, nên tệp này là trí nhớ duy nhất của luồng.

## Quy tắc

- Mỗi phiên một tệp mới: `docs/ban-giao/<luồng>/<NĂM-THÁNG-NGÀY>-<MÃ>.md`. Cùng ngày, cùng mã thì thêm `-2`, `-3`.
- Dùng đúng các mục trong `MAU.md`. Mục nào trống thì ghi "Không", không xóa mục.
- Không sửa tệp bàn giao cũ. Có điều cần đính chính thì ghi vào tệp mới.
- Viết cho người chưa biết gì về phiên này: nêu tên tệp, tên hàm, lệnh cụ thể.
- Tối đa khoảng 300 chữ. Chi tiết kỹ thuật dài thì để trong mã hoặc PR.
- Làm chưa xong vẫn phải bàn giao. Một nhiệm vụ dở có bàn giao rõ còn hơn một nhiệm vụ xong mà không ai biết.

## Phiên mới đọc gì

Tệp có ngày mới nhất trong thư mục của luồng mình. Nếu tệp đó nhắc tới tệp trước, đọc thêm tệp trước.

## Chủ dự án đọc gì

Mục "Cần chủ dự án quyết định" của bốn tệp mới nhất. Trả lời bằng cách ghi vào `docs/QUYET_DINH.md`.

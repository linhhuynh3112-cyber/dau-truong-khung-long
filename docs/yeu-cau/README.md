# Yêu cầu liên luồng

Khi việc của bạn cần một thay đổi trong phần của luồng khác, không tự sửa. Viết một tệp yêu cầu ở đây.

## Tên tệp

`<NĂM-THÁNG-NGÀY>-<luồng gửi>-gui-<luồng nhận>-<mô-tả-ngắn>.md`

Ví dụ: `2026-12-22-do-hoa-gui-gameplay-su-kien-la-chan.md`. Gửi cho chủ dự án thì luồng nhận là `chu-du-an`.

## Mẫu

```markdown
# <Điều cần có, viết thành một câu>

- **Từ:** <luồng gửi>, nhiệm vụ <MÃ>
- **Gửi:** <luồng nhận>
- **Ngày:** <NĂM-THÁNG-NGÀY>
- **Mức cần:** <Chặn việc | Nên có | Khi rảnh>
- **Trạng thái:** Mới

## Cần gì

<Mô tả kết quả mong muốn, không áp đặt cách làm. Nêu tên sự kiện, trường dữ liệu, khóa cần có.>

## Vì sao

<Việc gì của bên gửi đang chờ điều này.>

## Tạm thời bên gửi làm gì

<Cách bên gửi đi tiếp trong lúc chờ.>

## Phản hồi của luồng nhận

<Luồng nhận điền: mã nhiệm vụ đã tạo, hoặc lý do từ chối kèm phương án khác.>
```

## Quy tắc

- Luồng nhận đọc thư mục này đầu mỗi phiên, tìm tệp có tên luồng mình sau chữ `gui`.
- Luồng nhận là bên duy nhất sửa mục "Phản hồi" và dòng "Trạng thái" (`Mới` → `Đã nhận <MÃ>` → `Xong` hoặc `Từ chối`).
- Luồng gửi không sửa tệp sau khi đã gộp. Cần đổi yêu cầu thì viết tệp mới và nhắc tới tệp cũ.
- Yêu cầu mức "Chặn việc" được luồng nhận xếp lên trước các nhiệm vụ Sẵn sàng khác.

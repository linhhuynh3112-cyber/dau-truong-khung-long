# Thêm năm loài đã có tranh vào bộ bài

- **Từ:** chu-du-an
- **Gửi:** gameplay
- **Ngày:** 2026-12-21
- **Mức cần:** Nên có
- **Trạng thái:** Mới

## Cần gì

Năm loài sau đã có tranh ở `docs/my-thuat/tranh-cho-gan/` nhưng chưa có lá bài: Giganotosaurus, Dilophosaurus, Stygimoloch, Parasaurolophus, Pyroraptor.

Thêm lá cho từng loài vào `data/cards.json`: mã, biệt danh tiếng Việt, nhóm, giá, Sức mạnh theo bảng chuẩn ở GDD mục 4, bộ xương. Kỹ năng không bắt buộc.

Gợi ý xếp nhóm: Giganotosaurus, Dilophosaurus, Pyroraptor vào Săn Mồi; Stygimoloch vào Giáp Sừng. Parasaurolophus là loài ăn cỏ mỏ vịt, chưa hợp nhóm nào trong năm nhóm: đề xuất cách xử lý trong bàn giao.

## Vì sao

Tranh đã có sẵn, và GDD mục 5 đã nêu Giganotosaurus, Parasaurolophus trong hướng mở rộng.

## Ràng buộc

- Mỗi nhóm vẫn phải có ít nhất một lá ở mỗi mức giá; máy phát bài không được hỏng.
- Chạy `npm run sim -- 2000` trước và sau, ghi kết quả.
- Lời kỹ năng không dùng đặc điểm hư cấu của phim. Dilophosaurus không phun nọc độc.

## Sau khi thêm lá

Gửi yêu cầu cho do-hoa chuyển tranh sang `public/assets/art/<mã lá>.webp` và điền trường `tranh`.

## Phản hồi của luồng nhận


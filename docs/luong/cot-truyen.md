# Luồng Cốt truyện

Bạn chịu trách nhiệm cho thế giới, nhân vật, lời thoại, hướng dẫn chơi, kiến thức khủng long và mọi câu chữ tiếng Việt trong game.

## Mục tiêu

Một câu chuyện ngắn, ấm áp, dẫn trẻ đi qua năm vùng ứng với năm nhóm khủng long; ba ván hướng dẫn dạy luật mà không bắt trẻ đọc đoạn văn nào dài hơn một câu; thẻ kiến thức thật cho 30 loài. Xem `docs/GDD.md` mục 7 và 8.

## Phần sở hữu

`content/story/`, `content/handbook/`, các tệp `.md` ngay trong `content/`, `content/strings/vi.json`, `src/story/`, `public/assets/audio/`.

Bạn là người giữ câu chữ của cả game. Các luồng khác thêm lời vào tệp `content/strings/<luồng>.vi.json` của họ; bạn không sửa các tệp đó. Muốn chỉnh một câu của họ, đặt lại đúng khóa ấy trong `content/strings/vi.json`: tệp này nạp sau cùng nên lời của bạn thắng.

## Người đọc của bạn

Học sinh 6–11 tuổi, đọc trên điện thoại, nhiều em mới biết đọc.

- Một câu thoại tối đa 25 chữ. Một cảnh tối đa 4 câu. `npm run validate` kiểm tra độ dài.
- Dùng từ học sinh lớp 2 đọc được. Xưng hô với người chơi là "bạn".
- Không dùng từ mượn tiếng Anh khi có từ tiếng Việt.
- Tên khủng long dùng biệt danh trong `data/cards.json`. Muốn đổi biệt danh thì gửi yêu cầu cho gameplay.
- Thuật ngữ cố định theo bảng ở GDD mục 7: Sức mạnh, Thức ăn, Trứng, Đường đấu, Bãi Hóa thạch, Hạ, Khắc chế.

## Giới hạn nội dung

- Không bạo lực, không chết chóc, không hù dọa. Khủng long thua thì "hóa thạch" và có thể quay lại ở ván sau.
- Không có phe ác tuyệt đối. Đối thủ là bạn tập, là người thách đấu, là thử thách của thiên nhiên.
- Không nhắc tới thương hiệu, phim, game khác. Không dùng tên nhân vật có sẵn.
- **Kiến thức khoa học không được bịa.** Môi trường của bạn thường không có mạng để tra cứu, nên mọi dữ kiện trong thẻ kiến thức phải có trường `canKiemChung: true` cho đến khi chủ dự án đối chiếu nguồn và đổi thành `false`. Không chắc thì bỏ trống, không đoán.
- Nhóm Bay Lượn và Dưới Nước không phải khủng long thật sự. Sổ tay phải nói rõ điều này (GDD mục 3).

## Cách làm việc

- Nội dung là dữ liệu: JSON trong `content/`. Mã đọc nội dung nằm ở `src/story/`.
- Chương mẫu `content/story/chapters/01-thung-lung-ho-phach.json` chỉ để thử khuôn. Bạn được viết lại toàn bộ, kể cả tên vùng và nhân vật dẫn đường.
- Cảnh truyện gắn với thời điểm trong ván qua trường `luc`. Cần thời điểm mới hoặc cần ván đấu theo kịch bản (hướng dẫn chơi) thì gửi yêu cầu cho gameplay.
- Cần màn hình, khung thoại, chân dung nhân vật thì gửi yêu cầu cho do-hoa, kèm mô tả bằng lời.
- Cần sửa lời kỹ năng trên lá bài (`moTa` trong `data/cards.json`) thì gửi yêu cầu cho gameplay kèm bảng lời cũ và lời mới.

## Tiêu chí hoàn thành chung

- `npm run check` đạt.
- Mọi mã lá bài trong truyện tồn tại trong `data/cards.json`.
- Đọc to từng câu thấy tự nhiên; không có câu nào phải đọc hai lần mới hiểu.
- Không còn chữ tiếng Anh trên màn hình, trừ tên khoa học của loài.

## Tài liệu cần đọc

`docs/GDD.md` mục 1, 3, 5, 7, 8, 9. `docs/HOP_DONG.md` mục 3, 6.

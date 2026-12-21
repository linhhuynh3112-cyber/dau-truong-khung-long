# Đấu Trường Khủng Long – Bản thiết kế phát triển game

Bản ngày 21/12/2026. Đây là tài liệu thiết kế gốc; chỉ chủ dự án được sửa. Khi tài liệu này và mã lệch nhau, xem `docs/HOP_DONG.md` và `docs/QUYET_DINH.md`.

## 1. Tổng quan

Đấu Trường Khủng Long (tên tạm) là game thẻ bài đối kháng 1 đấu 1 bằng tiếng Việt cho học sinh 6–11 tuổi. Mỗi ván dài 6–8 phút, người chơi không phải tự xây bộ bài.

| Hạng mục | Nội dung |
| --- | --- |
| Thể loại | Thẻ bài đối kháng theo lượt, lấy cảm hứng từ Yu-Gi-Oh! nhưng lược giản mạnh |
| Người chơi mục tiêu | Học sinh tiểu học (lớp 1–5); phụ huynh chơi cùng con |
| Số người chơi | 1 người đấu với máy, hoặc 2 người đấu với nhau |
| Thời lượng một ván | 6–8 phút |
| Ngôn ngữ | Tiếng Việt toàn bộ: chữ, lồng tiếng hướng dẫn, tên kỹ năng |
| Hình ảnh | Lá bài 2D vẽ tay; khủng long 3D kiểu hoạt hình ít đa giác hiện ra trên bàn đấu |
| Nền tảng đề xuất | Điện thoại và máy tính bảng trước, chạy được trên trình duyệt máy tính |

### Bốn trụ cột thiết kế

- **Học trong 3 phút.** Mỗi khủng long chỉ có một chỉ số Sức mạnh. Mọi phép tính đều là cộng trừ trong phạm vi 20.
- **Khủng long là ngôi sao.** Mỗi lá bài đặt xuống là một khủng long 3D bước ra, gầm lên và chiến đấu.
- **Công bằng.** Hai bên nhận bộ bài ngẫu nhiên cùng cấu trúc. Không có lá bài nào mua được bằng tiền.
- **Chơi mà biết thêm.** Mỗi lá bài kèm kiến thức thật: tên khoa học, thời kỳ, thức ăn, kích thước.

### Điểm lược giản so với Yu-Gi-Oh!

| Yu-Gi-Oh! | Đấu Trường Khủng Long |
| --- | --- |
| Điểm gốc 8000, trừ theo chênh lệch | 6 quả Trứng, mỗi lần mất đúng 1 quả |
| Hai chỉ số công và thủ, hai thế đứng | Một chỉ số Sức mạnh, không có thế thủ |
| Tự chọn mục tiêu tấn công | Ba đường đấu, khủng long đánh thẳng theo đường của mình |
| Hiến tế để gọi quái vật mạnh | Trả bằng Thức ăn, đếm theo biểu tượng trên lá bài |
| Bài bẫy, chuỗi hiệu ứng trong lượt đối thủ | Không có bài bẫy; chỉ hành động trong lượt của mình |
| Tự xây bộ bài 40–60 lá | Bộ bài 20 lá phát ngẫu nhiên mỗi ván |

## 2. Luật chơi cốt lõi

Người chơi thắng khi làm vỡ hết 6 quả Trứng của đối thủ. Mỗi ván, mỗi bên nhận một bộ bài 20 lá do máy xào và phát ngẫu nhiên.

### Bộ bài mỗi ván: 20 lá

Bộ bài gồm 14 lá khủng long và 6 lá hỗ trợ. Một ván 6–8 phút dùng khoảng 12 lá, nên 20 lá đủ để không hết bài mà trẻ không phải chờ lâu.

Máy phát bài ngẫu nhiên theo một khuôn chung cho cả hai bên, để không ai bị phát toàn bài yếu:

| Loại lá | Giá Thức ăn | Số lá trong bộ |
| --- | --- | --- |
| Khủng long | 1 | 3 |
| Khủng long | 2 | 4 |
| Khủng long | 3 | 4 |
| Khủng long | 4 | 2 |
| Khủng long | 5 | 1 |
| Hỗ trợ | 0–3 | 6 |

- Mỗi nhóm khủng long có ít nhất 2 lá trong bộ.
- Một lá bài xuất hiện tối đa 2 lần trong bộ.
- Tay bài đầu ván có 4 lá, luôn có ít nhất một khủng long giá 1 và một khủng long giá 2.
- Người đi sau nhận thêm 1 lá đầu ván để bù thiệt.

### Bàn đấu

- **Ba đường đấu.** Mỗi bên có một ô trên mỗi đường. Mỗi ô chứa một khủng long.
- **Trứng.** Mỗi bên có 6 quả, xếp sau lưng đàn khủng long.
- **Thức ăn.** Thanh năng lượng dùng để đặt bài, hiển thị bằng biểu tượng đếm được.
- **Chồng bài, tay bài, Bãi Hóa thạch.** Tay bài tối đa 7 lá. Khủng long thua trận về Bãi Hóa thạch.

### Một lượt chơi

1. **Nhận Thức ăn.** Số Thức ăn bằng số thứ tự của lượt, tối đa 5. Thức ăn thừa không để dành.
2. **Rút 1 lá.** Nếu tay hết bài thì rút 2 lá.
3. **Hành động theo thứ tự tùy ý:**
   - Đặt khủng long vào ô trống và trả Thức ăn theo giá. Được đặt đè lên khủng long của mình; con cũ về Bãi Hóa thạch.
   - Dùng bài hỗ trợ lên một khủng long của mình hoặc lên bàn đấu.
   - Cho khủng long tấn công. Mỗi con tấn công một lần mỗi lượt, kể cả con vừa đặt.
4. **Bấm “Xong lượt”.**

Người đi trước không được tấn công ở lượt đầu tiên của ván.

### Tấn công

- Khủng long đánh thẳng theo đường của mình, không chọn mục tiêu.
- Ô đối diện trống: đòn tấn công làm vỡ 1 Trứng của đối thủ.
- Ô đối diện có khủng long: so Sức mạnh sau khi cộng tương khắc và hỗ trợ. Con lớn hơn thắng, con thua về Bãi Hóa thạch. Bằng nhau thì cả hai cùng về.
- Tấn công là tùy chọn. Game cảnh báo bằng hình khi đòn sắp đánh sẽ thua.

Ví dụ: Velociraptor (Săn Mồi, Sức mạnh 3) tấn công Amargasaurus (Cổ Dài, Sức mạnh 4). Săn Mồi khắc Cổ Dài nên được +2. Kết quả 5 thắng 4.

### Kết thúc ván

- Bên nào vỡ hết 6 Trứng thì thua.
- Sau khi mỗi bên chơi đủ 12 lượt, bên còn nhiều Trứng hơn thắng. Bằng nhau thì hòa.
- Hết chồng bài thì không rút nữa, ván vẫn tiếp tục.

### Chế độ Khủng Long Con cho lớp 1–2

- Không dùng Thức ăn. Mỗi lượt đặt 1 khủng long và dùng 1 lá hỗ trợ.
- Chỉ dùng khủng long không có kỹ năng riêng.
- Mỗi bên có 4 Trứng, ván dài khoảng 4 phút.

### Con số cần cân chỉnh khi chơi thử

| Thông số | Giá trị khởi điểm | Khoảng thử |
| --- | --- | --- |
| Số Trứng mỗi bên | 6 | 4–8 |
| Thưởng tương khắc | +2 Sức mạnh | +1 đến +3 |
| Thức ăn tối đa | 5 | 5–6 |
| Số lá trong bộ | 20 | 16–24 |
| Tay bài đầu ván | 4 lá | 3–5 |

## 3. Hệ tương khắc

Năm nhóm khủng long khắc nhau theo một vòng tròn: mỗi nhóm thắng đúng một nhóm và thua đúng một nhóm. Khi đối đầu nhóm mình khắc, khủng long được +2 Sức mạnh, dù đang tấn công hay bị tấn công.

```mermaid
flowchart LR
  SM[Săn Mồi] -- đuổi --> CD[Cổ Dài]
  CD -- quật --> BL[Bay Lượn]
  BL -- vồ --> DN[Dưới Nước]
  DN -- dìm --> GS[Giáp Sừng]
  GS -- húc --> SM
```

Đọc theo mũi tên: nhóm ở gốc mũi tên được +2 khi đối đầu nhóm ở đầu mũi tên.

| Nhóm | Màu và biểu tượng | Khắc nhóm | Lý do dễ nhớ | Bị khắc bởi |
| --- | --- | --- | --- | --- |
| Săn Mồi | Đỏ, móng vuốt | Cổ Dài | Răng sắc, săn theo bầy, hạ được con mồi to và chậm | Giáp Sừng |
| Cổ Dài | Xanh lá, chiếc lá | Bay Lượn | Cổ vươn tận ngọn cây, đuôi quật như roi | Săn Mồi |
| Bay Lượn | Vàng, đôi cánh | Dưới Nước | Sà xuống mặt nước bắt mồi | Cổ Dài |
| Dưới Nước | Xanh dương, con sóng | Giáp Sừng | Giáp nặng, xuống nước là chìm | Bay Lượn |
| Giáp Sừng | Nâu cam, tấm khiên | Săn Mồi | Giáp cứng cắn không thủng, sừng húc trả | Dưới Nước |

Câu vè giúp trẻ thuộc vòng khắc: “Săn đuổi Cổ, Cổ quật Bay, Bay vồ Nước, Nước dìm Giáp, Giáp húc Săn.”

### Cách game giúp trẻ không cần thuộc bảng

- Khi kéo lá bài qua một đường đấu, ô đối diện hiện mũi tên xanh “+2” nếu khắc được, mũi tên đỏ nếu bị khắc.
- Mỗi nhóm có cả màu viền lẫn biểu tượng riêng, để trẻ khó phân biệt màu vẫn nhận ra.
- Vòng tương khắc luôn nằm ở góc màn hình, chạm vào là phóng to.

### Ghi chú khoa học

Nhóm Bay Lượn là bò sát bay, nhóm Dưới Nước là bò sát biển. Cả hai sống cùng thời nhưng không phải khủng long. Game gọi chung là “khủng long” trong luật chơi và ghi rõ điều này trong Sổ tay Khủng long.

## 4. Các loại lá bài

Game có hai loại lá: khủng long và hỗ trợ. Bộ cơ bản gồm 30 khủng long (6 con mỗi nhóm) và 12 lá hỗ trợ.

### Lá khủng long

| Thành phần | Vị trí trên lá | Nội dung |
| --- | --- | --- |
| Tên | Trên cùng | Biệt danh tiếng Việt in to, tên khoa học in nhỏ bên dưới |
| Giá Thức ăn | Góc trên trái | 1–5 biểu tượng đếm được, kèm chữ số |
| Nhóm | Viền lá và góc trên phải | Màu viền và biểu tượng của nhóm |
| Tranh | Giữa lá | Tranh 2D vẽ tay, cùng dáng với mô hình 3D |
| Sức mạnh | Góc dưới phải | Một số từ 1 đến 10, cỡ chữ lớn nhất trên lá |
| Kỹ năng | Dưới tranh | Một câu ngắn. Khoảng một phần ba số lá có kỹ năng |
| Thẻ kiến thức | Mặt sau, chạm để lật | Thời kỳ sống, chiều dài, thức ăn, nơi tìm thấy hóa thạch |

Sức mạnh gần bằng hai lần giá Thức ăn, nên trẻ nhìn giá là đoán được độ mạnh. Lá có kỹ năng bị trừ 1 Sức mạnh để cân bằng.

| Giá Thức ăn | Sức mạnh chuẩn | Độ hiếm |
| --- | --- | --- |
| 1 | 2 | Thường |
| 2 | 4 | Thường |
| 3 | 6 | Hiếm |
| 4 | 8 | Hiếm |
| 5 | 10 | Huyền thoại |

### Lá hỗ trợ

- **Tăng lực.** Hiệu quả tạm thời, thời hạn ghi rõ trên lá, thường là đến hết lượt.
- **Trang bị.** Gắn vào một khủng long và ở lại đến khi con đó rời bàn. Mỗi khủng long mang một trang bị.
- **Sự kiện.** Tác động lên bàn đấu một lần rồi về Bãi Hóa thạch.

Năm lá hỗ trợ gắn với năm nhóm khủng long. Lá nào cũng dùng được cho mọi khủng long. Dùng đúng nhóm thì được thưởng **Hợp nhóm**: rút thêm 1 lá và hiệu ứng hình ảnh lớn hơn.

### Quy tắc viết lời trên lá bài

- Mỗi kỹ năng là một câu không quá 20 chữ, dùng từ học sinh lớp 2 đọc được.
- Chỉ dùng một bộ từ cố định: “khi xuất hiện”, “đến hết lượt”, “đối diện”, “hạ”, “rút”.
- Mọi con số viết bằng chữ số.
- Chạm giữ lá bài để phóng to và nghe giọng đọc tiếng Việt.

## 5. Danh sách lá bài bộ cơ bản

Bộ cơ bản có 42 lá khác nhau: 30 khủng long và 12 lá hỗ trợ. Tất cả là loài có thật trong khoa học; biệt danh tiếng Việt là đề xuất để trẻ dễ gọi.

### Nhóm Săn Mồi

| Biệt danh | Tên khoa học | Giá | Sức mạnh | Kỹ năng |
| --- | --- | --- | --- | --- |
| Hàm Xinh | Compsognathus | 1 | 2 |  |
| Thợ Săn Nhanh | Velociraptor | 2 | 3 | Săn bầy: +1 cho mỗi khủng long Săn Mồi khác của bạn trên bàn |
| Bò Sừng | Carnotaurus | 3 | 6 |  |
| Hàm Sắt | Allosaurus | 3 | 5 | Cắn xé: thắng trận thì rút 1 lá |
| Lưng Buồm | Spinosaurus | 4 | 8 |  |
| Bạo Chúa | Tyrannosaurus rex | 5 | 9 | Tiếng gầm: khi xuất hiện, khủng long đối diện bị −2 đến hết lượt |

### Nhóm Giáp Sừng

| Biệt danh | Tên khoa học | Giá | Sức mạnh | Kỹ năng |
| --- | --- | --- | --- | --- |
| Sừng Nhỏ | Protoceratops | 1 | 2 |  |
| Đầu Búa | Pachycephalosaurus | 2 | 3 | Húc đầu: +2 khi chủ động tấn công |
| Lưng Gai | Stegosaurus | 3 | 5 | Đuôi gai: kẻ hạ nó cũng bị hạ |
| Vương Miện Gai | Styracosaurus | 3 | 6 |  |
| Xe Tăng | Ankylosaurus | 4 | 7 | Giáp cứng: lần đầu thua trận, nó không bị hạ |
| Ba Sừng | Triceratops | 5 | 10 |  |

### Nhóm Cổ Dài

| Biệt danh | Tên khoa học | Giá | Sức mạnh | Kỹ năng |
| --- | --- | --- | --- | --- |
| Cổ Dài Nhí | Plateosaurus | 1 | 2 |  |
| Gai Đôi | Amargasaurus | 2 | 4 |  |
| Đuôi Roi | Diplodocus | 3 | 5 | Quật đuôi: khi xuất hiện, hạ 1 khủng long đối thủ có Sức mạnh từ 2 trở xuống |
| Sấm Rền | Apatosaurus | 3 | 6 |  |
| Tháp Canh | Brachiosaurus | 4 | 8 |  |
| Khổng Lồ | Argentinosaurus | 5 | 10 |  |

### Nhóm Bay Lượn

| Biệt danh | Tên khoa học | Giá | Sức mạnh | Kỹ năng |
| --- | --- | --- | --- | --- |
| Cánh Nhỏ | Dimorphodon | 1 | 2 |  |
| Mỏ Dài | Pterodactylus | 2 | 4 |  |
| Mào Buồm | Tapejara | 3 | 6 |  |
| Cánh Rộng | Pteranodon | 3 | 5 | Lượn qua: khi tấn công, được bay qua khủng long đối diện để làm vỡ 1 Trứng |
| Mỏ Thìa | Tropeognathus | 4 | 8 |  |
| Chúa Tể Bầu Trời | Quetzalcoatlus | 5 | 9 | Đổi gió: sau khi tấn công, được bay sang 1 ô trống của bạn |

### Nhóm Dưới Nước

| Biệt danh | Tên khoa học | Giá | Sức mạnh | Kỹ năng |
| --- | --- | --- | --- | --- |
| Cá Thằn Lằn | Ichthyosaurus | 1 | 2 |  |
| Chân Màng | Nothosaurus | 2 | 4 |  |
| Cổ Rắn | Plesiosaurus | 3 | 5 | Lặn sâu: +2 khi bị tấn công |
| Cổ Siêu Dài | Elasmosaurus | 3 | 6 |  |
| Hàm Thép | Liopleurodon | 4 | 8 |  |
| Thủy Quái | Mosasaurus | 5 | 9 | Kéo xuống vực: khi xuất hiện, đưa khủng long đối diện giá từ 3 trở xuống về tay đối thủ |

### Lá hỗ trợ

| Tên | Kiểu | Giá | Tác dụng | Hợp nhóm |
| --- | --- | --- | --- | --- |
| Nanh Vuốt Sắc | Trang bị | 2 | +2 Sức mạnh | Săn Mồi |
| Giáp Đá | Trang bị | 2 | Chặn 1 lần bị hạ | Giáp Sừng |
| Rừng Dương Xỉ | Tăng lực | 1 | +3 Sức mạnh đến hết lượt | Cổ Dài |
| Gió Lốc | Sự kiện | 1 | Chuyển khủng long của bạn sang ô trống; nó được tấn công thêm 1 lần | Bay Lượn |
| Sóng Thần | Sự kiện | 2 | Đưa khủng long đối diện giá từ 3 trở xuống về tay đối thủ | Dưới Nước |
| Trứng Nở Sớm | Sự kiện | 1 | Rút 2 lá | Mọi nhóm |
| Hóa Thạch Sống Lại | Sự kiện | 3 | Đưa 1 khủng long giá từ 3 trở xuống từ Bãi Hóa thạch của bạn vào ô trống | Mọi nhóm |
| Mưa Thiên Thạch | Sự kiện | 3 | Hạ mọi khủng long có Sức mạnh từ 3 trở xuống của cả hai bên | Mọi nhóm |
| Núi Lửa Phun | Tăng lực | 2 | Khủng long đối thủ ở 1 đường bị −3 đến hết lượt | Mọi nhóm |
| Bữa Tiệc Lớn | Sự kiện | 0 | Nhận thêm 1 Thức ăn trong lượt này | Mọi nhóm |
| Ngụy Trang | Tăng lực | 1 | Khủng long đối diện không được tấn công trong lượt tới của đối thủ | Mọi nhóm |
| Tổ Trứng An Toàn | Sự kiện | 2 | Hồi 1 Trứng, tối đa 6 | Mọi nhóm |

Lá ghi “Mọi nhóm” không có thưởng Hợp nhóm.

### Hướng mở rộng

- Thêm loài vào năm nhóm sẵn có: Giganotosaurus, Baryonyx, Therizinosaurus, Parasaurolophus, Iguanodon.
- Khủng long lai do đội tự sáng tác, có tên và tạo hình riêng, phát hành thành bộ mở rộng.

## 6. Hiệu ứng 3D và âm thanh

Lá bài trên tay là tranh 2D. Khi lá khủng long chạm bàn, một khủng long 3D bước ra từ lá bài và đứng trên đó suốt thời gian ở trên bàn.

### Các khoảnh khắc chính

| Khoảnh khắc | Diễn biến trên màn hình | Thời lượng |
| --- | --- | --- |
| Đặt lá khủng long | Lá bài trượt vào ô và phát sáng theo màu nhóm. Mặt lá nứt ra, khủng long 3D trồi lên, gầm, giọng đọc xướng tên | 1,5–2 giây |
| Đứng chờ | Khủng long thở, ngó nghiêng, quay đầu theo lá bài đang được kéo. Số Sức mạnh nổi phía trên | Lặp lại |
| Tấn công | Máy quay nghiêng về đường đấu. Hai khủng long lao vào nhau, ra đòn theo kiểu của nhóm | 2–3 giây |
| Khắc chế | Vòng sáng màu nhóm bao quanh con khắc chế, chữ “Khắc chế! +2” bật lên kèm tiếng trống | 0,5 giây |
| Thua trận | Khủng long hóa đá, vỡ thành mảnh hóa thạch bay về Bãi Hóa thạch | 1 giây |
| Vỡ Trứng | Khủng long lao qua đường trống, một quả Trứng hổ phách nứt và tỏa sáng, màn hình rung nhẹ | 1 giây |
| Thắng ván | Cả đàn khủng long của người thắng cùng gầm, pháo hoa lá cây | 3 giây |

Trứng là khối hổ phách phát sáng, không có khủng long con bên trong. Không có máu hay vết thương ở bất kỳ hoạt cảnh nào.

### Đòn đánh theo nhóm

| Nhóm | Đòn tấn công | Tư thế khi bị khắc |
| --- | --- | --- |
| Săn Mồi | Lao tới và đớp | Răng bật ra khỏi lớp giáp |
| Giáp Sừng | Cúi đầu húc hoặc quật đuôi chùy | Trượt chân xuống vũng nước |
| Cổ Dài | Đứng hai chân sau rồi giậm xuống, quật đuôi | Bị vây quanh, lùi lại |
| Bay Lượn | Bay vọt lên rồi bổ nhào | Bị đuôi quật trúng giữa không trung |
| Dưới Nước | Trồi lên từ vũng nước, phun nước hoặc đớp | Bị quắp khỏi mặt nước |

Ô của nhóm Dưới Nước biến thành hồ nước khi khủng long xuất hiện. Nhóm Bay Lượn lơ lửng phía trên lá bài.

### Hiệu ứng của lá hỗ trợ

Hiệu ứng luôn diễn ra trên chính khủng long được chọn, để trẻ thấy rõ lá bài đang giúp con nào.

| Lá hỗ trợ | Hiệu ứng trên khủng long hoặc bàn đấu |
| --- | --- |
| Nanh Vuốt Sắc | Móng và răng phát sáng đỏ, khủng long to lên một chút |
| Giáp Đá | Các mảng đá bay tới ghép quanh thân |
| Rừng Dương Xỉ | Dương xỉ mọc quanh chân, khủng long ăn và phồng lớn đến hết lượt |
| Gió Lốc | Lốc xoáy nhấc khủng long sang đường khác |
| Sóng Thần | Sóng tràn qua đường đấu, cuốn khủng long đối diện về tay đối thủ |
| Trứng Nở Sớm | Một quả trứng nở ra hai lá bài bay về tay |
| Hóa Thạch Sống Lại | Xương từ Bãi Hóa thạch ráp lại thành khủng long |
| Mưa Thiên Thạch | Thiên thạch rơi khắp bàn, các khủng long nhỏ hóa đá |
| Núi Lửa Phun | Núi lửa mọc giữa đường đấu, tro bụi phủ khủng long đối thủ |
| Bữa Tiệc Lớn | Thức ăn rơi xuống thanh Thức ăn |
| Ngụy Trang | Bụi cây mọc che, khủng long mờ đi |
| Tổ Trứng An Toàn | Tổ rơm phát sáng, một quả Trứng liền lại |

Khi đạt thưởng Hợp nhóm, hiệu ứng lớn hơn, đổi sang màu nhóm và khủng long gầm đáp lại.

### Giới hạn sản xuất

Ba mươi mô hình dùng chung 5 bộ xương chuyển động, mỗi bộ 6 đoạn chuyển động. Tổng cộng 30 đoạn thay vì 180.

| Bộ xương | Dùng cho | Số mô hình |
| --- | --- | --- |
| Hai chân | Nhóm Săn Mồi, Đầu Búa | 7 |
| Bốn chân thân thấp | Nhóm Giáp Sừng trừ Đầu Búa | 5 |
| Bốn chân cổ dài | Nhóm Cổ Dài | 6 |
| Có cánh | Nhóm Bay Lượn | 6 |
| Bơi | Nhóm Dưới Nước | 6 |

- Sáu đoạn chuyển động mỗi bộ: xuất hiện, đứng chờ, tấn công, trúng đòn, thắng, hóa thạch.
- Mỗi mô hình 3.000–8.000 tam giác, ảnh bề mặt 512–1.024 điểm ảnh, kiểu hoạt hình ít đa giác.
- Tối đa 6 khủng long trên bàn cùng lúc. Mục tiêu 30 khung hình mỗi giây trên điện thoại tầm trung.
- Chạm màn hình để bỏ qua hoạt cảnh. Cài đặt có nút “Giảm hiệu ứng” và tốc độ ×2.

### Âm thanh

- Tiếng gầm riêng theo nhóm và theo kích cỡ: con giá 1 kêu the thé, con giá 5 gầm rung máy.
- Giọng đọc tiếng Việt xướng biệt danh khi khủng long xuất hiện và đọc lời kỹ năng khi chạm giữ.
- Nhạc nền rừng nguyên sinh, đổi nhịp nhanh hơn khi một bên còn 2 Trứng.
- Có nút tắt riêng cho nhạc, tiếng động và giọng đọc.

## 7. Giao diện và ngôn ngữ

Game chạy màn hình ngang, điều khiển bằng kéo thả và chạm. Mọi chữ, giọng đọc và hướng dẫn đều bằng tiếng Việt.

### Màn hình trận đấu

Bàn đấu 3D nằm giữa màn hình; tay bài 2D của người chơi xếp hình quạt ở cạnh dưới.

![Bản khung 0.1 của màn hình trận đấu](anh/ban-khung-0.1.png)

Phần của đối thủ ở nửa trên, phần của người chơi ở nửa dưới; nút “Xong lượt” luôn nằm bên tay phải.

### Thao tác

- Kéo lá bài từ tay thả vào một ô để đặt. Ô hợp lệ sáng lên khi bắt đầu kéo.
- Chạm vào khủng long của mình để tấn công. Game hiện trước kết quả: ngón cái xanh nếu thắng, dấu chấm than đỏ nếu thua.
- Chạm giữ một lá bài để phóng to và nghe đọc.
- Lá không đủ Thức ăn bị làm mờ. Trẻ không thể thực hiện nước đi sai luật.
- Nút “Xong lượt” nhấp nháy khi không còn hành động nào.
- Vùng chạm tối thiểu 48 điểm ảnh, chữ tối thiểu cỡ 16.

### Các màn hình

| Màn hình | Nội dung chính |
| --- | --- |
| Trang chủ | Chơi ngay, Đấu với bạn, Sổ tay Khủng long, Góc phụ huynh |
| Phát bài | Hoạt cảnh xào bài, phát 20 lá, lật 4 lá đầu tiên |
| Trận đấu | Bàn đấu 3D, tay bài, Trứng, Thức ăn, vòng tương khắc |
| Kết quả | Thắng thua, phần thưởng, khủng long mới ghi vào Sổ tay |
| Sổ tay Khủng long | Bộ sưu tập, mô hình 3D xoay được, thẻ kiến thức |
| Góc phụ huynh | Thời gian chơi, âm thanh, mức hiệu ứng, xóa dữ liệu; mở bằng một phép tính dành cho người lớn |

### Bảng thuật ngữ tiếng Việt

| Thuật ngữ trong game | Ý nghĩa | Thuật ngữ tương đương ở game thẻ bài khác |
| --- | --- | --- |
| Sức mạnh | Chỉ số chiến đấu duy nhất | Điểm tấn công |
| Thức ăn | Năng lượng để đặt bài | Năng lượng, mana |
| Trứng | Mạng của người chơi | Điểm gốc |
| Đường đấu | Một trong ba làn trên bàn | Làn |
| Bãi Hóa thạch | Nơi chứa lá đã dùng | Mộ bài |
| Hạ | Loại khủng long khỏi bàn | Tiêu diệt |
| Khắc chế | Thưởng +2 theo vòng tương khắc | Khắc hệ |

- Xưng hô với người chơi là “bạn”. Câu ngắn, không dùng từ mượn tiếng Anh.
- Phông chữ phải hiển thị đủ dấu tiếng Việt, nét tròn, dễ đọc với học sinh lớp 1.
- Toàn bộ lời thoại nằm trong một tệp ngôn ngữ riêng, để sau này thêm tiếng Anh không phải sửa mã.

### Hướng dẫn chơi

Ba ván tập ngắn do một nhân vật dẫn đường lồng tiếng Việt hướng dẫn, mỗi ván dạy một ý:

1. Đặt khủng long và tấn công làm vỡ Trứng.
2. Vòng tương khắc và thưởng +2.
3. Thức ăn và lá hỗ trợ.

Trẻ học bằng cách làm theo bàn tay chỉ dẫn, không phải đọc đoạn văn nào dài hơn một câu.

## 8. Chế độ chơi, máy đối thủ và tiến trình

Bản đầu tiên có ba chế độ chơi không cần mạng: Luyện tập, Đấu với máy và Hai người một máy. Phiêu lưu và đấu trực tuyến đến ở các giai đoạn sau.

| Chế độ | Mô tả | Giai đoạn |
| --- | --- | --- |
| Luyện tập | Ba ván hướng dẫn có nhân vật dẫn đường | Bản đầu tiên |
| Đấu với máy | Ba mức: Trứng Non (dễ), Thợ Săn (vừa), Bạo Chúa (khó) | Bản đầu tiên |
| Hai người một máy | Hai trẻ ngồi đối diện qua máy tính bảng; tay bài mỗi bên úp, chạm giữ để xem | Bản đầu tiên |
| Phiêu lưu | Bản đồ 5 vùng theo 5 nhóm, mỗi vùng 5 trận và một trận trùm có luật riêng | Mở rộng |
| Đấu trực tuyến với bạn | Vào phòng bằng mã do phụ huynh hoặc bạn bè chia sẻ; chỉ dùng biểu cảm có sẵn, không trò chuyện tự do | Mở rộng |

### Máy đối thủ

| Mức | Cách máy chơi | Mục tiêu trải nghiệm |
| --- | --- | --- |
| Trứng Non | Đặt bài hợp lệ ngẫu nhiên, thường bỏ lỡ tương khắc, không dùng lá Sự kiện | Trẻ mới chơi thắng khoảng 7 trên 10 ván |
| Thợ Săn | Chọn nước đi có lợi nhất ngay trong lượt | Thắng thua ngang nhau |
| Bạo Chúa | Tính trước một lượt của đối thủ, giữ lá hỗ trợ cho đúng lúc | Thử thách cho lớp 4–5 và phụ huynh |

Máy không bao giờ được xem bài trên tay người chơi. Máy “suy nghĩ” 1–2 giây trước mỗi nước để trẻ kịp theo dõi.

### Tiến trình và sưu tầm

- **Sổ tay Khủng long.** Mỗi trận thưởng mảnh hóa thạch. Đủ mảnh thì mở một loài mới trong Sổ tay và đưa loài đó vào kho bài phát ngẫu nhiên.
- **Mở khóa không làm mạnh hơn.** Hai bên trong một ván luôn được phát từ cùng một kho bài. Lá mới chỉ làm ván đấu đa dạng hơn.
- **Đố vui sau trận.** Một câu hỏi tùy chọn về loài vừa gặp; trả lời đúng được thêm mảnh hóa thạch.
- **Trang trí.** Mặt sau lá bài, sân đấu và khung tên mở dần theo số trận đã chơi.
- **Không gây nghiện.** Không có chuỗi đăng nhập hằng ngày, không phần thưởng hết hạn, không bảng xếp hạng công khai.

## 9. An toàn cho trẻ, pháp lý và kinh doanh

Bản đầu tiên chạy không cần mạng, không tài khoản, không thu thập dữ liệu cá nhân và không dùng yếu tố nào của phim Jurassic World. Bốn lựa chọn này loại bỏ phần lớn rủi ro pháp lý trước khi phát hành.

### Bản quyền và nhãn hiệu

| Yếu tố | Cách xử lý trong game | Rủi ro nếu làm khác |
| --- | --- | --- |
| Tên loài và hình dáng khủng long | Dùng tên khoa học và đặc điểm theo tài liệu cổ sinh vật học; tạo hình tự vẽ | Thấp |
| Thương hiệu Jurassic World, Jurassic Park | Không dùng tên, logo, kiểu chữ, nhạc, cảnh phim; không quảng cáo là “theo Jurassic World” | Cao |
| Sinh vật hư cấu của phim | Không dùng loài lai của phim (Indominus rex, Indoraptor), cá thể có tên riêng (Blue, Rexy) hay tạo hình đặc trưng của phim | Cao |
| Yu-Gi-Oh! | Chỉ kế thừa ý tưởng chung của thể loại; tên gọi, thuật ngữ, bố cục lá bài đều làm mới | Trung bình |
| Tranh, mô hình 3D, âm thanh mua ngoài hoặc tạo bằng AI | Chỉ dùng tài nguyên có giấy phép thương mại bằng văn bản; lưu hồ sơ nguồn gốc từng tài nguyên | Trung bình |

Tên chính thức của game cần được tra cứu và nộp đơn đăng ký nhãn hiệu trước khi công bố.

### Quy định về trò chơi điện tử trên mạng

Nghị định 147/2024/NĐ-CP đang điều chỉnh việc phát hành. Bộ Văn hóa, Thể thao và Du lịch lấy ý kiến dự thảo sửa đổi từ giữa năm 2026; tình trạng ban hành cần kiểm tra lại khi lập hồ sơ.

| Nội dung | Quy định | Hệ quả thiết kế |
| --- | --- | --- |
| [Phân loại theo cách cung cấp](https://luatvietnam.vn/linh-vuc-khac/kinh-doanh-tro-choi-dien-tu-tren-mang-883-100134-article.html) | G1 là trò chơi nhiều người tương tác đồng thời qua máy chủ của doanh nghiệp. G4 là trò chơi tải về, không tương tác với người chơi khác hay máy chủ. G1 cần Giấy phép và Quyết định phát hành; G2, G3, G4 cần Giấy chứng nhận và Giấy xác nhận thông báo phát hành | Bản đầu tiên không có máy chủ và không đấu trực tuyến, nhắm nhóm thủ tục nhẹ. Đấu trực tuyến qua máy chủ sẽ đưa game sang G1 |
| [Phân loại độ tuổi](https://luatvietnam.vn/tin-van-ban-moi/tro-choi-dien-tu-tren-mang-duoc-phan-loai-theo-4-do-tuoi-tu-25-12-2024-186-99866-article.html) | Bốn mức 00+, 12+, 16+, 18+. Mức 00+ là trò chơi dạng hoạt hình, không đối kháng bằng vũ khí, không có hình ảnh hay âm thanh ma quái, kinh dị, bạo lực. Kết quả phân loại hiển thị liên tục trên màn hình | Nhắm mức 00+: không vũ khí, không máu, khủng long thua thì hóa đá. Chừa sẵn chỗ cho nhãn độ tuổi ở góc màn hình |
| [Thời gian chơi](https://lsvn.vn/du-kien-gioi-han-thoi-gian-choi-game-trong-ngay-voi-tre-em-a176381.html) | Người dưới 18 tuổi chơi tối đa 60 phút mỗi trò và 180 phút mỗi ngày. Dự thảo sửa đổi đề xuất người dưới 16 tuổi chơi tối đa 60 phút mỗi ngày và cha mẹ đăng ký tài khoản | Có sẵn bộ đếm thời gian, lời nhắc nghỉ và khóa theo giới hạn phụ huynh đặt |

Mức rủi ro: trung bình. Điểm dễ vướng nhất là cách cơ quan thẩm định đánh giá cảnh khủng long đánh nhau theo tiêu chí “bạo lực” của mức 00+.

### Dữ liệu cá nhân của trẻ em

Luật Bảo vệ dữ liệu cá nhân 2025 có hiệu lực từ 01/01/2026. [Điều 24](https://lsvn.vn/cong-bo-du-lieu-ca-nhan-cua-tre-tu-07-tuoi-phai-duoc-nguoi-dai-dien-dong-y-a167752.html) giao người đại diện theo pháp luật thực hiện quyền của chủ thể dữ liệu thay cho trẻ.

- Bản đầu tiên không có tài khoản. Tiến trình lưu ngay trên máy.
- Game không thu tên thật, ảnh, giọng nói hay vị trí.
- Không có quảng cáo theo hành vi và không gắn công cụ theo dõi của bên thứ ba.
- Khi thêm đấu trực tuyến, tài khoản do phụ huynh tạo và Góc phụ huynh có nút xóa toàn bộ dữ liệu.

Mức rủi ro: thấp ở bản đầu tiên, trung bình khi có tài khoản.

### Mô hình kinh doanh

Đề xuất tải miễn phí và mua một lần để mở toàn bộ nội dung.

| Phương án | Cách thu | Điểm mạnh | Điểm yếu |
| --- | --- | --- | --- |
| Miễn phí, mua một lần mở khóa (đề xuất) | Chơi thử Luyện tập và mức Trứng Non; trả một lần để mở mọi chế độ | Dễ thử, phụ huynh yên tâm | Doanh thu trên mỗi người chơi thấp |
| Trả phí khi tải | Trả một lần trước khi tải | Đơn giản nhất | Khó có lượt tải khi chưa ai biết game |
| Miễn phí có quảng cáo | Quảng cáo giữa các ván | Nhiều lượt tải | Quảng cáo cho trẻ em bị siết chặt; trải nghiệm kém |
| Bộ bài in giấy | Bán bộ 42 lá in thật, quét mã để xem khủng long 3D | Thành quà tặng, chơi được không cần máy | Chi phí in và phân phối |

- Không bán hộp quà ngẫu nhiên, không tiền ảo, không bán lá bài mạnh hơn.
- Mọi giao dịch nằm sau Góc phụ huynh.
- Chính sách dành cho ứng dụng trẻ em của kho Apple và Google cần đối chiếu bản hiện hành trước khi nộp.

Mục này là định hướng thiết kế và cần được rà soát trên văn bản hiện hành trước khi phát hành.

## 10. Công nghệ và kiến trúc

Đề xuất làm bản web trước bằng TypeScript và thư viện 3D Three.js, sau đó đóng gói thành ứng dụng điện thoại. Lựa chọn này giả định đội phát triển 1–2 người, lập trình cùng trợ lý AI.

| Phương án | Điểm mạnh | Điểm yếu | Hợp khi |
| --- | --- | --- | --- |
| Web: TypeScript, Three.js, đóng gói bằng Capacitor (đề xuất) | Toàn bộ dự án là mã văn bản nên trợ lý AI viết và sửa được hết. Gửi một đường liên kết là trẻ chơi thử được ngay | Hiệu năng 3D thấp hơn ứng dụng gốc; phải tự dựng công cụ xem chuyển động | Đội nhỏ, cần chơi thử sớm và thường xuyên |
| Unity, ngôn ngữ C# | Công cụ 3D, chuyển động và hiệu ứng đầy đủ; xuất bản iOS và Android quen thuộc | Nhiều thao tác phải làm tay trong trình biên tập; dự án nặng | Có người chuyên làm 3D trong đội |
| Godot, ngôn ngữ GDScript | Miễn phí, mã nguồn mở, nhẹ, làm được cả 2D và 3D | Kho tài nguyên và cộng đồng nhỏ hơn Unity | Muốn công cụ nhẹ và không phụ thuộc giấy phép |

### Kiến trúc

Luật chơi tách hẳn khỏi hình ảnh: bộ luật chỉ nhận hành động và phát ra sự kiện, lớp trình diễn đọc sự kiện để chạy hoạt cảnh.

```mermaid
flowchart LR
  P[Người chơi, máy đối thủ] -- hành động --> R[Bộ luật<br/>src/rules]
  D[Dữ liệu lá bài<br/>data/cards.json] --> R
  S[Mô phỏng tự động<br/>tools/sim.ts] --> R
  R --> E[Hàng đợi sự kiện<br/>GameEvent]
  E --> V[Lớp trình diễn<br/>src/ui, src/stage, src/story]
```

Người chơi, máy đối thủ và bộ mô phỏng cùng gửi hành động vào một bộ luật, nên ván thử tự động dùng đúng luật của ván thật.

- **Chạy luật không cần đồ họa.** Máy tự đấu hàng nghìn ván trong vài giây để kiểm tra lỗi và cân bằng.
- **Hoạt cảnh không chặn luật.** Bỏ qua hay tăng tốc hoạt cảnh không đổi kết quả ván đấu.
- **Xào bài theo hạt giống.** Mỗi ván lưu một số hạt giống ngẫu nhiên để tái hiện đúng ván đó khi gỡ lỗi.
- **Lá bài là dữ liệu.** Thêm lá mới bằng cách thêm một mục dữ liệu, không sửa mã luật.

### Mẫu dữ liệu một lá bài

```json
{
  "ma": "bao_chua",
  "loai": "khung_long",
  "bietDanh": "Bạo Chúa",
  "tenKhoaHoc": "Tyrannosaurus rex",
  "nhom": "san_moi",
  "gia": 5,
  "sucManh": 9,
  "kyNang": {
    "ten": "Tiếng gầm",
    "khi": "xuat_hien",
    "tacDung": "giam_suc_manh",
    "mucTieu": "doi_dien",
    "giaTri": 2,
    "thoiHan": "het_luot"
  },
  "boXuong": "hai_chan",
  "moHinh": "bao_chua.glb",
  "tranh": "bao_chua.webp"
}
```

> Mẫu trên chỉ minh họa ý tưởng. Khuôn dữ liệu chính thức của kho mã nằm ở `src/rules/types.ts` và `data/cards.json`; xem `docs/HOP_DONG.md`.

### Tài nguyên hình ảnh

- Mô hình 3D lưu ở định dạng glTF, chỉ tải khi khủng long sắp xuất hiện để game mở nhanh.
- Ba nguồn mô hình: mua gói có sẵn, thuê họa sĩ, hoặc tạo bằng công cụ AI rồi chỉnh tay. Cả ba đều phải khớp 5 bộ xương chung.
- Tranh 2D vẽ theo một bản mô tả phong cách thống nhất: góc nhìn, bảng màu từng nhóm, nét viền.
- Tiến trình lưu cục bộ trên máy; bản đầu tiên không có máy chủ.

## 11. Lộ trình, kiểm thử và rủi ro

Lộ trình có năm giai đoạn, ước tính 6–8 tháng với đội 1–2 người. Mỗi giai đoạn chỉ bắt đầu khi giai đoạn trước qua được cổng kiểm tra.

| Giai đoạn | Thời lượng ước tính | Cổng kiểm tra để sang giai đoạn sau |
| --- | --- | --- |
| 1. Bản giấy | 2 tuần | Trẻ lớp 3 tự chơi sau 5 phút hướng dẫn |
| 2. Bản mẫu 2D | 4–6 tuần | Ván dài 6–8 phút, trẻ muốn chơi lại |
| 3. Lát cắt 3D | 6–8 tuần | 30 khung hình mỗi giây trên máy tầm trung |
| 4. Bản đầy đủ | 8–12 tuần | 20 trẻ chơi thử xong, đã rà soát pháp lý |
| 5. Phát hành | 4 tuần | |

Mô hình 3D là phần tốn kém nhất và chỉ bắt đầu ở giai đoạn 3, sau khi luật chơi đã được trẻ kiểm chứng hai lần.

| Giai đoạn | Việc làm chính |
| --- | --- |
| 1. Bản giấy | In 42 lá bài trên giấy, chơi thử với 5–10 trẻ, sửa luật và con số |
| 2. Bản mẫu 2D | Bộ luật, giao diện 2D, máy mức Trứng Non, 15 khủng long và 6 lá hỗ trợ |
| 3. Lát cắt 3D | 5 bộ xương, 5 khủng long 3D (mỗi nhóm một con), hoạt cảnh đặt bài, tấn công, hóa thạch |
| 4. Bản đầy đủ | Đủ 30 khủng long và 12 lá hỗ trợ, ba mức máy, hướng dẫn, Sổ tay, Hai người một máy, lồng tiếng |
| 5. Phát hành | Hồ sơ phát hành, đưa lên kho ứng dụng, theo dõi lỗi; sau đó làm Phiêu lưu và bộ mở rộng |

### Kiểm thử với trẻ

- Quan sát trẻ tự chơi, không giải thích thêm ngoài những gì game đã hướng dẫn.
- Đo thời gian từ lúc mở game đến lúc trẻ tự đi được một lượt đúng luật. Mục tiêu dưới 3 phút.
- Đo thời lượng ván. Mục tiêu 6–8 phút.
- Đếm số lần trẻ phải hỏi người lớn trong một ván. Mục tiêu không quá 1 lần.
- Hỏi trẻ muốn chơi tiếp không và nhớ tên con nào. Đây là thước đo sức hút của phần 3D.

### Kiểm thử tự động

- Máy tự đấu 10.000 ván sau mỗi lần đổi con số.
- Tỷ lệ thắng của người đi trước nằm trong khoảng 48–52%.
- Không nhóm nào có tỷ lệ thắng lệch quá 5 điểm phần trăm so với các nhóm còn lại.
- Không lá bài nào xuất hiện trong hơn 60% số ván thắng.

### Rủi ro

| Rủi ro | Khả năng | Tác động | Cách giảm |
| --- | --- | --- | --- |
| Làm 30 mô hình 3D tốn thời gian và tiền hơn dự tính | Cao | Cao | Dùng chung 5 bộ xương, kiểu ít đa giác, làm 5 con trước ở giai đoạn 3 rồi mới quyết định ngân sách |
| Luật vẫn khó với lớp 1–2 | Trung bình | Cao | Thử bản giấy sớm; có chế độ Khủng Long Con |
| Hoạt cảnh 3D giật trên máy yếu | Trung bình | Trung bình | Giới hạn tam giác, nút Giảm hiệu ứng, tải mô hình khi cần |
| Mất cân bằng giữa các nhóm hoặc lợi thế đi trước | Trung bình | Trung bình | Máy tự đấu hàng loạt, chỉnh bảng con số ở mục 2 |
| Hoạt cảnh lặp lại làm ván đấu chậm, trẻ chán | Trung bình | Trung bình | Chạm để bỏ qua, tốc độ ×2, rút ngắn hoạt cảnh từ lần thứ hai trong ván |
| Vướng bản quyền, thủ tục phát hành hoặc dữ liệu trẻ em | Thấp | Cao | Theo các lựa chọn ở mục 9, rà soát pháp lý trước giai đoạn 5 |

## 12. Các điểm cần quyết định

Tám lựa chọn dưới đây đang dùng giá trị đề xuất; đổi lựa chọn nào thì các mục liên quan cần cập nhật theo.

- [ ] **Số lá mỗi bộ bài.** Đề bài để trống con số này. Đề xuất 20 lá (14 khủng long, 6 hỗ trợ), thử trong khoảng 16–24 ở bản giấy.
- [ ] **Số nhóm tương khắc.** Đề xuất 5 nhóm theo một vòng. Phương án dễ hơn là 3 nhóm trên cạn (Săn Mồi, Cổ Dài, Giáp Sừng) ở bản đầu.
- [ ] **Bò sát bay và bò sát biển.** Đề xuất đưa vào game và ghi chú khoa học trong Sổ tay.
- [ ] **Tên chính thức.** “Đấu Trường Khủng Long” là tên tạm, chưa tra cứu nhãn hiệu.
- [ ] **Nền tảng và công nghệ.** Đề xuất bản web trước. Chọn Unity nếu đội có người chuyên 3D.
- [ ] **Nguồn mô hình 3D.** Mua gói có sẵn, thuê họa sĩ, hay tạo bằng AI. Quyết định sau khi làm xong 5 con ở giai đoạn 3.
- [ ] **Mô hình kinh doanh.** Đề xuất miễn phí và mua một lần mở khóa.
- [ ] **Đấu trực tuyến.** Có làm hay không và làm khi nào; tính năng này kéo theo máy chủ, tài khoản và thủ tục phát hành nặng hơn.

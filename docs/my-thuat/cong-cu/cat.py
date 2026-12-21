# Cắt phần tranh khỏi các lá bài do chủ dự án cung cấp. Chạy: python3 -I cat.py <thư mục vào> <thư mục ra>
import sys, json, cv2, numpy as np
src, out = sys.argv[1], sys.argv[2]
A = (45, 440, 975, 1138)
BOX = (640, 395, 952, 583)
jobs = json.load(open(sys.argv[3]))
tiles = []
for j in jobs:
    im = cv2.imread(f"{src}/{j['tep']}-image.png")
    for (x0, y0, x1, y1) in j.get('xoa', []):
        mask = np.zeros(im.shape[:2], np.uint8); mask[y0:y1, x0:x1] = 255
        im = cv2.inpaint(im, mask, 9, cv2.INPAINT_TELEA)
    x0, y0, x1, y1 = j['cat']
    c = im[y0:y1, x0:x1]
    w = j.get('rong', 640); h = round(c.shape[0] * w / c.shape[1])
    c = cv2.resize(c, (w, h), interpolation=cv2.INTER_AREA)
    cv2.imwrite(f"{out}/{j['ten']}.webp", c, [cv2.IMWRITE_WEBP_QUALITY, 82])
    t = cv2.resize(c, (320, round(h * 320 / w)), interpolation=cv2.INTER_AREA)
    pad = np.zeros((400, 320, 3), np.uint8); pad[:min(400, t.shape[0])] = t[:400]
    cv2.putText(pad, j['ten'], (6, 392), cv2.FONT_HERSHEY_SIMPLEX, 0.6, (255, 255, 255), 2)
    tiles.append(pad)
rows = [np.hstack(tiles[i:i + 4] + [np.zeros((400, 320, 3), np.uint8)] * (4 - len(tiles[i:i + 4]))) for i in range(0, len(tiles), 4)]
cv2.imwrite(f"{out}/_xem.jpg", np.vstack(rows), [cv2.IMWRITE_JPEG_QUALITY, 80])

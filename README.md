# Cùng Minh Cương Tiến Tới Đại Dương

Mini game *Cướp Biển Giữ Táo* cho sự kiện **Cùng Minh Cương Tiến Tới Đại Dương**.

Mini game bắn mòng biển: thuyền chở một giỏ táo đi qua hết đảo này tới đảo khác,
mòng biển lao xuống cướp táo, hết táo là hết lượt. Càng đi xa càng khó.

Một file `index.html` gồm **trang chủ + form đăng ký + game + bảng xếp hạng**.
Backend nhỏ trên Vercel (`/api`) ghi tên, số Zalo và điểm ra **Google Sheets**
qua một Google Apps Script.

## Luật chơi

| | |
|---|---|
| Giỏ táo | Bắt đầu 8 quả, tối đa 12. Mỗi con mòng đáp xuống khoang = mất 1 quả. Hết táo là hết lượt. |
| Mòng trắng | 10 điểm |
| Mòng béo | 25 điểm, chịu 2 phát |
| Mòng vàng | 50 điểm **và trả lại 1 quả táo** |
| Mòng cướp (xám, từ đảo 3) | 20 điểm, lao thẳng xuống khoang ngay khi xuất hiện |
| Combo | Bắn trúng liên tiếp nhân điểm tới ×5; một phát rơi xuống biển là về ×1 |
| Qua một đảo (45 giây) | +3 táo, +150 × số đảo điểm, rồi mòng nhanh hơn và đông hơn |
| Từ đảo ~3,5 | Bắt đầu có bão: trời tối, sóng lớn, mưa |
| Tới Đảo Kho Báu | Mở rương, **+1.000 điểm**, rồi chọn dừng lưu điểm hoặc đi tiếp vòng mới |

## Hải trình — 4 chặng

| # | Đảo | Trong game |
|---|---|---|
| 1 | **Đảo Thiên Đường** | bãi cát sáng, hàng dừa, hoa đỏ |
| 2 | **Vùng Đất Câm Lặng** | đá xám, cây khô, không một bóng người |
| 3 | **Vùng Nói Dối** | biển chỉ đường xiêu vẹo: "TRÁI" lại chỉ sang phải |
| 4 | **Đảo Kho Báu** | rương kho báu, vàng và ngọc trai — đích đến |

Hết 4 chặng là vòng 1 xong. Đi tiếp thì quay lại Đảo Thiên Đường ở **vòng 2**,
độ khó tiếp tục tăng chứ không reset. **Game dừng ở vòng 3** — tổng cộng 12 chặng,
khoảng 9 phút nếu đi trọn.

### Vòng 2 — đêm bão và chim đen

Từ vòng 2 khung cảnh đổi hẳn, trời tối dần trong khoảng 2 giây:

- **Đêm**: trời chuyển xanh đen, mặt trời mờ đi và **mặt trăng** hiện lên đúng chỗ đó,
  có sao nhấp nháy, mây xám, mặt nước sẫm lại, vệt lấp lánh đổi sang ánh trăng.
- **Gió bão**: mưa nặng hạt hơn, sóng lớn hơn, thuyền lắc mạnh hơn, và **gió thổi lệch
  đường đạn** theo hai nhịp giật lệch nhau nên không lần nào giống lần nào.
  Đường ngắm chấm chấm **có tính cả gió**, nên vẫn ngắm chuẩn được — chỉ là phải nhìn
  đường ngắm chứ không bắn theo thói quen.
- **Chim đen**: khoảng 18% số con sinh ra là chim đen — thân đen, mắt đỏ, to hơn mòng
  thường một chút. Nó **bay thẳng ngang, không bao giờ bổ nhào xuống cướp táo**, nên
  để yên là vô hại. **Bắn trúng là mất 40 điểm và mất combo** (điểm không xuống dưới 0).
  Dấu hiệu nhận biết: con nào không chúi xuống thuyền thì đừng bắn.

Bot thử nghiệm: bắn bừa cả chim đen được 11.470 điểm, dừng ở đảo 5; biết tránh chim đen
được 14.260 điểm, đi tới đảo 6. Lưu ý là ngay cả bot biết tránh vẫn lỡ bắn trúng 12 con
do trời đông chim — đạn bay xuyên qua là dính, nên đây là rủi ro thật chứ không chỉ là
chuyện ngắm cẩn thận.

### Vòng 3 — về đích

Vòng 3 là vòng cuối. Cập Đảo Kho Báu lần thứ ba là **kết thúc hẳn**, không hỏi đi tiếp nữa.
Màn kết chạy khoảng 5 giây trước khi hiện bảng tổng kết:

1. Mòng biển và đạn biến mất, hành trình dừng lại.
2. **Trời quang mây tạnh** trong ~2 giây: đêm lùi về ngày, mưa và bão tắt hẳn
   (`clear` kéo `gloom` về 0), mặt trăng nhường chỗ cho mặt trời.
3. **Kho báu hiện ra giữa màn** — ảnh vỏ sò ngọc trai với quả táo (`treasure.webp`),
   nổi bồng bềnh, có quầng sáng, 12 tia sáng xoay chậm và 16 hạt lấp lánh nhấp nháy quanh vỏ.
4. Bảng tổng kết: tổng điểm, táo còn lại, độ chính xác, số mòng hạ được —
   rồi tới phần chọn ảnh nếu lọt top 3.

Cột *Kết thúc* trong sheet ghi **"Hoàn thành 3 vòng"** cho lượt về đích, phân biệt với
*Tới Đảo Kho Báu* (tự dừng ở vòng 1 hoặc 2), *Tự dừng* và *Hết táo*.

> Thực tế rất ít người thấy được màn này: bot bắn chuẩn ~46% chỉ đi tới đảo 5–6, tức là
> giữa vòng 2. Nếu muốn nhiều khách xem được màn kết, hạ `MAX_VONG` xuống 2, hoặc giảm
> nhịp tăng độ khó trong `Dif()`.

Chơi tới khi hết táo, hoặc bấm tạm dừng rồi **Kết thúc lượt** để lưu điểm.

## Điều khiển

- **Điện thoại**: kéo ngón tay để ngắm (đường chấm hiện trước đường đạn), **nhấc tay** là bắn.
- **Máy tính**: di chuột để ngắm, giữ chuột hoặc `SPACE` để bắn. `P`/`Esc` tạm dừng, `M` tắt tiếng.
- Ba nút góc phải: tạm dừng · âm thanh · toàn màn hình.

Game tự co giãn kín màn hình ở mọi kích thước, cả dọc và ngang. Nằm ngang chơi dễ hơn.

## Cấu trúc

```
index.html              trang chủ + đăng ký + game + bảng xếp hạng (một file)
mast.webp               cột buồm + cờ PMC (ảnh thật)
pirate.webp             nhân vật Minh Cương, đã tách nền
ribbon.webp             ruy băng "Phùng Minh Cương's Ship"
wanted.webp             khung WANTED cho top 3 (ô trong đã đục trong)
treasure.webp           vỏ sò ngọc trai + táo, hiện ở màn kết vòng 3
bg-wide.jpg             phông nền trang chủ — 3 tấm backdrop ghép ngang (4,57 × 3 m)
bg-tall.jpg             phông nền cho màn hình dọc — cắt quanh tấm giữa
title.png               typo tiêu đề sự kiện, nền trong suốt
api/_lib.js             helper chung: validate, rate limit, băm IP, chặn formula injection, ký token
api/register.js         POST /api/register    — lưu tên + số Zalo, trả token
api/score.js            POST /api/score       — lưu kết quả một lượt
api/leaderboard.js      GET  /api/leaderboard — top điểm, số điện thoại đã bị che
api/photo.js            POST /api/photo       — ảnh đại diện của người lọt top 3
api/health.js           GET  /api/health      — kiểm tra đã nối Google Sheets chưa
gas/Code.gs             Google Apps Script (dán vào Sheet)
tests/api.test.js       13 test API với Apps Script giả
tests/dev-server.js     chạy local như Vercel
vercel.json             cache header
```

## Biến môi trường (Vercel > Settings > Environment Variables)

| Biến | Bắt buộc | Ý nghĩa |
|---|---|---|
| `GAS_URL` | có | URL `/exec` của Apps Script web app |
| `GAS_SECRET` | có | Trùng script property `SECRET` trong Apps Script |
| `PLAYER_SECRET` | không | Khoá ký token người chơi (thiếu thì dùng `GAS_SECRET`) |
| `IP_SALT` | không | Muối để băm IP trong sheet |

Thiếu `GAS_URL`/`GAS_SECRET`: game vẫn chơi được bình thường, điểm lưu trong máy người chơi
(`localStorage`) và bảng xếp hạng chỉ hiện điểm của máy đó.

## Cài Google Sheets (một lần)

1. Tạo Google Sheet mới → **Tiện ích mở rộng › Apps Script** → dán `gas/Code.gs`.
2. **Cài đặt dự án › Thuộc tính tập lệnh**: thêm `SECRET` = chuỗi ngẫu nhiên dài.
3. Chạy hàm `setup()` một lần trong editor để tạo hai tab và cấp quyền.
4. **Triển khai › Bản triển khai mới › Ứng dụng web**: Thực thi với tư cách *Tôi*,
   Ai có quyền truy cập *Bất kỳ ai*. Chép URL `/exec`.
5. Vercel: đặt `GAS_URL`, `GAS_SECRET` → Redeploy. Mở `/api/health` phải thấy `"sheets":true`.

Hai tab được tạo:

- **NguoiChoi** — Thời gian · Họ tên · SĐT Zalo · Link Zalo · Đồng ý liên hệ · IP (băm) · Trình duyệt
- **Anh** — Thời gian · Họ tên · SĐT Zalo · Ảnh · Xác thực · IP (băm)
- **DiemSo** — Thời gian · Họ tên · SĐT Zalo · Điểm · Táo còn · Đảo đã qua · Số giây ·
  Độ chính xác · Combo · Mòng hạ · Kết thúc · Cảnh báo · Xác thực · IP (băm)

Cột **Kết thúc** nhận ba giá trị: *Hết táo*, *Tự dừng*, *Tới Đảo Kho Báu*.

Cột **Link Zalo** là `https://zalo.me/<số>` — bấm vào là mở cửa sổ chat Zalo với người đó.

## Chạy local & test

```
node tests/api.test.js        # 13 test API
node tests/dev-server.js      # http://localhost:5173, in ra các dòng sẽ ghi vào sheet
```

## Khớp với booth — dùng ảnh thật

Bốn hình in của booth được đưa thẳng vào game, không vẽ lại:

| File | Nguồn | Dùng ở đâu |
|---|---|---|
| `mast.webp` | Sail Pole 1,05×2m | cột buồm + buồm + cờ PMC trên thuyền |
| `pirate.webp` | ảnh chụp Minh Cương, đã tách nền | nhân vật đứng trên khoang |
| `ribbon.webp` | Title Ribbon 240×60cm | mở màn mỗi lượt chơi, và trên trang chủ |

Ảnh lưu dạng **WebP** (tổng 134 KB — bản PNG tương đương nặng hơn 800 KB) và **nạp trễ**
0,5 giây sau khi trang chủ hiện xong, nên vào trang không phải chờ ảnh.
Nếu ảnh chưa tải kịp, game vẫn vẽ bằng hình vector cũ chứ không để trống chỗ.

Muốn đổi ảnh: thay file `.webp` cùng tên, không cần sửa code.

Phần còn lại vẫn vẽ bằng canvas nhưng đã chỉnh cho hợp với ảnh thật:

- Thân thuyền có **vân gỗ**, mép trên bắt sáng, lòng thuyền tối dần, có **bóng đổ** xuống nước.
- Mặt nước có **vệt nắng lấp lánh** kéo từ chân trời xuống dưới mặt trời.
- **Vỏ sò ngọc trai mở, táo nằm bên trong** — đúng prop vỏ sò 85×75cm; số táo trong vỏ
  chính là số mạng còn lại.
- **Bánh lái gỗ** ở đuôi thuyền.
- **Bảng gỗ** báo tên đảo mỗi khi cập bến, cùng kiểu biển chỉ đường ở booth.

## Hình nền & typo

Phông nền trang chủ lấy từ ba tấm backdrop in của sự kiện (`Tấm trái 1.285×3m`,
`Tấm giữa 2×3m`, `Tấm phải 1.285×3m`), ghép ngang thành một ảnh 4,57 × 3 m rồi xuất ra web:

- `bg-wide.jpg` (1900 px) — dùng khi màn hình ngang hơn vuông.
- `bg-tall.jpg` (1000 px) — cắt quanh tấm giữa, dùng khi màn hình dọc (`max-aspect-ratio: 1/1`).

Cả hai đặt ở `#bg` (`position:fixed`, `background-size:cover`) nên không bị giật khi cuộn trên
điện thoại, khác với `background-attachment:fixed`.

`title.png` là typo tiêu đề đã tách nền: nền trắng được chuyển thành trong suốt theo độ sáng
(giữ nguyên viền mềm), màu chữ giữ đúng `#53382d`. Ảnh lưu dạng PNG bảng màu 8-bit — mọi ô
bảng màu cùng một màu, chỉ khác độ trong — nên chỉ còn **80 KB** thay vì 331 KB của RGBA.

Muốn đổi phông nền: thay hai file `.jpg` (giữ nguyên tên), không cần sửa code.
Muốn đổi typo: thay `title.png` bằng PNG nền trong suốt, chiều rộng ~1100 px.

## Top 3 và ảnh đại diện

Ba hạng đầu hiện trong **khung WANTED** ở trang chủ (file `wanted.webp`, ô trong
đã đục trong sẵn; CSS đặt ảnh vào đúng ô: trái 12,83% · trên 24,24% · rộng 75,86% · cao 63,42%).
Hạng 4 trở đi nằm ở bảng bên dưới.

Chơi xong, nếu điểm lọt top 3 thì bảng kết thúc lượt hiện thêm hai lựa chọn:

- **Chụp ảnh** — mở `<input type="file" capture="user">`, trên điện thoại là mở thẳng
  camera trước, trên máy tính là hộp chọn ảnh. Ảnh được thu về 260×304 (đúng tỉ lệ ô
  khung) và nén xuống dưới 45.000 ký tự base64 để lọt vừa một ô Google Sheets.
  Người chơi xem thử trong khung rồi mới bấm lưu.
- **Dùng hình bóng mặc định** — chèn hình bóng đen (SVG vẽ sẵn trong trang, không tốn file).

Ảnh lưu ở tab **Anh** (Thời gian · Họ tên · SĐT Zalo · Ảnh · Xác thực · IP băm), mỗi lần
chọn ghi một dòng mới, bảng xếp hạng lấy dòng mới nhất theo số điện thoại.
API chỉ trả ảnh cho **3 hạng đầu** và chỉ nhận `data:image/(jpeg|png|webp)` — data URL
kiểu khác hoặc SVG đều bị loại ở cả máy chủ lẫn trình duyệt.

> **Lưu ý về quyền riêng tư:** ảnh này **công khai** — ai mở link trang chủ cũng xem được.
> Màn hình chọn ảnh có nói rõ điều đó trước khi người chơi bấm chụp. Muốn gỡ ảnh của ai,
> xoá dòng của họ ở tab `Anh` (trong vòng 2 phút cache sẽ tự hết hạn).
> Người chơi có thể chọn ảnh bất kỳ trong máy chứ không bắt buộc là ảnh chụp tại chỗ,
> nên nếu có giải thưởng thì nên có người trực kiểm ảnh.

## Dữ liệu cá nhân — cần biết

- Sheet chứa **tên và số điện thoại thật**. Đừng bật chia sẻ công khai cho Sheet này,
  và chỉ cấp quyền xem cho người trong ban tổ chức.
- Bảng xếp hạng **không bao giờ** nhận số đầy đủ: máy chủ che thành `0912•••678` trước khi trả về.
  Trình duyệt người chơi khác không có cách nào lấy số của nhau.
- IP được băm (SHA-256 + muối), không lưu thô — chỉ dùng để phát hiện spam.
- Form có ô đồng ý, bắt buộc tích mới vào được game. Nếu sau này có người xin xoá dữ liệu,
  xoá dòng của họ ở cả hai tab.

## Về Zalo

Số điện thoại chỉ được **lưu lại để ban tổ chức chủ động nhắn Zalo**. Trang web
không đăng nhập Zalo của người chơi, không gửi tin tự động, và **không xác minh được**
số đó có thật đang dùng Zalo hay không — ai cũng có thể nhập số bất kỳ.
Nếu cần chắc chắn, hãy nhắn Zalo cho người thắng trước khi trao giải.

## Rủi ro đã biết

- Điểm do máy người chơi gửi lên nên **không thể tin tuyệt đối**. API có token ký HMAC
  (cột *Xác thực*) và cảnh báo điểm vô lý (cột *Cảnh báo*), nhưng người biết kỹ thuật vẫn
  có thể gửi điểm giả. Giải thưởng lớn thì nên xem lại cột *Cảnh báo* và *Xác thực*,
  hoặc yêu cầu người thắng chơi lại trước mặt / quay video.
- `/api/*` công khai: có validate + rate limit theo IP (best effort, mỗi instance Vercel riêng).
- Apps Script tài khoản thường: ~30 lượt chạy đồng thời. Bảng xếp hạng được cache 60 giây.
- Một người chơi nhiều lượt thì bảng xếp hạng lấy **điểm cao nhất** theo số điện thoại.

# dongquan.net

Website học tiếng Anh của **Nguyễn Viết Đông Quân**.

Site tĩnh (HTML/CSS/JS thuần), host trên **GitHub Pages**, domain `dongquan.net` quản lý qua **Cloudflare** (đã cấu hình DNS — record A + CNAME xong).

## Việc cần làm để chạy được toàn bộ (checklist)

### 1. Đưa code lên GitHub
```bash
# Trong thư mục dongquan-net này:
git init
git add .
git commit -m "Init dongquan.net"
git branch -M main
git remote add origin https://github.com/nvphuong27/dongquan-net.git
git push -u origin main
```

### 2. Bật GitHub Pages
- Vào repo trên GitHub → **Settings → Pages**
- Source: chọn branch `main`, folder `/ (root)`
- Chờ vài phút, GitHub sẽ tự nhận diện file `CNAME` (đã có sẵn, chứa `dongquan.net`)
- Sau khi DNS check thành công → tick **Enforce HTTPS**

### 3. Setup Firebase (bắt buộc để module "Bài tập KMH" hoạt động)
1. Vào https://console.firebase.google.com → tạo project mới (miễn phí)
2. Bật **Firestore Database** (chọn location `asia-southeast1` cho gần VN)
3. Vào **Project settings → General → Your apps** → thêm Web app → copy config
4. Mở file `assets/js/firebase-config.js` trong repo, dán config thật vào (thay các giá trị `DIEN_...`)
5. Vào tab **Rules** của Firestore, dán:
   ```
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /kmh_weeks/{weekId} {
         allow read, write: if true;
       }
     }
   }
   ```
6. Commit + push lại file `firebase-config.js` đã điền config
7. Mở `dongquan.net/kmh/` → bấm "Thêm tuần mới" để test

> ⚠️ Rule ở trên cho phép **ai có link cũng ghi được dữ liệu** (vì site không có đăng nhập, theo đúng yêu cầu ban đầu là để công khai). Phù hợp cho quy mô gia đình/cá nhân, nhưng không nên chia sẻ link rộng rãi nếu không muốn người lạ sửa dữ liệu.

### 3b. Thêm bài tập dài hạn (tab "Long-term Assignment")

Tab này **không dùng Firebase** — file PDF được lưu thẳng trong repo GitHub, cạnh code.

1. Copy file PDF vào thư mục `long-term/`
2. Đặt tên file bắt đầu bằng ngày. Cả 2 kiểu dưới đây đều được:
   - `20260904 - Get ready for movers.pdf` → ngày `04/09/2026`, tiêu đề "Get ready for movers"
   - `2026-09-04-book-report.pdf` → ngày `04/09/2026`, tiêu đề "Book report"

   Quy tắc script tự áp dụng:
   - Ngày hiện ra ở danh sách, bài mới nhất tự xếp lên đầu
   - Tên kiểu slug (`book-report`) thì gạch nối tự đổi thành khoảng trắng;
     tên đã có khoảng trắng thì giữ nguyên (nên `Part-time work.pdf` không bị phá)
   - Không đặt ngày cũng được — khi đó bài xếp xuống cuối, sắp theo tên file
   - Tên file có khoảng trắng dùng bình thường, không cần đổi thành gạch nối
3. `git add long-term/ && git commit -m "Thêm bài tập dài hạn" && git push`
4. GitHub Actions tự cập nhật `long-term/index.json`, danh sách hiện ra sau khoảng 1 phút

Thư mục này cũng nhận file `.html` như `grammar/`/`extra/` nếu muốn viết bài trực tiếp
thay vì đính PDF.

> 💡 Giới hạn: GitHub chặn file lớn hơn 100MB, và repo nên giữ dưới khoảng 1GB.
> PDF bài tập thường chỉ vài trăm KB nên hoàn toàn thoải mái.

### 3c. Thêm bài học Scratch (tab "Scratch-ĐQ")

Thư mục `scratch/` hoạt động y hệt `grammar/`: thả file `.html` vào, GitHub Actions
tự cập nhật `scratch/index.json`.

1. Copy một bài có sẵn (ví dụ `scratch/bai-03-hung-tao.html`) rồi sửa nội dung
2. Đặt tên file theo thứ tự: `bai-06-ten-bai.html` (danh sách sắp theo tên file tăng dần)
3. Đặt `<title>Bài 6 — Tên bài (chủ đề)</title>` — đây là tiêu đề hiện ở danh sách
4. Sửa lại 2 link `<nav class="lesson-nav">` ở cuối bài, và thêm link "bài sau" vào bài trước đó
5. `git add scratch/ && git commit -m "Thêm bài Scratch" && git push`

### 3d. Thêm truyện mới (tab "Bach's stories")

Thư mục `stories/` cũng hoạt động như `scratch/`: thả file `.html` vào, GitHub Actions
tự cập nhật `stories/index.json`.

1. Đặt tên file theo thứ tự tập: `tap-02-ten-truyen.html` (danh sách sắp theo tên file)
2. Đặt `<title>Tên truyện — Tập 2 · …</title>` — đây là tiêu đề hiện ở danh sách
3. Thêm link `<a class="back" href="/stories/">← Bach's stories</a>` ở đầu trang để quay lại danh sách
4. `git add stories/ && git commit -m "Thêm truyện" && git push`

**Vẽ khối lệnh Scratch:** dùng các class trong `assets/css/scratch.css`
(không cần ảnh chụp màn hình, khối được dựng bằng CSS nên nét trên mọi màn hình):

```html
<div class="sb-stack">
  <!-- khối mũ -->
  <div class="sb sb-hat sb-palette-events">khi bấm vào <span class="sb-flag">⚑</span></div>
  <!-- khối thường + ô nhập -->
  <div class="sb sb-palette-motion">di chuyển <span class="sb-inp">10</span> bước</div>
  <!-- khối chữ C (lặp, nếu…thì) -->
  <div class="sb-c sb-palette-control">
    <div class="sb sb-c-head sb-palette-control">lặp lại <span class="sb-inp">10</span></div>
    <div class="sb-c-body">
      <div class="sb sb-palette-looks">trang phục kế tiếp</div>
    </div>
    <div class="sb-c-else">nếu không</div>   <!-- chỉ dùng cho khối nếu–thì–nếu không -->
    <div class="sb-c-foot"></div>
  </div>
</div>
```

| Thành phần | Class |
| --- | --- |
| Màu theo nhóm khối | `sb-palette-motion` `-looks` `-sound` `-events` `-control` `-sensing` `-operators` `-variables` `-myblocks` |
| Ô nhập trắng / dropdown | `sb-inp` / `sb-drop` |
| Ô bầu dục (biến, toán tử) | `sb-ov` |
| Ô lục giác (điều kiện) | `sb-hex` |
| Ô màu trong "chạm màu" | `sb-swatch` (đặt `style="background:#111"`) |
| Khối kết thúc (dừng tất cả) | thêm `sb-cap` |

Các khối dựng sẵn khác của bài học: `.box` (`.goal` `.tip` `.warn` `.why` `.fun`),
`.step` (cần `data-step="1"`), `.diagram` + `.diagram-grid.two` + `.script-card`,
`.checklist`, `.stage-mock`, `.challenge`, `.lesson-nav`.

### 4. Thêm nội dung mới (Chủ điểm ngữ pháp / Bài tập làm thêm / Rubik)
- Build file `.html` mới (có thể copy 1 file mẫu có sẵn trong `grammar/`, `extra/`, hoặc `rubik/` rồi sửa nội dung)
- Đặt đúng tag `<title>Tên bài học</title>` trong file — đây là tiêu đề sẽ hiện ra ở trang danh sách
- Copy file vào đúng thư mục (`grammar/`, `extra/`, hoặc `rubik/`), commit + push
- **Không cần sửa gì thêm** — GitHub Actions (`.github/workflows/build-index.yml`) sẽ tự quét và cập nhật `index.json`, danh sách trên site tự hiện ra sau khoảng 1 phút

Muốn test script sinh danh sách ngay trên máy (không cần đợi GitHub Actions):
```bash
node scripts/build-index.js
```

## Cấu trúc thư mục
```
dongquan-net/
├── CNAME
├── index.html                # Trang chủ
├── 404.html
├── assets/
│   ├── css/style.css         # Toàn bộ design system (theme "vở bài tập")
│   │   └── scratch.css       # khối lệnh Scratch mô phỏng (chỉ dùng ở /scratch/)
│   └── js/
│       ├── main.js
│       ├── firebase-config.js   # ⚠️ CẦN ĐIỀN CONFIG THẬT
│       └── list-loader.js       # dùng chung cho grammar/extra/long-term/rubik
├── english/                  # Tab "English": trang gom KMH, Grammar, Extra, Long-term
│   └── index.html
├── kmh/                       # Module Bài tập KMH (Firebase)
│   ├── index.html
│   └── kmh.js
├── scratch/                   # Giáo trình Scratch (tự đồng bộ như grammar/)
│   ├── index.html
│   ├── index.json             # tự sinh, không sửa tay
│   └── bai-01-meo-nhay-mua.html … bai-05-me-cung.html
├── grammar/                   # Chủ điểm ngữ pháp (tự đồng bộ qua GitHub Actions)
│   ├── index.html
│   ├── index.json             # tự sinh, không sửa tay
│   └── topic-01-present-simple.html   (file mẫu)
├── extra/                      # Bài tập làm thêm (tương tự grammar/)
│   ├── index.html
│   ├── index.json
│   └── ex-01-vocabulary-animals.html  (file mẫu)
├── long-term/                 # Bài tập dài hạn — file PDF commit thẳng vào repo
│   ├── index.html
│   └── index.json             # tự sinh, không sửa tay
├── rubik/                     # Góc Rubik (tự đồng bộ như grammar/)
│   ├── index.html
│   ├── index.json             # tự sinh, không sửa tay
│   ├── rubik-3x3-bai-1-ky-hieu-xoay.html   # Bài 1: 2 trang A4 + 2 video ký hiệu
│   ├── rubik-3x3-bai-2-cac-buoc-giai.html  # Bài 2: trang A4 7 bước + 3 video
│   └── 3x3/                   # trang A4 & video (player.js chạy lại mã cảnh gốc)
├── scripts/build-index.js     # Script sinh index.json
└── .github/workflows/build-index.yml  # GitHub Actions tự chạy script trên
```

## Ghi chú thiết kế
Theme "Trạm vũ trụ của Đông Quân": nền đêm tím than với tinh vân và sao. Trang chủ là hệ mặt trời, mỗi mục là một hành tinh có màu riêng: Timetable vàng `#FFD23F`, English xanh ngọc `#3DDBD9`, Scratch cam `#FF7A3D`, Bach's stories tím `#8C6CFF`, Rubik hồng san hô `#FF5C7A`. Màu của mục tô chấm trên menu, viền trên tờ giấy nội dung (`.sheet`) và gạch chân tiêu đề trang. Ô "Hôm nay con học gì" ở trang chủ đọc dữ liệu từ `timetable/timetable.js` (xem `assets/js/today.js`). Font: Baloo 2 (tiêu đề), Lexend (nội dung).

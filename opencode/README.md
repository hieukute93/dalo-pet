# KuroLab cho OpenCode Desktop

Bản chuyển KuroLab sang OpenCode (Rune) dưới dạng plugin giao diện native. Plugin dùng 24 linh vật, mỗi linh vật có 48 trạng thái (6 gốc + 24 biểu cảm + 18 hành động), với WebP động và SVG dự phòng.

## Tính năng

- 24 theme `KuroLab <tên linh vật>` và overlay linh vật trong cửa sổ OpenCode.
- Bảng chọn `/kurolab` hoặc nút **KuroLab** cạnh ô nhập: đổi linh vật, chọn từng biểu cảm/hành động, xem trước chuyển động.
- Phản ứng khi gõ, khi phiên đang xử lý, hoàn thành, gặp lỗi hoặc chờ phê duyệt.
- Vuốt linh vật để nhận câu thoại và âm báo; kéo để đổi vị trí, vị trí được lưu lại.
- Tự diễn sau 15 giây rảnh (`walk`, `cloud-ride`, `fly`, `teleport`, `glitch`, `victory`).
- Tùy chọn ẩn/hiện, bật/tắt chuyển động, tự diễn, âm báo, theo theme và cỡ 92/118/150 px.
- Tôn trọng `prefers-reduced-motion` của OpenCode; khi tắt chuyển động hoặc ảnh WebP chưa tải xong sẽ dùng SVG tĩnh.

## Cài đặt

Yêu cầu OpenCode Desktop (Rune) có hỗ trợ GUI plugin, contract `1.22` (đã kiểm tra với OpenCode 2.7.0).

Sao chép **nội dung** thư mục `opencode/` vào thư mục plugin `kurolab` của OpenCode:

- Windows: `%USERPROFILE%\.config\opencode\plugins\kurolab\`
- macOS/Linux: `~/.config/opencode/plugins/kurolab/`

Kết quả cần có:

```text
kurolab/
  gui.ts
  plugin.toml
  pets/            # 1.152 SVG nguồn
  animations/      # 1.152 WebP động
  animation-index.json
```

Sau khi chép, mở OpenCode và chạy `/reload` nếu plugin chưa tự nạp lại. Khi OpenCode hỏi `Bật plugin "KuroLab"?`, chọn đồng ý. Dùng `/kurolab`, nút **KuroLab** ở thanh soạn tin nhắn hoặc mục **KuroLab** trong Cài đặt để mở bảng điều khiển.

Có thể chép trực tiếp toàn bộ thư mục này; các tệp `README.md`, `requirements.txt` và `tools/` không ảnh hưởng đến plugin.

## Dữ liệu linh vật

- `pets/<pet>/<state>.svg`: nguồn vector chỉnh sửa được, gồm đủ 24 × 48 trạng thái.
- `animations/<pet>/<state>.webp`: clip WebP động RGBA 144 × 144 (trạng thái `action` là 260 × 95), phát lặp bởi `Images.Load`.
- `animation-index.json`: số khung hình, thời lượng, kích thước, số byte và SHA-256 của SVG nguồn + phiên bản cách dựng.

Các trạng thái gốc: `idle`, `pet`, `typing`, `thinking`, `done`, `action`.

Biểu cảm: `sleepy`, `love`, `surprised`, `angry`, `giggle`, `shy`, `sad`, `scared`, `smug`, `excited`, `confused`, `deadpan`, `wink`, `chill`, `focused`, `troll`, `dizzy`, `victory`, `error`, `hungry`, `loading`, `bored`, `curious`, `sneeze`.

Hành động: `walk`, `run`, `tiptoe`, `skate`, `jump`, `patrol`, `fly`, `cloud-ride`, `jetpack`, `broom`, `surf`, `hover`, `teleport`, `portal`, `wormhole`, `glitch`, `rocket`, `fall`.

## Dựng lại WebP

Cần Python 3.10+, trình duyệt Chromium (Chrome/Chromium/Edge) và các gói:

```sh
python -m pip install -r requirements.txt
python tools/build_animation.py
```

Script tìm Chrome/Edge tự động. Nếu không thấy, đặt biến môi trường `KUROLAB_CHROME` trỏ tới tệp thực thi Chromium. Có thể đổi đường dẫn đầu vào/đầu ra bằng `KUROLAB_PETS`, `KUROLAB_ANIMATIONS`, `KUROLAB_ANIMATION_INDEX`.

- `build_animation.py` mở từng SVG nguồn trong Chromium headless, lấy các khung hình thật từ CSS animation, áp dụng chỉnh chuyển động trong `kurolab_motion.py`, rồi mã hóa WebP động có alpha. Clip có cùng khung hình sẽ được bỏ qua khi SVG và `RENDER_VERSION` không đổi.
- Chạy `python tools/build_animation.py --pilot` để dựng thử 4 trạng thái cho `code-cat` và `wise-owl`.
- Tệp SVG trong `pets/` luôn được giữ nguyên; chỉnh chuyển động không ghi đè nguồn.

## Kiểm tra

```sh
node tools/check_plugin.mjs .
```

Kiểm tra tĩnh này chạy `gui.ts` trong host Rune mô phỏng: đăng ký đủ 24 theme, mở bảng điều khiển, chọn lần lượt 24 linh vật × 48 trạng thái và xác nhận đường dẫn WebP tồn tại, kiểm tra gõ/phiên bận/hoàn thành/lỗi/chờ, vuốt, kéo, giới hạn vị trí, âm lượng, cỡ, theme và các nút bật/tắt. Đây là kiểm tra logic/asset, không thay thế việc quan sát trực tiếp trong OpenCode Desktop.

## Ghi chú kỹ thuật

- `gui.ts` là một tệp ASCII tự chứa dữ liệu 24 linh vật từ upstream, không cần bước bundle.
- Nút gửi âm báo dùng `Audio.PlayBytesAsync` với trường `volume` (0–1).
- Mỗi lần đổi trạng thái, `Images.Load("animations/…")` được gọi lại; khi `Images.State(image).status === "loaded"` mới vẽ WebP, ngược lại dùng ảnh SVG cùng tên.
- Bảng chọn dùng `Dialog.Open("controls")`; cửa sổ overlay dùng slot `window.overlay` và giới hạn vị trí theo `props.width`/`props.height` (có dự phòng khi thiếu).

## Nguồn

Dựa trên KuroLab của DatNguyen0909: https://github.com/DatNguyen0909/KuroLab

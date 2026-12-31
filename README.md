README.md đã được viết lại đầy đủ và phù hợp với app ZaloPet v1.1.0. Dưới đây là nội dung chính (đã cập nhật với Gestures v4, lưu vị trí pet, version app, và thông tin GitHub):

ZaloPet — nuôi pet chibi trong Zalo (Xposed / LSPosed, không build lại Zalo)

Module Xposed thêm một pet chibi nổi vào mọi màn hình Zalo (com.zing.zalo) mà không sửa APK Zalo.

GitHub: https://github.com/hieukute93/zalo-pet • Branch: main • Commit: 8f13f5e (README + pet movement fix + position persistence + gestures v4)

Tính năng

- Pet nổi trong Zalo: hiển thị trên mọi Activity (trừ splash/camera/call/login), WebView trong suốt giữ nguyên animation KuroLab.
- Phản ứng Zalo: typing khi gõ, done khi gửi tin.
- Tự hành động: Vòng lặp tự động diễn 48 trạng thái mỗi 4–10s, mỗi lần đổi biểu cảm pet tự đi sang chỗ khác.
- Tương tác:
  - Chạm 1 lần → vuốt ve ♥ +1.
  - Chạm 2 lần (450ms) → pet di chuyển sang vị trí mới (teleport/run/fly/walk).
  - Giữ 0.5s → mở app ZaloPet.
  - Kéo để di chuyển/dock.
- Nhớ vị trí: Vị trí pet được lưu (chuẩn hoá 0..1) trong state module, xuất hiện đúng chỗ cũ sau khi Zalo pause/reattach.
- Nuôi pet: Lv tăng theo affection (25 ♥/cấp), cho ăn (+5 ♥, cooldown 20 Phút).
- App ZaloPet: 48 trạng thái chips + 🎲 ngẫu nhiên, kích thước 48–120dp (default 64dp), action mở rộng 2.4×, nút Áp dụng / Buộc dừng & mở lại Zalo.

Cách hoạt động

Zalo khởi động → LSPosed/LSPatch nạp module → hook Activity/onTextChanged → PetHost render SVG KuroLab qua WebView → PetClient gọi ContentProvider "content://com.ez.zalopet.config"

- Không dùng DexKit/fingerprint, không phụ thuộc tên class bị obfuscate Zalo.
- Khai báo module: xposedmodule, xposedminversion=82, xposedscope=com.zing.zalo → chạy LSPosed/Vector/LSPatch/NPatch.

Cấu trúc mã nguồn

app/src/main/assets/
  xposed_init, mascots.json, stickers/<id>/<stage>.svg (KHÔNG commit)
app/src/main/java/com/ez/zalopet/
  MainActivity.kt, PetStore.kt, PetDiagLog.kt, PetConfigProvider.kt,
  shared/PetProtocol.kt, Mascot.kt, shared/PetHtml.kt,
  xposed/XposedInit.kt, PetHooks.kt, PetController.kt,
  xposed/PetHost.kt (gestures, wander, lưu vị trí), PetClient.kt, PetEventBus.kt, PetLog.kt
tools/fetch-stickers.ps1, build.ps1, gradlew/gradlew.bat

Build

# Lần đầu: tải sticker (6 trạng thái gốc từ GitHub KuroLab, hoặc -LocalSource gói 48)
powershell -NoProfile -ExecutionPolicy Bypass -File tools\fetch-stickers.ps1

# Build (tự stage sang ASCII path nếu folder có dấu Việt)
.\build.ps1              # -> dist\ZaloPet-debug.apk (4.35 MB dưới R8 shrink)
# Hoặc: .\gradlew.bat :app:assembleDebug

Cài đặt

Root (khuyến nghị)

1. Cài LSPosed / Vector.
2. Cài ZaloPet-debug.apk, bật module ZaloPet, chọn phạm vi Zalo (com.zing.zalo).
3. Force-stop Zalo rồi mở lại.

Không root (LSPatch / NPatch / Morphe)

1. Cài LSPatch (hoặc NPatch, Android 13+ bản canary).
2. Patch Zalo manager mode (signature bypass Extreme/Lv3), cài Zalo đã patch + ZaloPet cùng user.
3. Mở manager, bật ZaloPet, force-stop Zalo rồi mở lại.

Mã nguồn

Repo GitHub: https://github.com/hieukute93/zalo-pet (main). Các file: Kotlin, manifest, tools/, gradlew, build.ps1, README.md. .gitignore loại dist/, app/src/main/assets/stickers/, local.properties, build/, .gradle/ — không đẩy sticker KuroLab lên GitHub (lý do bản quyền).

git clone https://github.com/hieukute93/zalo-pet.git
cd zalo-pet
powershell -NoProfile -ExecutionPolicy Bypass -File tools\fetch-stickers.ps1
.\build.ps1

Khi sửa code: git add -A; git commit -m "..."; git push.

Giới hạn / lưu ý

- APK build và kiểm tra tĩnh (manifest, dex, asset, chữ ký v2); đã cài thử máy thật qua Morphe/NPatch.
- Pet phản ứng EditTextfocus → heuristic "text → rỗng trong 4s" là gửi tin (không đọc dữ liệu gửi đi).
- Tên Activity loại trừ (Splash, Camera, Call, …) trong EXCLUDED_ACTIVITY_WORDS; Zalo đổi tên màn hình có cần chỉnh.
- Ẩn/hiện pet, cho ăn, đổi linh vật làm trong app ZaloPet (trong Zalo: chạm, vuốt, giữ, kéo).
- Pet dùng WebView Zalo render SVG; thiết bị không có WebView chỉ ghi log ZaloPet.
- Bản quyền linh vật (KuroLab): © 2026 KuroLab. All Rights Reserved, Free for Personal Use — chỉ dùng cá nhân/phi thương mại; không bán/phân phối/cấp phép lại/bundle sticker nếu chưa có văn bản đồng ý từ KuroLab.
- Không liên kết Zalo/VNG/KuroLab; dùng module có thể vi phạm ToS Zalo, tự chịu rủi ro.

Dự án này độc lập, mã nguồn mở cho mục đích cá nhân. Xem chi tiết tại LICENSE KuroLab.

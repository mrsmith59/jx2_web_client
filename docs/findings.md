# Nhật ký bằng chứng và phạm vi phục dựng

Cập nhật tài khoản test: web gốc và localhost đăng nhập thành công. `kakaaa` cấp 6 vào Biện Kinh map 200, map tải xong, WebSocket hoạt động; `p0.jxm` đã phục vụ từ đĩa. Đã lưu thêm 48.549 asset (~6,49 GB), không sai hash/định dạng. Hàng đợi catalog đã xử lý hết sau khi chờ giới hạn 429; còn 1.999 URL trả 404 trên origin. Chi tiết: `docs/assets.md`, `evidence/account-assets-supplement.json`, `evidence/asset-status.json`.

Target do người dùng chọn: `https://webgame.volam2us.com/`. Workspace ban đầu trống. Các công cụ đọc/capture chỉ nhắm vào target này và bản sao local của nó.

## Checklist

| Câu hỏi                         | Kết quả                   | Bằng chứng/giới hạn                                                                               |
| ------------------------------- | ------------------------- | ------------------------------------------------------------------------------------------------- |
| Nhận diện entry và module graph | Đã trả lời trong snapshot | HTML, imports, worker và SHA-256 ở `evidence/downloads.json`; 14 module dist                      |
| Source dễ sửa và build lại      | Đã thực hiện              | 17 module source sau tách network, pipeline `tools/recover.mjs`, build kèm source map             |
| Khôi phục source trước bundling | Một phần                  | Không có source map gốc được khai báo; tên/mô-đun dễ đọc do suy luận; có minification/obfuscation |
| API/login/characters            | Đã xác định tĩnh          | `docs/protocol.md`; 33 mẫu endpoint từ call site trong inventory                                  |
| Dùng backend gốc                | Đã xác minh               | Health/session HTTP 200, build `9f2d93f3f674`; proxy fixtures xác minh request/cookie/CSRF/tab    |
| WebSocket/MessagePack           | Đã xác minh live một phần | `wss://ws.volam2us.com`, 331 binary frames; payload không lưu                                     |
| Gameplay đầy đủ/tài nguyên      | Chưa hoàn tất             | Tài khoản test vào được map 200; chưa kiểm thử mọi khu vực/tính năng và chưa khẳng định đủ mọi asset                   |
| Đăng nhập tài khoản thật        | Đã kiểm thử               | Tài khoản do người dùng cung cấp: web gốc và localhost trả HTTP 200; `evidence/account-assets.json` |
| Backend/database gốc            | Không có artifact         | Không thể phục hồi source backend từ bundle frontend                                              |

## REA

Phân tích `public/` bằng `analyze_javascript_application`, format directory, detail summary, heap 2048 MiB, timeout mỗi source 120000 ms.

- Parent Evidence: `ev_9f30aaf3b53b888fdb7d656a93957dc3e95133e30f87769cdc753b325a30f01e`.
- Summary Evidence: `ev_0f5c136d4d59b47d377e5ecfd195a342f3301393036b9882212aef5ea1e5ff9f`.
- Module page Evidence: `ev_4031fd8b81d4984fc9d4d2a09b99619c34734e282fa0b00ab4e879bb57c4a365`.
- Root artifact tại thời điểm phân tích: `6ed4ef5ca5079dbab10897b9b547f644ec9adb2e75f7a38eec702e8bf59c1059`.
- 18 file JavaScript parse thành công, 0 parse failures, 715533 AST nodes được thăm. Con số này thuộc snapshot lúc phân tích; các asset bổ sung sau đó được theo dõi riêng trong download manifest.
- Coverage **partial**. Semantic graph của `c-EQ4BIASA.js` vượt budget tổng; worker của `c-H7GKB7JN.js` hết heap khi phân tích semantic. Không coi phần thiếu là bằng chứng không có logic đó.

REA `recover_javascript_sources` báo `capability_unavailable`: provider cần Wakaru Linux x64, host hiện tại macOS. Không sửa cấu hình hay cài engine không liên quan. Phục dựng bằng Babel AST/Prettier cục bộ; phần này không được gắn nhãn là REA decompilation.

`evidence/rea-summary.json` giữ nguyên summary và giới hạn do REA trả về. Không export toàn bộ semantic ledger lớn vì output đã partial; các kết luận sâu về network được đối chiếu trực tiếp với source và runtime.

## Pipeline cục bộ

1. Giữ byte gốc trong `public/`; manifest ghi URL, số byte và SHA-256.
2. Đọc module bằng Babel AST; giải bảng chuỗi quay vòng qua phép tính checksum tĩnh, không eval source/bootstrap.
3. Đổi binding có scope và tên file theo export/call site; không thay chuỗi API hay payload.
4. Tách codec MessagePack, transport, delta thành module riêng; giữ nguyên dependency/thứ tự khởi tạo còn lại.
5. Kiểm tra imports, hashes, unit/fixture tests; build ES2022 ESM bằng esbuild.
6. So sánh ba chế độ bằng Chromium: login form, game graph import, session/health, console/request errors.

Đã thay 10742 lời gọi decoder bằng chuỗi literal. Có 8 bảng giải được, một bảng chưa khớp pattern được giữ nguyên cùng decoder; không suy đoán kết quả. Tên biến cục bộ khác phần lớn vẫn là tên minify. Pipeline không loại bỏ code được cho là không dùng.

## Quyền truy cập và dữ liệu kiểm thử

Tải 216 tài nguyên công khai, khoảng 18 MB. 30 literal candidate không lấy được trước đăng nhập; gồm asset cần phiên (401) và fallback không tồn tại (404). Không quét thư mục hoặc tải tràn tất cả chunk bản đồ. Khi người dùng chạy game, tài nguyên thiếu được yêu cầu qua proxy với phiên thật.

Live smoke tạo hai nhân vật khách bằng UI công khai, không đăng ký tài khoản. Phiên khách thứ hai mở WebSocket nhưng asset/map bị flag. Không thử bỏ qua flag, giả token hoặc vô hiệu hóa kiểm tra quyền. Không khẳng định nguyên nhân của `ACCOUNT_FLAGGED` khi không có log backend.

Cookie/CSRF/assetKey dùng tạm trong bộ nhớ browser; file trạng thái browser tạm trong `.cache/` đã được xóa sau điều tra. Evidence chỉ giữ URL origin/path, status, số frame, tên field và lỗi. Test sau này không tự tạo khách: `npm run test:browser` chỉ dùng phần trước đăng nhập.


## Lượt khôi phục JS dễ đọc

Đã giải cả 9 bảng chuỗi, gồm bảng RC4 trước đây chưa xử lý được; bỏ decoder và alias khi không còn tham chiếu động. Tên public của Three.js lấy từ namespace getter còn trong artifact. Tên private game và tham số là suy luận có provenance trong `evidence/recovery.json`, không khẳng định là tên trước minify.

Tách riêng vendor, text codec, asset loader, model, audio, asset packs, state, hotbar, auto-combat, dữ liệu catalog và các cụm UI. Quy tắc tách theo cả tham chiếu đọc và ghi; kiểm tra tên biến tự do mới phát hiện lỗi closure. Chi tiết và kiểm chứng tại [source-recovery.md](source-recovery.md). REA Evidence gốc được tái sử dụng, không phân tích lại cây asset 6,49 GB.

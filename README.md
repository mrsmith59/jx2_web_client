# Hiệp Khách Truyền Kỳ — client phục dựng

Phục dựng từ bản web công khai tại **https://webgame.volam2us.com/**, thu thập ngày 01/12/2026. Đây là dự án JavaScript ESM có thể sửa và build lại, giữ nguyên UI và logic phát hành; lượt khôi phục JS mới tách subsystem, giải cả bảng RC4 và đặt lại tên theo binding. API, đăng nhập và WebSocket tiếp tục đi tới server gốc.

## Chạy ngay

Dùng Node.js 22.18+ trong nhánh 22, hoặc 24.11+.

```sh
npm ci
npm run dev
```

Mở **http://127.0.0.1:5173**. Server đang bind vào loopback. Sửa trực tiếp `src/`, sau đó tải lại trang. Dev server tắt service worker để tránh cache source cũ.

```sh
npm run build
CLIENT_MODE=build PORT=5174 npm start
```

Build nằm trong `build/`, có source map cho source đã phục dựng. `CLIENT_MODE=snapshot PORT=5175 npm start` chạy bản phát hành lưu trong `public/` để đối chiếu.

## Kết quả kiểm chứng

- Lượt khôi phục JS mới đã qua **33 test và 94 phép đối chiếu với engine gốc**. Đã tái tạo và build 141 module với source map. Source mới vào Biện Kinh (map 200), mở Hành trang/Bản thân/Kỹ năng, nhận dữ liệu WebSocket và không ghi nhận lỗi JS. Bằng chứng: `evidence/readability-status.json`.
- Ba chế độ snapshot/source/build đều mở màn hình đăng nhập và import toàn bộ module game, không có lỗi JavaScript. Lượt `test:browser` mới chưa qua hoàn toàn vì `/api/health` bị hủy (`net::ERR_ABORTED`) ở snapshot/build; xem `evidence/three-package-check.json`.
- `GET /api/session` và `GET /api/health` đi tới server gốc, trả HTTP 200. Build server quan sát ở lượt kiểm tra mới: `8266625cb29b`.
- Luồng khách thực đã tới màn hình chọn nhân vật, mở relay WebSocket gốc và nhận **331 frame MessagePack nhị phân**.
- Phiên khách nhận **403 `ACCOUNT_FLAGGED`** khi tải tài nguyên và `/api/map-meta`; cảnh game dừng tại bước nạp bản đồ. Trạng thái này do upstream trả về; client/proxy giữ nguyên.
- Tài khoản test do người dùng cung cấp đã đăng nhập HTTP 200 trên web gốc và localhost. Nhân vật `kakaaa` cấp 6 vào Biện Kinh (map 200), map tải xong, WebSocket nhận dữ liệu và không có lỗi JavaScript. `/assets/models/p0.jxm` trả 200, 15.212 byte, magic `JXM1`, đã phục vụ lại từ đĩa. Bằng chứng: `evidence/account-assets.json`, `test-results/account-local-game.png`.
- Đã chạy 33 bài kiểm thử, gồm Unicode, đặt tên hằng theo giá trị, tách stage/controller, wire format MessagePack, delta state, giải mã chuỗi, chuyển tiếp login/cookie/CSRF/tab, relay WebSocket và lưu asset nguyên byte. Proxy test dùng fixture riêng, không ghi mật khẩu test lên server gốc.

Các lượt kiểm thử đã tạo bốn nhân vật khách, không đăng ký tài khoản. Phiên tạm dùng cho điều tra không được đưa vào source. Chi tiết tại `evidence/browser-check.json`, `evidence/guest-smoke.json` và `evidence/origin-visible-guest.json`.

Đã vào web gốc bằng trình duyệt hiển thị, bấm **Chơi ngay → Vào game**: bản gốc cũng bị `ACCOUNT_FLAGGED` ở model/animation/map. Tài khoản test hợp lệ đã giải quyết chặn asset ở lượt kiểm tra mới. Đã lưu thêm 48.549 asset (~6,49 GB), xử lý hết hàng đợi theo catalog và xác minh hash/định dạng. Có 1.999 URL trả 404 trên origin; không khẳng định đủ mọi file trên server. Số lượng và độ phủ cập nhật trong `evidence/asset-status.json`; bộ asset chỉ được đánh dấu theo bằng chứng tải thực. Xem [báo cáo asset](docs/assets.md).

## Cấu trúc

| Thư mục/tệp                                        | Nội dung                                                         |
| -------------------------------------------------- | ---------------------------------------------------------------- |
| `src/auth/portal.js`                               | Đăng nhập, đăng ký, chơi khách, request API, boot portal         |
| `src/game/main.js`                                 | Entry point 4 dòng, khởi động các module ứng dụng                |
| `src/game/state.js`, `hotbar.js`, `auto-combat.js` | State game, hotbar, auto chiến đấu                               |
| `src/ui/character-hub.js`, `loading-screen.js`     | Chọn nhân vật và màn hình tải                                    |
| `src/network/transport.js`                         | WebSocket, reconnect, ping/pong, command/reply                   |
| `src/network/messagepack.js`                       | Codec nhị phân lấy trực tiếp từ client phát hành                 |
| `src/network/state-delta.js`                       | Ghép entity và tuple delta                                       |
| `src/engine/assets-renderer.js`                    | Bản đồ, scene, renderer và preview                               |
| `src/engine/model-loader.js`, `audio.js`           | Model JXM/JXA, skin/bone và âm thanh                             |
| `src/engine/asset-loader.js`, `text-codec.js`      | Fetch/gzip/WebP và chuyển mã chữ                                 |
| `src/network/asset-packs.js`                       | Session asset key, world/map/skill packs                         |
| `three@0.186.0` trong `package.json`               | Three.js r186 từ npm, ghim phiên bản trong lockfile              |
| `src/app/`                                         | Controller phiên, khởi tạo thế giới, HUD, chiến đấu và di chuyển |
| `src/engine/stage/`                                | Camera, actor, animation, effect, bản đồ và vòng render          |
| `src/input/`, `src/automation/`, `src/quests/`     | Điều khiển, tự động hóa và nhiệm vụ theo chương                  |
| `src/ui/`                                          | HUD, chat, xã hội, bản đồ, thiết lập và các bảng chức năng       |
| `src/workers/`                                     | Worker xử lý sprite sheet                                        |
| `public/`                                          | HTML/CSS/JS và tài nguyên tải công khai, giữ byte gốc            |
| `tools/dev-server.mjs`                             | Dev server + proxy HTTP/WebSocket tới upstream                   |
| `tools/recover.mjs`                                | Pipeline phục dựng bằng AST, có thể chạy lại                     |
| `evidence/`                                        | SHA-256, kết quả REA, provenance, inventory và kiểm chứng        |

Chuỗi tiếng Việt trong string và template thông thường đã chuyển sang Unicode trực tiếp; các escape có ý nghĩa đặc biệt được giữ nguyên. Đã chia source thành 141 module ESM, gồm controller phiên, HUD, input, nhiệm vụ, tự động hóa và 22 nhóm phương thức stage. `main.js` chỉ còn entry point 4 dòng. Đã phục hồi hơn 3.600 binding bằng tên có căn cứ, trong đó 37 hằng số lấy tên từ chính giá trị CSS / đường dẫn asset; tên còn lại suy ra từ export và call site; vẫn còn local chưa xác định tên. Xem [hướng dẫn sửa source](docs/source-recovery.md) và ánh xạ tại `evidence/recovery.json`.

Three.js dùng import chuẩn `from "three"`. Import map trong `src/index.html` ánh xạ tới module npm do dev server phục vụ; build chép `three.module.js`, `three.core.js` và giấy phép MIT vào `build/dependencies/three/`. Source không chứa bản Three.js phục dựng. `npm run recover` tiếp tục giữ thư viện này là dependency.

## Kết nối server gốc

Trình duyệt gọi `/api/...` trên localhost. Proxy giữ path, query, body, cookie, `X-JX2-Tab`, `X-JX2-CSRF`, `X-JX2-Since`; chuyển Host/Origin/Referer về origin gốc. Cookie được bỏ Domain và điều chỉnh Secure cho loopback HTTP.

`wsOrigin` vẫn lấy nguyên từ response của server. Adapter WebSocket chuyển kết nối qua tunnel cục bộ; server chỉ chấp nhận origin gốc hoặc relay được upstream trả về trong response phiên. Query CSRF/tab/since, frame JSON và frame nhị phân được chuyển tiếp nguyên trạng. Server không ghi log password, cookie, CSRF hoặc frame.

Tài nguyên có sẵn được phục vụ local; tài nguyên động/chưa tải được chuyển tiếp tới upstream kèm cookie của phiên hiện tại. Mọi asset trả 200 sẽ được lưu nguyên byte vào `recovered-assets/` để dùng lại và đưa vào build. File bị 401/403 hoặc tải dở không được lưu thành asset hợp lệ. Những asset yêu cầu quyền vẫn cần phiên hợp lệ. Xem trạng thái tại `http://127.0.0.1:5173/__jx2/assets`.

Có thể cấu hình bằng biến môi trường:

```sh
UPSTREAM_ORIGIN=https://webgame.volam2us.com PORT=5173 CLIENT_MODE=source npm run dev
```

## Kiểm thử bằng tài khoản test của bạn

1. Mở `http://127.0.0.1:5173`, nhập tài khoản test trực tiếp vào form rồi bấm **Vào giang hồ**.
2. Chọn nhân vật, bấm **Vào game**.
3. Trong DevTools → Network, kiểm tra login/session trả 200, WS trả 101 và có binary frames; asset/map trả 200, màn hình tải bản đồ biến mất.
4. Nếu thấy `ACCOUNT_FLAGGED`, kiểm tra trạng thái/quyền của phiên với quản trị server. Không thể coi gameplay đã kiểm thử thành công khi tài nguyên bị 403.

Các thao tác đăng nhập, đăng ký, tạo nhân vật và hành động trong game tác động tới server thật.

## Tái tạo và kiểm tra

```sh
python3 tools/download.py   # bổ sung literal asset từ snapshot; không tải tràn toàn bộ thế giới
npm run recover            # ghi lại src/ từ public/dist; sao lưu sửa đổi của bạn trước
npm run inventory          # kiểm tra import, hash và thống kê endpoint
npm test
npm run build
npm run test:browser        # Chrome cài trên macOS; CHROME_PATH để đổi executable
npm run test:readability    # đối chiếu engine phục dựng với bundle gốc
```

`test:browser` chỉ chạy luồng trước đăng nhập, không tự tạo khách/tài khoản. Pipeline giải 11.289 lời gọi chuỗi từ cả 9 bảng, gồm 537 chuỗi RC4; bỏ 760 alias decoder. Chuỗi được giải bằng phép tính tĩnh, không eval bootstrap. Các biểu thức động chưa đủ căn cứ vẫn giữ nguyên. `evidence/recovery.json` lưu ánh xạ từ mỗi bundle và các tên đã đổi.

## Giới hạn phục dựng

Không thể khẳng định khôi phục đúng repository trước khi build: bản phát hành không khai báo source map gốc; tên biến bị minify, comment, TypeScript types, lịch sử Git và build config gốc không có trong artifact. Source map của `build/` ánh xạ tới source phục dựng, không phải source chưa phát hành. Backend/database không được phát hành và không nằm trong dự án này.

REA đã phân tích artifact với Evidence `ev_9f30aaf3b53b888fdb7d656a93957dc3e95133e30f87769cdc753b325a30f01e`. Static facts được giữ; semantic graph của hai bundle lớn bị giới hạn bộ nhớ nên coverage là partial. Provider phục hồi Wakaru không có trên host macOS; quá trình đổi tên, tách network và giải chuỗi dùng AST cục bộ. Xem `docs/findings.md` để phân biệt quan sát, suy luận và phần chưa kiểm chứng.

Giữ nguyên thông báo bản quyền trong artifact của VoLam2US.

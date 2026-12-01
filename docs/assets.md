# Asset và kiểm thử tài khoản

Tài khoản test do người dùng cung cấp đã đăng nhập thành công trên **https://webgame.volam2us.com/** và **http://127.0.0.1:5173**. Nhân vật `kakaaa` cấp 6 vào **Biện Kinh, map 200**; map tải xong, WebSocket nhận frame và lượt kiểm tra localhost không có lỗi JavaScript. Bằng chứng: `evidence/origin-account.json`, `evidence/account-assets.json`, `test-results/account-local-game.png`.

`/assets/models/p0.jxm` trả **HTTP 200**, **15.212 byte**, header định dạng **JXM1**. File đã được lưu trong `recovered-assets/assets/models/p0.jxm`; localhost phục vụ lại với `X-JX2-Asset: disk`.

## Kết quả tải hiện tại

Đã lưu **48.549 asset / 6.490.337.050 byte** ngoài snapshot `public/`. Toàn bộ file khớp SHA-256; tất cả model/animation có header và JSON metadata hợp lệ.

Lượt chính từng dừng vì **429 ASSET_RATE_LIMIT**. Sau quãng chờ, URL kiểm tra trả lại 200; lượt tiếp tục dùng phiên browser đang đăng nhập, giảm tải, lấy thêm **6.604 file / 1.730.416.344 byte** và hoàn tất hàng đợi. Không gặp lại 429, không đổi tài khoản/token để né giới hạn.

**Toàn bộ đường dẫn trong hàng đợi catalog đã được xử lý**, gồm nhóm bổ sung model tên riêng, găng tay và sprite fallback. **1.999 URL trả 404 trên origin**, chủ yếu là biến thể icon/ảnh map/sprite và một số model/fallback cũng trả 404. Danh sách: `evidence/missing-assets.json`. Không tạo file giả hoặc coi URL 404 là asset đã tải. `complete:false` giữ nghĩa chưa chứng minh có đủ mọi file tồn tại trên server hay toàn bộ dữ liệu offline; các API terrain vẫn dùng backend gốc theo yêu cầu.

Build đã đối chiếu đủ 48.549 file về sự hiện diện và kích thước; các mẫu model, sprite và JSON khớp SHA-256. `evidence/build-assets.json` ghi kết quả, gồm MIME WebP đúng tại URL `.png`. Ba chế độ snapshot/source/build mở trang và import module không có lỗi; 14 bài kiểm thử đạt. Phiên localhost hiển thị được kiểm chứng riêng tại `evidence/local-account-visible.json`.

Bằng chứng hai lượt: `evidence/account-assets.json` và `evidence/account-assets-supplement.json`. Báo cáo tổng hợp hiện tại: `evidence/asset-status.json`.

## Phạm vi tải

- `public/`: snapshot phát hành được giữ nguyên.
- `recovered-assets/`: các response static 200 hoàn chỉnh, giữ tên đường dẫn và SHA-256.
- `recovered-data/world-catalog.json`: catalog runtime gồm bốn loại nhân vật, 2.273 mục NPC, model và animation.
- `recovered-data/map-catalog.json`: metadata 644 map, chưa phải toàn bộ terrain/chunk.
- `evidence/asset-cache.json`, `evidence/asset-events.jsonl`: index và journal chia sẻ giữa proxy và collector.
- `evidence/account-assets.json`: lượt đầu, gồm lần tạm dừng vì 429. `evidence/account-assets-supplement.json`: lượt tiếp tục đã hoàn tất (`remaining:0`, `stopped:null`). Báo cáo tổng hợp dùng kết quả mới nhất.
- `evidence/asset-status.json`: số lượng/byte và kiểm tra hash. `complete:false` không khẳng định đủ mọi tài nguyên của toàn thế giới.

Collector dùng phiên tài khoản để tải các model/animation được catalog chỉ rõ, texture đọc từ metadata `JXM1`, icon ở các kích thước client hỗ trợ, ảnh map, sprite sheet, ASTC, KTX và hiệu ứng được index chỉ rõ. Chỉ dùng pattern đã có trong client; HTTP 404 được ghi riêng, không tạo file giả. Collector dừng nếu upstream trả yêu cầu phiên, `ACCOUNT_FLAGGED`, 429 hoặc đĩa còn dưới 5 GiB.

Các API terrain, world/skill pack, login, state/command và WebSocket tiếp tục gọi backend gốc. Không lưu response API cá nhân hay khóa phiên vào bộ asset.

## Chạy và kiểm tra

```sh
npm run dev
npm run assets:account   # hỏi tài khoản/mật khẩu ẩn, không ghi vào file
npm run assets:report    # xác minh byte/SHA-256 và xuất báo cáo
npm run build            # sao chép asset đã lấy vào build/
```

Không đưa mật khẩu vào argv hoặc file cấu hình. Tài khoản và mật khẩu cho collector chỉ tồn tại trong bộ nhớ; report chỉ giữ tên tài khoản, path/status và thống kê.

Proxy tự lưu asset thành công khi chơi bình thường. File tải dở hoặc quá 64 MB không được publish; 401/403 được giữ nguyên. Trạng thái hiện tại: **http://127.0.0.1:5173/__jx2/assets**.

## Kết quả guest trước đó

Phiên khách trên chính web gốc từng nhận **403 ACCOUNT_FLAGGED**, dừng tại map 300. Đây là kết quả riêng của guest (`evidence/origin-visible-guest.json`), không còn là kết luận cho tài khoản test hợp lệ. Hai JSON nhiệm vụ lấy được trước đó cũng được giữ nguyên trong cache:

- `/dist/qj-a042d13bde.json`: 324.876 byte.
- `/dist/qjc-c96aaf059f.json`: 419.641 byte.

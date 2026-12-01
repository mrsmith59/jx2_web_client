# Source JavaScript phục dựng

Source bắt đầu từ các bundle nguyên byte trong `public/dist`. `npm run recover`
chạy lại toàn bộ bước giải chuỗi, đổi tên theo binding, bung cú pháp nén và tách module.
Các sửa đổi ở `src` sẽ bị ghi đè; sửa quy tắc trong `tools` để tái tạo được kết quả.
Bản source trước lượt này được sao lưu tại
`evidence/source-backups/before-readable-pass.tgz`; bản ngay trước khi tách
module nằm tại `evidence/source-backups/before-module-layout.tgz`.

## Chỗ sửa theo chức năng

| Chức năng                                   | Source                                           |
| ------------------------------------------- | ------------------------------------------------ |
| Đăng nhập, request API, timeout, boot       | `src/auth/portal.js`                             |
| Chọn / vào / xóa / khôi phục nhân vật       | `src/ui/character-hub.js`                        |
| WebSocket, reconnect, command / reply       | `src/network/transport.js`                       |
| MessagePack, entity delta                   | `src/network/messagepack.js`, `state-delta.js`   |
| Session asset key, world / map / skill pack | `src/network/asset-packs.js`                     |
| State nhân vật, NPC, item rơi, listener     | `src/game/state.js`                              |
| Auto chiến đấu, tìm vị trí bắn, thoát kẹt   | `src/game/auto-combat.js`                        |
| Hotbar, skill / item tại từng ô             | `src/game/hotbar.js`                             |
| Bản đồ, scene, render nhân vật và preview   | `src/engine/assets-renderer.js`                  |
| JXM / JXA, bone matrix, skin, attachment    | `src/engine/model-loader.js`                     |
| Fetch asset, gzip, đường dẫn WebP           | `src/engine/asset-loader.js`                     |
| Chuyển mã chữ legacy / GBK                  | `src/engine/text-codec.js`                       |
| Âm thanh và thiết lập âm lượng              | `src/engine/audio.js`                            |
| Giao diện hành trang và item                | `src/ui/item-panels.js`                          |
| Màn hình tải, menu thao tác                 | `src/ui/loading-screen.js`, `action-menu.js`     |
| Đích dịch chuyển và catalog tĩnh            | `src/game/teleport-destinations.js`, `src/data/` |
| Three.js r186 từ npm                        | `package.json`: `three@0.186.0`                  |
| Entry point và controller ứng dụng          | `src/game/main.js`, `src/app/`                   |

Đã giải **11.289 lời gọi chuỗi**, bỏ **760 alias decoder** và khôi phục hơn
**3.600 binding** có tên mô tả, trong đó **37 hằng số** lấy tên trực tiếp từ giá trị
CSS / đường dẫn asset của chính chúng. Lượt tách tiếp theo tổ chức source thành
**141 module ESM**; `main.js` còn **4 dòng**.

## Cách phục dựng

- Giải tĩnh cả bảng chuỗi thường và bảng RC4 / Base64 riêng của artifact; xử lý
  cả chỉ số có nhánh điều kiện. Không chạy bootstrap của game trong pipeline.
- Chỉ bỏ decoder, vòng xoay bảng và alias khi không còn tham chiếu động bên ngoài.
- Dùng bảng namespace còn trong bundle để lấy tên public của Three.js. Tên game,
  tham số và biến khác được suy ra từ export, destructuring, DOM selector,
  constructor, member assignment và call site đã kiểm tra.
- Đổi tên theo lexical binding, giữ nguyên object keys, nhãn `break` / `continue`,
  thứ tự đánh giá và cách gọi hàm không gắn `this` của wrapper.
- Bung biểu thức dấu phẩy, điều kiện có tác dụng phụ, boolean minify và phép tính
  literal. Biểu thức động không đủ căn cứ vẫn được giữ.
- Tách subsystem theo phụ thuộc đọc **và ghi**, giữ hàm ghi cùng mutable state.
  Import / export ESM dùng tên có nghĩa; public API vốn có được giữ tên.
- Đặt tên hằng số theo chính giá trị của nó khi giá trị đó là bằng chứng: khối CSS
  đặt tên theo selector nó tạo kiểu (`#bigmap{...}` → `BIGMAP_STYLE`), đường dẫn
  asset đặt tên theo thư mục/tệp đích (`/assets/ui/orig/minimap/` →
  `UI_ORIG_MINIMAP_BASE`). Chỉ đổi khi tên chưa tồn tại trong module; export công
  bố tên dễ đọc và importer được cập nhật qua `scope.rename`.
- Kiểm tra source không phát sinh tên biến tự do mới so với artifact trước khi
  công nhận lượt phục dựng hoàn tất.

`evidence/recovery.json` lưu hash bundle gốc, số chuỗi đã giải, các tên đổi và lý do,
module tách ra và kết quả audit. Dữ liệu REA được tái sử dụng từ Evidence
`ev_9f30aaf3b53b888fdb7d656a93957dc3e95133e30f87769cdc753b325a30f01e`;
semantic graph của hai bundle lớn có coverage partial do giới hạn bộ nhớ.

## Kiểm chứng

```sh
npm test
npm run inventory
npm run build
npm run test:browser
npm run test:readability
```

Khi đã có full build và chỉ đổi source JS, dùng
`npm run build -- --code-only` để cập nhật code + source map mà không chép lại
bộ asset 6,49 GB. Lệnh này yêu cầu full build có sẵn.

`test:readability` đối chiếu engine phát hành và engine phục dựng trong cùng
trình duyệt: chuyển mã chữ, XOR pack với nhiều kích thước, pack ChaCha20 + raw
DEFLATE tổng hợp, công thức kỹ năng và model p0 đã tải. Không đăng nhập hay tạo
khách mới. Unit test đối chiếu riêng toàn bộ 537 chuỗi RC4 với decoder gốc trong
VM giới hạn thời gian; đây là bước kiểm chứng runtime, khác với pipeline tĩnh.
Kết quả được ghi tại `evidence/readability-check.json`.

Source vẫn có biến local chưa suy ra được tên. Không có
source map gốc nên không thể xác nhận tên private, comment, TypeScript types hay
cấu trúc repository trước build. Đây là source phục dựng có thể sửa và build lại,
không phải bản sao xác minh của repository chưa phát hành. API, login và WebSocket
vẫn sử dụng dịch vụ gốc thông qua proxy hiện có.

Lượt kiểm chứng sau khi tách module: 33 bài test qua, 94 phép đối chiếu engine
khớp, 141 module build với source map. Cả snapshot/source/build mở màn hình
đăng nhập và import được graph game, không có lỗi JS. Lượt kiểm tra trình duyệt
mới ghi nhận `/api/health` bị hủy (`net::ERR_ABORTED`) ở snapshot/build, nên lệnh
`test:browser` chưa qua hoàn toàn; chi tiết ở `evidence/three-package-check.json`. Phiên tài khoản test hiện có vào Biện Kinh
(map 200), mở Hành trang / Bản thân / Kỹ năng, nhận dữ liệu WebSocket và không
ghi nhận JS error trong khoảng theo dõi. Model p0 trả 200, đúng 15.212 byte và
hash gốc. Chi tiết: `evidence/source-layout-account-game.json`,
`evidence/readability-status.json`.

## Cấu trúc sau khi tách main.js

`src/game/main.js` là entry point 4 dòng. Logic từng phần nằm trong module riêng:

| Phần                                                       | File / thư mục                                                            |
| ---------------------------------------------------------- | ------------------------------------------------------------------------- |
| Tạo phiên và thứ tự khởi tạo                               | `src/app/session.js`                                                      |
| State dùng chung trong phiên                               | `src/app/runtime-context.js`                                              |
| Tải dữ liệu và bắt đầu thế giới                            | `src/app/world-entry.js`                                                  |
| Bind sự kiện và cập nhật HUD                               | `src/app/hud-events.js`, `hud-render.js`                                  |
| Gửi lệnh, chiến đấu và di chuyển                           | `src/app/command-actions.js`, `combat-actions.js`, `movement-controls.js` |
| Ghép class stage                                           | `src/engine/game-stage.js`                                                |
| Camera, actor, animation, effect, bản đồ và vòng render    | `src/engine/stage/`                                                       |
| Render batch và cache GPU                                  | `src/engine/*-batching.js`, `map-texture-cache.js`                        |
| Mỗi màn hình HUD / bản đồ / chat / xã hội                  | `src/ui/`                                                                 |
| Điều khiển bàn phím, chuột và cảm ứng                      | `src/input/`                                                              |
| Nhiệm vụ theo chương                                       | `src/quests/chapters/`                                                    |
| Chính sách tự động, cây trồng, nhập môn, hướng dẫn tân thủ | `src/automation/`                                                         |

Khối stage trước đây hơn 8.500 dòng được chia thành 22 nhóm phương thức.
`game-stage.js` còn khoảng 260 dòng cho constructor, static methods và ghép nhóm.
Khi ghép giữ nguyên descriptor, getter, async method và đích của `super`.
Các controller phiên chia sẻ `runtime`; hàm được đăng ký trước khi chạy các
initializer theo thứ tự cũ. Lời gọi hàm giữ ngữ nghĩa `this` của module ESM.

Chuỗi hiển thị dùng ký tự Unicode trực tiếp, chẳng hạn:

```js
say: `${name}: cổng Giang Tân chưa mở, cần Thần Hành Bảo Điển dùng được`;
```

Các escape điều khiển như `\n`, biểu thức regex và raw của tagged template
được giữ khi cần để không đổi ý nghĩa. Bản đồ tách file và ánh xạ tên được lưu
trong `evidence/source-layout.json`. Pipeline tại `tools/finalize-source.mjs`
được gọi tự động từ `npm run recover`.

## Dependency Three.js

`three` được ghim chính xác ở `0.186.0`, cùng revision 186 với artifact.
Các module engine import trực tiếp từ `"three"`; không còn `src/vendor/three-r186.js`.
`src/index.html` khai báo import map tới `/dependencies/three/three.module.js`.
Dev server chỉ phục vụ các file npm trong danh sách cho phép; build chép hai
module ESM và giấy phép MIT vào `build/dependencies/three/`, nên bản build không
cần truy cập `node_modules` khi chạy. Không dùng CDN.

Pipeline bỏ phần Three.js nhúng trong bundle và tạo import package qua
`tools/three-dependency.mjs`. Kiểm tra đối chiếu bao gồm revision, toàn bộ
`ShaderChunk` và mã shader trong `ShaderLib` với bản thư viện phát hành kèm game.

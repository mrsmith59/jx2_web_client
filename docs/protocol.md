# Giao thức client quan sát được

Origin HTTP: `https://webgame.volam2us.com`. Relay được response phiên thực trả về: **`wss://ws.volam2us.com`**; fallback: `wss://webgame.volam2us.com`.

Đường dẫn, payload và logic dưới đây lấy từ client phát hành, không phải hợp đồng backend đầy đủ. Các endpoint có quyền riêng vẫn phụ thuộc tài khoản/server. Inventory tự động trong `evidence/inventory.json` kèm vị trí source; không phải danh sách endpoint đã gọi thử.

## Phiên, tài khoản và nhân vật

| Thao tác                    | Method/path                  | Payload/ghi chú                                                                                               |
| --------------------------- | ---------------------------- | ------------------------------------------------------------------------------------------------------------- |
| Kiểm tra phiên              | `GET /api/session`           | Response trước đăng nhập quan sát có `exists`, `looks`, `maxChars`, `accounts`                                |
| Đăng nhập                   | `POST /api/account/login`    | JSON `{username,password}`; tên tài khoản trim/lowercase; mật khẩu giữ nguyên                                 |
| Tạo/khôi phục phiên chơi    | `POST /api/session`          | `{}` cho phiên đã có; `{name,look}` cho khách/khởi tạo đăng ký                                                |
| Đăng ký                     | `POST /api/account/register` | Sau khi tạo phiên: JSON `{username,password}`, header `x-jx2-csrf` từ phiên                                   |
| Nhân vật                    | `POST /api/characters`       | `{action:"list"}`, `{action:"select",index}`, `{action:"create",name,look}`; các action khác giữ trong source |
| Đăng xuất                   | `POST /api/account/logout`   | JSON `{}`, CSRF khi có                                                                                        |
| Phiên bản/trạng thái server | `GET /api/health`            | UI dùng cho build/update và số người chơi                                                                     |

`src/auth/portal.js` chứa request và luồng login/register/guest; `CharacterHub` trong `src/game/main.js` chứa chọn/tạo nhân vật. Boot gọi `GET /api/session`; chỉ import game lớn khi phiên đã tồn tại hoặc xác thực xong.

Response `POST /api/session` của phiên khách thực có các field `csrf`, `assetKey`, `wm`, `state`, `username`, `wsOrigin`. Chỉ ghi tên field trong evidence; không lưu giá trị bí mật.

Browser giữ cookie HttpOnly và gửi bằng `credentials:"same-origin"`. Inline bootstrap trong `src/index.html` tạo mã `jx2_tab` 16 ký tự hex và thêm `X-JX2-Tab` vào request `/api/` cùng origin. Tách tab dùng sessionStorage, localStorage marker và BroadcastChannel. Không được bỏ header tab hoặc chia sẻ sai tab khi khôi phục session.

Request helper dùng timeout 30 giây cho login/register/session/characters, 10 giây cho phần khác. `GET /api/session` retry một lần khi lỗi mạng hoặc timeout; lỗi response JSON được chuyển thành `Error(response.error)`.

## WebSocket

Client ghép URL:

```text
wss://ws.volam2us.com/api/ws?tab=<tab>&csrf=<csrf>&since=<tag>&d=2&k=2
```

`d=3` được dùng sau khi tính toán kỹ năng phía client khớp với danh sách server. `src/network/transport.js` lấy `wsOrigin` từ response phiên, kiểm tra scheme/path và thêm same-origin fallback. Sau hai lỗi relay sẽ dùng fallback trong khoảng 30 giây.

- `binaryType = "arraybuffer"`.
- Frame dạng text được JSON.parse; frame ArrayBuffer được decode MessagePack. Khi đã nhận binary, frame gửi cũng chuyển sang MessagePack.
- Ping gửi `{ping:<performance.now()>}`, server trả `{pong:<giá trị đó>}`; client đo RTT.
- Action gửi `{id,type,...payload}`; response có `r` để ghép request đang chờ, `error` hoặc `state`. Ví dụ cấu trúc di chuyển quan sát tĩnh: `{id,type:"move",x,y}`. Test không tự gửi hành động gameplay.
- Timeout command 10 giây; kết nối timeout 6 giây; reconnect backoff từ 500 ms tới tối đa 5 giây.
- Nếu WS chưa sẵn sàng, game dùng `GET /api/state?since=<tag>` và `POST /api/commands` kèm CSRF và `X-JX2-Since`.

Proxy phát triển không decode, sửa hay lưu frame. `/__jx2/ws` là đường tunnel local do dự án này thêm; peer cuối vẫn là relay gốc. Relay phải có trong response phiên upstream mới được proxy chấp nhận.

## State delta

Game giữ `{tag,raw}` và nhận envelope `_e`, `_v`, `_full`, `_s`.

- Tag có dạng `<epoch>.<version>`; version cũ bị bỏ qua.
- Sai epoch/mất base thì reset tag và yêu cầu đồng bộ lại.
- Key kết thúc `#` ghép entity bằng khóa `id` cho player, `idx` cho NPC/inventory; `{u,rm}` là cập nhật/xóa.
- Key kết thúc `~` trộn object; các field tuple kết thúc `#` ghép theo phần tử đầu.
- Key kết thúc `+` nối danh sách và giữ tối đa 80 phần tử.

Hai hàm ghép delta thuần ở `src/network/state-delta.js`; logic envelope/skill/event vẫn trong `A7` của `src/game/main.js` để giữ đúng closure và thứ tự thực thi.

## Tài nguyên

| Endpoint                                              | Cách dùng quan sát tĩnh                                     |
| ----------------------------------------------------- | ----------------------------------------------------------- |
| `GET /api/world-pack`                                 | Model/map catalog theo khóa phiên                           |
| `GET /api/skill-pack`                                 | Skill animation/data/dependencies                           |
| `GET /api/skilldata`                                  | Dữ liệu tính kỹ năng phía client                            |
| `GET /api/map-meta?m=<map>`                           | Metadata bản đồ                                             |
| `GET /api/map-chunk?m=<map>&rx=<x>&ry=<y>&r=<radius>` | Chunk bản đồ                                                |
| `POST /api/asset-token`                               | Refresh token, dùng CSRF, khoảng 25 giây khi game hoạt động |

`loadWorldPack`, `loadSkillPack`, `loadSkillData`, `loadMapMeta`, `loadMapChunk` trong `src/engine/assets-renderer.js` giữ nguyên quá trình đọc payload bằng `assetKey` do phiên trả về. Bản phát hành có WebAssembly và inflate cho pack. Không thay khóa, giả token hoặc thay đổi kiểm tra quyền.

Các literal `/assets/models/index.json`, `/client/sheet-worker.js`, v.v. có thể là fallback cũ. Phiên hiện tại ưu tiên pack API và worker `/dist/w-37497d98a1.js`. Một literal trả 404 không tự chứng minh client đang gọi nó trong đường chạy chính.

## Kết quả live và phần chưa biết

Luồng khách thật mở được chọn nhân vật và WebSocket, nhận 331 frame nhị phân. Asset/map bị `403 ACCOUNT_FLAGGED`; chưa xác định nguyên nhân flag phía server. Không suy luận rằng account login đã thành công từ kết quả của guest hoặc fixture. Lượt mới dùng tài khoản do người dùng cung cấp đã đăng nhập 200 trên web gốc và localhost, chọn nhân vật hiện có và tải xong map 200. Asset `p0.jxm` tải thành công, WebSocket nhận frame; chi tiết `evidence/account-assets.json`. Đăng ký, GM/tester, mua bán và những hành động thay đổi dữ liệu khác không được thử.

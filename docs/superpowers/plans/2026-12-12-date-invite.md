# Thiệp mời hẹn hò Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Trang tĩnh mời Thùy Trang đi hẹn hò 19/12/2026, nút từ chối chạy mất, trắc nghiệm sở thích, ghi log về Google Sheets.

**Architecture:** Một `index.html` nhiều "màn" (section) bật/tắt bằng JS. Logic thuần (không DOM) nằm trong `logic.js` để test bằng `node --test`. Nội dung trong `config.js`. Log qua `track.js`.

**Tech Stack:** HTML/CSS/JS thuần, Node 18+ chỉ để chạy test, Google Apps Script.

**Spec:** `docs/superpowers/specs/2026-12-12-date-invite-design.md`

## Global Constraints
- Tên mặc định "Thùy Trang", ghi đè bằng `?to=`.
- Ngày hẹn: Thứ Bảy 19/12/2026.
- Không tên quán cụ thể; "Gần" = quanh ngã tư Thủ Đức.
- Không lấy vị trí/thiết bị; `SHEET_URL` rỗng thì chỉ `console.log`.
- Tông vàng; chạy tốt trên điện thoại (chạm), tôn trọng `prefers-reduced-motion`.

## Review Focus
- Chạm trên điện thoại vào nút Từ chối: nút phải nhảy đi trước khi click kích hoạt, và đếm đúng 1 lần mỗi chạm (không đếm đôi touch+click).
- Nút nhảy không được rơi ra ngoài màn hình hay đè lên nút Đồng ý.
- `?to=` có ký tự HTML: phải hiển thị như chữ, không chèn HTML.
- Câu nhiều lựa chọn mà không chọn gì: nút Tiếp bị khóa.
- Mạng lỗi khi gửi log: thiệp vẫn chạy bình thường.

---

### Task 1: Logic thuần + test
**Files:** Create `logic.js`, `tests/logic.test.js`
**Produces (UMD, `window.DateLogic` / `module.exports`):**
- `getRecipient(search: string, fallback: string) -> string` — trim, cắt 40 ký tự, rỗng thì fallback.
- `dodgePosition(box:{w,h}, btn:{w,h}, avoid:{x,y,w,h}|null, rand:()=>number) -> {x,y}` — trong biên (padding 12), không giao `avoid`, thử tối đa 30 lần.
- `refuseStage(count:number) -> {label:string, scale:number, yesScale:number, showAlt:boolean}` — `showAlt` true khi count >= 3.
- `resolveRandom(answers, questions, rand) -> answers` — thay lựa chọn có `random:true` bằng một lựa chọn khác ngẫu nhiên.
- `summarize(answers, questions) -> string[]` — các nhãn ngắn theo thứ tự câu hỏi.
- [ ] Test: getRecipient (`'?to=Lan'`→`'Lan'`, `''`→fallback, `'?to=%3Cb%3E'`→`'<b>'` chuỗi thô), dodgePosition (100 lần trong biên, không giao avoid), refuseStage(3).showAlt===true, summarize.
- [ ] `node --test tests` FAIL → implement → PASS → commit.

### Task 2: Giao diện + luồng màn
**Files:** Create `index.html`, `styles.css`, `config.js`, `app.js`
**Consumes:** Task 1. Màn: `invite` → (`alt` sau 3 lần) → `reschedule` | `decline-final`; `invite` → `yes` → `quiz` (từng thẻ) → `ticket`.
- [ ] Hướng mỹ thuật theo design-taste-frontend, tông vàng.
- [ ] Tên gán bằng `textContent`. Từ chối: `pointerdown` gọi dodge + đếm, `click` bị chặn.
- [ ] Kiểm tra trong trình duyệt (desktop + mobile 375px).

### Task 3: Ghi log + README
**Files:** Create `track.js`, `apps-script.gs`, `README.md`
- `track(action:string, detail?:object)` — POST `{time, to, session, action, detail}` dạng `text/plain`, `mode:'no-cors'`, nuốt lỗi.
- [ ] Gọi `track` tại: mở thiệp, mỗi lần từ chối, đồng ý, hẹn hôm khác (ngày), từ chối thật, mỗi câu trả lời, vé cuối.
- [ ] README: các bước tạo Sheet, dán script, Deploy web app (Anyone), dán URL vào `config.js`, deploy GitHub Pages.
- [ ] Commit.

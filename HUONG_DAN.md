# 🎯 HƯỚNG DẪN SỬ DỤNG NHANH

## ✅ Đã Build Xong!

Extension đã được build thành công vào thư mục `dist/`. Giờ bạn có thể sử dụng ngay!

## 🔥 TÍNH NĂNG MỚI:

### 1. ✨ **TỰ ĐỘNG SCROLL & SCAN!**
Extension sẽ **tự động scroll xuống** và scan posts mà **KHÔNG CẦN BẠN LÀM GÌ**! 🎉

### 2. 🎨 **OVERLAY UI ĐẸP MẮT!**
Hiển thị **tiến trình real-time** với:
- Progress bar mượt mà
- Stats cập nhật liên tục
- Nút Pause/Resume
- Nút Stop
- Design đẹp, chuyên nghiệp

→ Chi tiết: [AUTO_SCROLL_GUIDE.md](AUTO_SCROLL_GUIDE.md) | [OVERLAY_GUIDE.md](OVERLAY_GUIDE.md)

---

## 📋 CÁC BƯỚC LOAD EXTENSION

### Bước 1: Mở Chrome Extensions
- Mở Chrome
- Gõ vào thanh địa chỉ: **`chrome://extensions/`**
- Nhấn Enter

### Bước 2: Bật Developer Mode
- Tìm công tắc **"Developer mode"** ở góc **trên bên phải**
- Bật nó lên (chuyển sang màu xanh)
- Bạn sẽ thấy xuất hiện 3 nút mới

### Bước 3: Load Extension
1. Click nút **"Load unpacked"** (góc trên trái)
2. Một cửa sổ chọn thư mục hiện ra
3. Điều hướng đến: `C:\Users\Nguyen Duy Bach\Desktop\chrome-extension\scanner-social`
4. **Chọn thư mục `dist`** (quan trọng!)
5. Click **"Select Folder"**

✅ Extension sẽ xuất hiện với tên **"Facebook Post Scanner"**

---

## 🎮 CÁCH SỬ DỤNG

### 1. Scan Posts trên Facebook

1. Mở tab mới, vào: **https://www.facebook.com/**
2. **KHÔNG CẦN LÀM GÌ THÊM!** 🎉
   - Extension tự động scroll xuống
   - Tự động scan posts
   - Lưu posts có từ khóa: "tuyển dụng", "job", "intern"
3. Mở Console (F12) để xem tiến trình real-time

💡 **Magic!** Extension sẽ scroll ~20 lần trong ~40-50 giây!

### 2. Xem Posts đã Scan

1. Click vào **icon extension** trên thanh công cụ Chrome (góc trên phải)
2. Một tab mới sẽ mở ra với **Scanner UI đầy màu sắc**
3. Bạn sẽ thấy:
   - 📊 Tổng số posts đã scan
   - 🔍 Thanh tìm kiếm
   - 📱 Các post cards đẹp mắt

### 3. Tìm Kiếm Posts

- Gõ từ khóa vào thanh search
- Kết quả lọc **real-time** (ngay lập tức)
- Ví dụ: gõ "frontend" sẽ chỉ hiện posts có chữ "frontend"

### 4. Mở Post Gốc trên Facebook

- **Click vào bất kỳ post card nào**
- Tab mới tự động mở đúng post đó trên Facebook
- Bạn có thể comment, like, share ngay!

---

## 🛠️ LỆNH PHÁT TRIỂN

```bash
# Build extension (sau khi sửa code)
pnpm build

# Dev mode (preview UI)
pnpm dev
```

### Sau khi build lại:
1. Vào `chrome://extensions/`
2. Click nút **reload** (🔄) trên extension
3. Refresh Facebook tab nếu cần

---

## 🎨 TÙY CHỈNH

### Đổi từ khóa tìm kiếm

Mở file: `src/content/content.ts` (dòng 8)

```typescript
const KEYWORDS = ["tuyển dụng", "job", "intern"];
```

Thêm/xóa từ khóa, sau đó chạy `pnpm build`

### Đổi màu giao diện

Mở file: `src/pages/Scanner/index.css` (dòng 14)

```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

Đổi màu gradient theo ý thích!

---

## ❓ TROUBLESHOOTING

### Không thấy extension sau khi load?
- Đảm bảo chọn thư mục **`dist`** (không phải thư mục gốc)
- Kiểm tra có lỗi đỏ trong `chrome://extensions/` không

### Không có posts nào hiện ra?
- Vào Facebook và **cuộn xuống** feed
- Mở Console (F12) xem có log "🔍 Starting Facebook post scan..." không
- Đảm bảo đang ở trang feed chính của Facebook

### Extension không hoạt động sau khi sửa code?
```bash
pnpm build                      # Build lại
# Vào chrome://extensions/
# Click reload (🔄)
# Refresh Facebook page (F5)
```

---

## 🎉 DEMO WORKFLOW

```
1. Vào Facebook → Cuộn xuống feed
2. Extension tự động scan posts có từ khóa
3. Click icon extension → Mở Scanner UI
4. Gõ "intern" vào search → Lọc posts
5. Click post card → Mở Facebook
6. Done! 🚀
```

---

## 📞 HỖ TRỢ

**Console logs:** F12 → Console tab
**Service worker logs:** `chrome://extensions/` → Click "service worker"

---

**Chúc bạn scan posts hiệu quả!** 🎯
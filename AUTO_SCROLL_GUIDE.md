# 🚀 AUTO-SCROLL FEATURE - HƯỚNG DẪN

## ✨ Tính năng mới: TỰ ĐỘNG SCAN KHÔNG CẦN SCROLL TAY!

Extension giờ đây sẽ **tự động scroll** xuống Facebook feed và scan tất cả posts mà không cần bạn phải làm gì!

---

## 🎯 Cách hoạt động:

### 1. **Auto-Scroll Thông minh**
- ✅ Tự động scroll xuống từng bước
- ✅ Đợi Facebook load posts mới
- ✅ Scan posts có từ khóa
- ✅ Lưu vào storage
- ✅ Lặp lại cho đến khi hết posts

### 2. **MutationObserver**
- 👀 Theo dõi khi Facebook thêm posts mới vào DOM
- 🔄 Tự động scan ngay khi phát hiện posts mới
- ⚡ Không bỏ sót bất kỳ post nào

### 3. **Điều kiện dừng thông minh**
Extension tự động dừng khi:
- 🏁 Đã scroll đủ số lần cấu hình (mặc định: 20 lần)
- 📭 3 lần scroll liên tiếp không tìm thấy post mới
- 📄 Đã scroll đến cuối trang

---

## ⚙️ CẤU HÌNH

### Mặc định (có thể thay đổi):

```typescript
const AUTO_SCROLL_CONFIG = {
  enabled: true,                    // Bật/tắt auto-scroll
  maxScrolls: 20,                   // Số lần scroll tối đa
  scrollInterval: 2000,             // 2 giây giữa mỗi lần scroll
  scrollDistance: 800,              // Scroll 800px mỗi lần
  stopIfNoNewPosts: 3,              // Dừng nếu 3 lần không có post mới
  minPostsBeforeScroll: 5,          // Tối thiểu posts trước khi scroll
};
```

### Để thay đổi config:

1. Mở file: `src/content/content.ts`
2. Tìm dòng ~10-18 (phần `AUTO_SCROLL_CONFIG`)
3. Sửa các giá trị theo ý muốn
4. Chạy: `pnpm build`
5. Reload extension trong Chrome

---

## 📊 Console Logs - Theo dõi tiến trình:

Khi extension chạy, bạn sẽ thấy logs trong Console (F12):

```
🎯 Facebook Post Scanner initialized!
🔍 Searching for keywords: [tuyển dụng, job, intern]
🔍 Starting Facebook post scan...
📊 Total posts found: 15
✅ Saved 3 new posts with keywords
📈 Total unique posts scanned: 3
✨ Scan complete!
👀 Setting up MutationObserver...
✅ MutationObserver active
🚀 Starting auto-scroll...
⚙️ Config: Max 20 scrolls, 2000ms interval
📜 Auto-scroll 1/20 - Scrolling...
📜 Auto-scroll 2/20 - Scrolling...
...
🏁 Auto-scroll completed: Reached max scrolls (20)
✅ Total posts scanned: 15
```

---

## 🎮 CÁC TÌNH HUỐNG SỬ DỤNG

### **Tình huống 1: Scan nhanh (5-10 posts)**
```typescript
maxScrolls: 5,              // Chỉ scroll 5 lần
scrollInterval: 1500,       // 1.5 giây mỗi lần
stopIfNoNewPosts: 2,        // Dừng sớm
```

### **Tình huống 2: Scan sâu (nhiều posts)**
```typescript
maxScrolls: 50,             // Scroll nhiều lần
scrollInterval: 3000,       // 3 giây (an toàn hơn)
stopIfNoNewPosts: 5,        // Kiên nhẫn hơn
```

### **Tình huống 3: Scan siêu nhanh (test)**
```typescript
maxScrolls: 3,              
scrollInterval: 1000,       
scrollDistance: 500,        
```

### **Tình huống 4: Tắt auto-scroll (quay về chế độ cũ)**
```typescript
enabled: false,             // Chỉ scan khi scroll tay
```

---

## 🔧 WORKFLOW MỚI

### Trước đây:
```
1. Vào Facebook
2. Cuộn xuống TAY
3. Extension scan
4. Lặp lại bước 2-3
```

### Bây giờ:
```
1. Vào Facebook
2. ☕ Ngồi chờ (hoặc làm việc khác)
3. Extension tự scroll + scan
4. Done! 🎉
```

---

## ⚡ TIPS & TRICKS

### 1. **Xem tiến trình real-time**
- Mở Console (F12)
- Xem logs để biết extension đang làm gì

### 2. **Pause auto-scroll**
- Tắt tab Facebook
- Extension tự dừng khi tab không visible

### 3. **Kích hoạt lại**
- Reload trang Facebook
- Hoặc switch back vào tab

### 4. **Tối ưu hiệu suất**
- Nếu máy chậm: tăng `scrollInterval` lên 3000-4000ms
- Nếu máy nhanh: giảm xuống 1500ms

### 5. **Scan toàn bộ feed**
- Set `maxScrolls: 100`
- Set `scrollInterval: 3000`
- Đi làm việc khác, để extension chạy 😎

---

## 🐛 TROUBLESHOOTING

### **Extension scroll quá nhanh**
→ Tăng `scrollInterval` lên 3000-4000ms

### **Bị Facebook phát hiện spam**
→ Giảm `maxScrolls`, tăng `scrollInterval`

### **Không scroll tự động**
→ Kiểm tra `enabled: true` trong config

### **Dừng giữa chừng**
→ Kiểm tra Console có lỗi không
→ Có thể đã hết posts hoặc đến cuối trang

### **Quá nhiều posts duplicate**
→ Đây là normal, extension tự filter duplicates

---

## 📈 KẾT QUẢ KỲ VỌNG

### Với config mặc định (20 scrolls):
- ⏱️ **Thời gian:** ~40-50 giây
- 📊 **Posts scan:** 50-100 posts (tùy Facebook)
- ✅ **Posts khớp:** 5-20 posts (tùy từ khóa)

### Với maxScrolls = 50:
- ⏱️ **Thời gian:** ~2-3 phút
- 📊 **Posts scan:** 150-250 posts
- ✅ **Posts khớp:** 15-40 posts

---

## 🎨 BONUS: Console UI

Logs được thiết kế đẹp với emoji:
- 🎯 Initialization
- 🔍 Scanning
- 📊 Statistics
- ✅ Success
- 🏁 Completion
- 🚀 Auto-scroll
- 👀 Observer
- 📜 Progress

→ Trông pro hơn nhiều! 😎

---

## 🔐 PRIVACY & SAFETY

✅ **An toàn 100%:**
- Không gửi data đi đâu
- Chỉ scan trong trình duyệt
- Lưu local storage
- Facebook không biết bạn đang scan

⚠️ **Lưu ý:**
- Không spam quá nhanh (Facebook có rate limit)
- Recommended: maxScrolls ≤ 50
- Không scroll 24/7

---

## 🚀 QUICK START

### Ngay lập tức (dùng config mặc định):

```bash
# 1. Build
pnpm build

# 2. Reload extension trong chrome://extensions/

# 3. Vào Facebook → Tự động scan!
```

### Custom config:

```bash
# 1. Sửa src/content/content.ts (dòng 10-18)
# 2. Build
pnpm build

# 3. Reload extension
# 4. Test!
```

---

**Enjoy your automatic scanning! 🎉**

Giờ bạn có thể ngồi nhâm nhi cafe trong khi extension làm việc! ☕✨
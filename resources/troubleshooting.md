# Lỗi thường gặp & Cách xử lý

Đây là danh sách lỗi phổ biến khi vibe coding. Mỗi lỗi có cách xử lý cụ thể.

---

## Lỗi setup

### "Command not found: npm" hoặc "node is not recognized"

**Nguyên nhân**: Chưa cài Node.js

**Cách sửa**:
```
Tôi chưa cài Node.js. Hướng dẫn tôi cài đi.
```
Hoặc tự cài: Vào nodejs.org → Download → Cài đặt → Restart Claude Code.

---

### "EACCES: permission denied"

**Nguyên nhân**: Không đủ quyền tạo file/thư mục

**Cách sửa**:
```
Gặp lỗi permission denied khi [hành động]. Sửa giúp.
```
Trên Windows: Chạy Claude Code bằng "Run as Administrator"

---

### "Port 3000 already in use"

**Nguyên nhân**: Có app khác đang dùng cổng 3000

**Cách sửa**:
```
Port 3000 đang bị dùng. Đổi sang port khác hoặc tắt process đang dùng port 3000.
```

---

## Lỗi giao diện

### Trang trắng (blank page)

**Nguyên nhân**: Code có lỗi khiến trang không render được

**Cách sửa**:
1. Mở Console (F12) → xem lỗi đỏ
2. Copy lỗi → paste cho AI:
```
Trang web trắng xóa. Console hiện lỗi:
[paste lỗi]
Sửa giúp.
```

---

### Giao diện bị vỡ / lệch

**Nguyên nhân**: CSS conflict hoặc responsive chưa đúng

**Cách sửa**:
```
Giao diện bị vỡ layout trên [desktop/mobile].
[Mô tả cụ thể: phần nào bị lệch, phần nào chồng lên nhau]
```

---

### Font chữ/icon không hiển thị

**Nguyên nhân**: Chưa import font hoặc icon library

**Cách sửa**:
```
Font chữ đang hiện mặc định, không đúng font [tên font].
Icon cũng không hiện, chỉ thấy ô vuông trống.
```

---

## Lỗi API

### "401 Unauthorized"

**Nguyên nhân**: API key sai hoặc hết hạn

**Cách sửa**:
```
API trả về 401 Unauthorized. Kiểm tra API key có đúng không.
Key: [key của bạn]
```
Kiểm tra: Key copy đúng chưa? Có khoảng trắng thừa? Key còn hạn?

---

### "429 Too Many Requests"

**Nguyên nhân**: Gọi API quá nhiều lần, vượt giới hạn

**Cách sửa**:
```
API trả về 429 rate limit. Thêm caching để giảm số lần gọi API.
Lưu data vào local, chỉ refresh khi user bấm nút.
```

---

### "CORS error"

**Nguyên nhân**: Trình duyệt chặn gọi API từ frontend

**Cách sửa**:
```
Gặp lỗi CORS khi gọi [tên API]. Chuyển API call sang server-side.
```
AI sẽ tạo API route ở backend thay vì gọi trực tiếp từ trình duyệt.

---

### "Network Error" / "Failed to fetch"

**Nguyên nhân**: Không kết nối được API server

**Cách sửa**:
1. Kiểm tra internet
2. Kiểm tra URL API đúng chưa
3. API server có đang hoạt động không
```
Gọi API bị network error. Kiểm tra URL và kết nối giúp.
```

---

### Data trả về undefined / NaN

**Nguyên nhân**: API trả data format khác expected

**Cách sửa**:
```
Dashboard hiển thị "NaN" hoặc "undefined" thay vì số.
Kiểm tra data format từ API và sửa cách parse data.
```

---

## Lỗi deploy

### "Build failed" trên Vercel

**Nguyên nhân**: Code có lỗi mà local không phát hiện

**Cách sửa**:
1. Xem log lỗi trên Vercel dashboard
2. Copy lỗi → paste cho AI:
```
Deploy Vercel bị build failed. Log lỗi:
[paste lỗi từ Vercel]
```

---

### API không hoạt động sau deploy

**Nguyên nhân**: Environment variables chưa set trên Vercel

**Cách sửa**:
```
App đã deploy nhưng API không hoạt động. Có thể chưa set
environment variables trên Vercel. Hướng dẫn tôi cấu hình.
```
Kiểm tra: Vercel → Project → Settings → Environment Variables

---

### Trang 404 sau deploy

**Nguyên nhân**: Routing chưa cấu hình đúng cho Vercel

**Cách sửa**:
```
Deploy xong, trang chính OK nhưng các trang con bị 404.
Cấu hình routing cho Vercel giúp.
```

---

## Lỗi Git

### "Your local changes would be overwritten"

**Nguyên nhân**: Có thay đổi chưa commit

**Cách sửa**:
```
Git báo local changes would be overwritten. Commit changes rồi tiếp tục.
```

---

### Push bị rejected

**Nguyên nhân**: Code trên GitHub mới hơn code trên máy

**Cách sửa**:
```
Git push bị rejected. Pull code mới từ GitHub rồi push lại.
```

---

## Lỗi Claude Code

### AI sửa mãi không đúng (lặp vòng)

**Cách sửa**:
```
Dừng lại. Bạn đã thử sửa [số] lần mà vẫn không đúng.
Hãy đọc lại toàn bộ file [tên file] từ đầu, hiểu cấu trúc,
rồi viết lại phần [phần bị lỗi] từ đầu thay vì patch.
```

Hoặc thử AI khác: Copy vấn đề → hỏi ChatGPT → mang gợi ý về Claude Code.

---

### AI tạo file ở sai vị trí

**Cách sửa**:
```
File [tên file] đang ở [vị trí sai]. Di chuyển về [vị trí đúng].
```

---

### Server tự tắt / crash

**Cách sửa**:
```
Server bị tắt. Chạy lại và kiểm tra xem có lỗi gì khiến server crash.
```

---

## Mẹo tổng quát

### Khi không biết lỗi gì

1. Mở Console (F12) → copy lỗi đỏ
2. Check Network tab → có request đỏ không?
3. Mô tả cho AI: "Tôi thấy [hiện tượng], mong đợi [kết quả], console hiện [lỗi]"

### Khi AI đi sai hướng

```
Dừng lại. Quay lại commit [tên commit đang tốt].
Bắt đầu lại [tính năng] bằng cách khác.
```

### Khi hết ý

```
Tôi đang cố [mục tiêu] nhưng gặp vấn đề [vấn đề].
Bạn có gợi ý cách tiếp cận khác không?
```

# Mẫu Prompt cho Vibe Coder

Đây là các "công thức" prompt bạn có thể dùng đi dùng lại. Thay phần trong `[ngoặc vuông]` bằng thông tin của bạn.

---

## Khởi tạo dự án

### Tạo dự án mới
```
Tạo dự án cho [mô tả sản phẩm].
Tôi muốn [tính năng 1], [tính năng 2], [tính năng 3].
Phong cách: [mô tả style - hiện đại/tối giản/sáng/tối].
Dùng mock data trước, kết nối API thực sau.
Sau khi tạo xong, chạy cho tôi xem.
```

### Tạo từ PRD
```
Đây là mô tả sản phẩm của tôi:

[paste PRD]

Hãy tạo dự án theo mô tả này. Bắt đầu với [tính năng ưu tiên].
```

---

## Thiết kế giao diện

### Mô tả layout
```
Tạo trang [tên trang] với layout:
- Phía trên: [mô tả header]
- Bên trái: [mô tả sidebar]
- Giữa: [mô tả nội dung chính]
- Phía dưới: [mô tả footer]
Phong cách: [style mong muốn]
```

### Tích hợp từ Lovable
```
Đây là giao diện tôi thiết kế bằng Lovable:
[paste code hoặc đính kèm ảnh]
Hãy tích hợp vào dự án của tôi.
Giữ nguyên style đẹp, tổ chức lại code cho gọn gàng.
```

### Responsive
```
Làm [trang/component] responsive:
- Desktop: [mô tả]
- Tablet: [mô tả]
- Mobile: [mô tả]
```

---

## Kết nối API

### Kết nối API mới
```
Kết nối [tên API] vào dự án.
API key: [key]
Tôi muốn lấy: [dữ liệu gì]
Hiển thị tại: [vị trí trên dashboard]
```

### Thêm caching
```
Thêm caching cho API calls:
- Lưu data sau mỗi lần gọi
- Chỉ gọi API mới khi bấm Refresh hoặc mỗi [thời gian]
- Hiển thị "Cập nhật lần cuối: [thời gian]"
```

---

## Thêm tính năng

### Thêm component
```
Thêm [component] vào [vị trí].
Hiển thị: [nội dung]
Style: [mô tả]
Khi [hành động] thì [kết quả]
```

### Thêm biểu đồ
```
Thêm biểu đồ [loại: line/bar/pie/radar] hiển thị [data gì].
Trục X: [gì], Trục Y: [gì]
Mỗi [nhóm] là 1 [đường/cột] khác màu.
Hover hiện tooltip chi tiết.
```

### Thêm form
```
Tạo form [mục đích] với các trường:
- [Trường 1]: [loại input - text/select/date]
- [Trường 2]: [loại input]
Nút Submit: [label], màu [màu]
Sau submit: [hành động]
```

---

## Sửa lỗi

### Copy-paste lỗi
```
Tôi gặp lỗi này, sửa giúp:
[paste lỗi]
```

### Mô tả lỗi
```
[Phần nào] đang [trạng thái hiện tại].
Tôi muốn nó [trạng thái mong muốn].
Lỗi này xuất hiện sau khi [hành động gần nhất].
```

### Reset và thử lại
```
Dừng lại. Quên code hiện tại đi.
Tôi muốn [mô tả lại từ đầu].
Đọc lại code, hiểu cấu trúc, rồi sửa từ gốc.
```

---

## Quản lý dự án

### Commit
```
Commit code với message "[mô tả thay đổi]"
```

### Rollback
```
Code đang hỏng. Quay lại commit "[tên commit]".
```

### Tạo CLAUDE.md
```
Tạo file CLAUDE.md cho dự án với:
- Quy tắc: [liệt kê quy tắc]
- Stack: [công nghệ dùng]
- Style: [phong cách giao diện]
- API: [API đang dùng]
```

---

## Deploy

### Deploy Vercel
```
Deploy dự án lên Vercel.
Cấu hình environment variables:
- [KEY_1] = [value]
- [KEY_2] = [value]
```

### Push update
```
Push code mới lên GitHub để Vercel tự deploy.
Commit message: "[mô tả update]"
```

---

## Plan Mode

### Yêu cầu lên kế hoạch
```
Tôi muốn [tính năng phức tạp].
Lên kế hoạch trước, cho tôi xem bạn định làm gì rồi tôi duyệt.
```

### Duyệt kế hoạch
```
OK, bắt đầu đi. [Hoặc: Bỏ bước X, thêm bước Y]
```

---

## CIAO - Nhắc nhở

Khi viết prompt, nhớ 4 yếu tố:

- **C**ontext: Bạn đang làm gì?
- **I**ntent: Bạn muốn gì?
- **A**ction: AI cần làm gì?
- **O**utput: Kết quả trông như thế nào?

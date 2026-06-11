# Sàn Gỗ Open Frontend

Bộ khung Frontend Next.js cho website Sàn Gỗ Open, dựng theo prompt thiết kế full site.

## Có sẵn

- Header/Footer đồng bộ toàn site
- Mobile sticky bottom: Gọi / Zalo / Báo giá
- Trang chủ
- Về chúng tôi
- Sản phẩm
- Chi tiết sản phẩm theo slug
- Tin tức/Cẩm nang
- Chi tiết bài viết theo slug
- Liên hệ
- Báo giá với bảng tính dự toán động
- Thi công sàn gỗ
- Dự án
- Chi tiết dự án theo slug
- Giỏ hàng báo giá tạm
- Chính sách bảo hành
- Hợp tác đại lý / nhà thầu
- Chính sách bảo mật / Điều khoản dịch vụ
- Sitemap và robots cơ bản
- Dữ liệu mẫu trong thư mục `data/`

## Chạy local

```bash
npm install
npm run dev
```

Mở: `http://localhost:3000`

## Build

```bash
npm run build
npm run start
```

## Đẩy GitHub

```bash
git init
git add .
git commit -m "Initial Sango Open frontend"
git branch -M main
git remote add origin <link-repo-github>
git push -u origin main
```

## Deploy Vercel

1. Vào Vercel
2. Add New Project
3. Import GitHub Repository
4. Giữ default settings
5. Deploy

## Giai đoạn sau

Thay dữ liệu mẫu trong `data/products.ts`, `data/posts.ts`, `data/projects.ts` bằng API từ WordPress/WooCommerce.

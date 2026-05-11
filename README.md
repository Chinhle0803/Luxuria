# Website Cửa Hàng Trang Sức - Nhóm 09

Dự án Website bán trang sức được xây dựng với kiến trúc Client-Server, sử dụng **React (Vite)** cho Frontend và **Node.js/Express** cho Backend.

## Các Tính Năng Nổi Bật

- **Xác thực người dùng:** Đăng nhập, đăng ký, quản lý hồ sơ cá nhân.
- **Sản phẩm:** Danh sách sản phẩm, chi tiết sản phẩm, lọc và tìm kiếm theo danh mục.
- **Giỏ hàng & Thanh toán:** Thêm/bớt sản phẩm, quản lý giỏ hàng, đặt hàng (checkout).
- **Lịch sử đơn hàng:** Theo dõi tình trạng các đơn hàng đã đặt.
- **Đánh giá & Bình luận (Review):** Cho phép người dùng đánh giá sản phẩm.

## 🛠️ Công Nghệ Sử Dụng

### Frontend
- **React.js (Vite):** Xây dựng giao diện người dùng.
- **CSS / CSS Modules:** Quản lý stylesheet.
- **React Router DOM:** Quản lý điều hướng.

### Backend
- **Node.js & Express.js:** Xây dựng RESTful API.
- **Mongoose / MongoDB:** Thao tác với cơ sở dữ liệu.

## Cài Đặt & Chạy Dự Án (Local)

### 1. Cài đặt Backend
```bash
cd backend
npm install
npm start
# Server chạy tại http://localhost:5000 
```

### 2. Cài đặt Frontend
```bash
cd fontend
npm install
npm run dev
# Mở trình duyệt Web tại URL do Vite cung cấp
```

## 📂 Kiến Trúc Thư Mục

- `/backend`: Chứa mã nguồn server API (Controllers, Models, Routers, ...).
- `/frontend`: Chứa mã nguồn giao diện build bằng Vite, React components, pages, contexts.

## 👥 Nhóm Thực Hiện
- **Nhóm 09** - Môn học Phát Triển Giao Diện Người Dùng (PTGDUD)

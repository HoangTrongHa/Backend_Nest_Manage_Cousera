# 📚 Hướng Dẫn Các Câu Lệnh - NestJS + Prisma

## 🚀 Khởi Chạy Dự Án

### Cài đặt dependencies
```bash
npm install
```

### Chạy ứng dụng ở chế độ development
```bash
npm run start:dev
```
- Ứng dụng sẽ chạy tại: http://localhost:3000
- Swagger API docs: http://localhost:3000/api

### Chạy ứng dụng ở chế độ production
```bash
npm run build
npm run start:prod
```

---

## 🗄️ Prisma Database Commands

### 1. Generate Prisma Client
```bash
npm run prisma:generate
```
hoặc
```bash
npx prisma generate
```
- Tạo Prisma Client từ schema
- **Chạy sau khi thay đổi** `prisma/schema.prisma`

### 2. Tạo Migration (Cập nhật database schema)
```bash
npm run prisma:migrate
```
hoặc
```bash
npx prisma migrate dev --name ten_migration
```
- Tạo migration mới khi thay đổi schema
- Ví dụ: `npx prisma migrate dev --name add_teacher_table`

### 3. Apply Migration (Production)
```bash
npm run prisma:migrate:deploy
```
- Áp dụng migration trong môi trường production

### 4. Mở Prisma Studio (Database GUI)
```bash
npm run prisma:studio
```
- Mở giao diện web để xem/chỉnh sửa database
- Chạy tại: http://localhost:5555

### 5. Seed Database (Thêm dữ liệu mẫu)
```bash
npm run prisma:seed
```
hoặc
```bash
npx prisma db seed
```
- Chạy file `prisma/seed.ts` để thêm dữ liệu mẫu

### 6. Reset Database (XÓA TẤT CẢ và seed lại)
```bash
npx prisma migrate reset
```
- ⚠️ **CẢNH BÁO**: Xóa tất cả dữ liệu
- Chạy lại tất cả migrations
- Tự động chạy seed

### 7. Setup Database từ đầu
```bash
npm run db:setup
```
- Chạy generate + migrate + seed một lúc

---

## 🛠️ Các Lệnh Khác

### Format code
```bash
npm run format
```

### Lint code
```bash
npm run lint
```

### Run tests
```bash
npm run test
npm run test:watch
npm run test:cov
```

### Build project
```bash
npm run build
```

---

## 📖 Quy Trình Làm Việc Thông Thường

### Lần đầu tiên setup dự án:
```bash
# 1. Cài đặt packages
npm install

# 2. Tạo file .env và cấu hình DATABASE_URL
# DATABASE_URL="postgresql://user:password@localhost:5432/dbname"

# 3. Setup database
npm run db:setup

# 4. Chạy ứng dụng
npm run start:dev
```

### Khi thay đổi Prisma Schema:
```bash
# 1. Sửa file prisma/schema.prisma
# 2. Tạo migration
npx prisma migrate dev --name ten_thay_doi

# 3. Generate Prisma Client (thường tự động chạy sau migrate)
npm run prisma:generate
```

### Khi muốn xem/sửa dữ liệu:
```bash
npm run prisma:studio
```

### Khi muốn reset database và thêm lại dữ liệu mẫu:
```bash
npx prisma migrate reset
# Hoặc
npx prisma db push --force-reset
npm run prisma:seed
```

---

## 🎯 API Endpoints

Sau khi chạy `npm run start:dev`, bạn có thể truy cập:

### Swagger UI (Tài liệu API tự động)
- URL: http://localhost:3000/api
- Xem tất cả endpoints, thử nghiệm API

### Teachers API
- `GET    /teachers` - Lấy danh sách giáo viên (có pagination, filter)
- `GET    /teachers/:id` - Lấy thông tin 1 giáo viên
- `POST   /teachers` - Tạo giáo viên mới
- `PATCH  /teachers/:id` - Cập nhật giáo viên
- `DELETE /teachers/:id` - Xóa giáo viên

### Courses API
- `GET    /courses` - Lấy danh sách khóa học
- `GET    /courses/:id` - Lấy thông tin 1 khóa học
- `POST   /courses` - Tạo khóa học mới
- `PATCH  /courses/:id` - Cập nhật khóa học
- `DELETE /courses/:id` - Xóa khóa học

---

## 🔍 Test API với cURL hoặc Postman

### Lấy danh sách giáo viên
```bash
curl http://localhost:3000/teachers
```

### Tạo giáo viên mới
```bash
curl -X POST http://localhost:3000/teachers \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test Teacher",
    "email": "test@example.com",
    "bio": "Test bio",
    "isActive": true
  }'
```

---

## ❓ Troubleshooting

### Lỗi khi chạy seed:
```bash
# Reset và chạy lại
npx prisma migrate reset
```

### Lỗi Prisma Client không đồng bộ:
```bash
npm run prisma:generate
```

### Xóa database và tạo lại từ đầu:
```bash
npx prisma migrate reset
```

### Kiểm tra database connection:
```bash
npx prisma db pull
```

---

## 📝 Ghi Chú

- **Development**: Luôn dùng `npm run start:dev` để auto-reload
- **Database**: Mọi thay đổi schema phải tạo migration
- **Seed**: Chỉ chạy seed khi cần dữ liệu mẫu
- **Prisma Studio**: Tool tốt nhất để xem/sửa data trực tiếp

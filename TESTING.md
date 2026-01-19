# 🧪 Testing Guide - Muối Deutsch Backend

## 📝 Mục lục
1. [Setup Database](#1-setup-database)
2. [Cài đặt Dependencies](#2-cài-đặt-dependencies)
3. [Chạy Migrations & Seed](#3-chạy-migrations--seed)
4. [Test Prisma Client](#4-test-prisma-client)
5. [Troubleshooting](#5-troubleshooting)

---

## 1. Setup Database

### Option A: Sử dụng PostgreSQL Local

**Windows (PostgreSQL đã cài):**
```powershell
# Kiểm tra PostgreSQL đang chạy
Get-Service postgresql*

# Tạo database
psql -U postgres
CREATE DATABASE muoi_deutsch;
\q
```

**Hoặc sử dụng pgAdmin:**
- Mở pgAdmin
- Right-click Databases → Create → Database
- Name: `muoi_deutsch`
- Owner: `postgres`

### Option B: Sử dụng Docker (Recommended)

```powershell
# Tạo và chạy PostgreSQL container
docker run --name muoi-postgres `
  -e POSTGRES_PASSWORD=postgres `
  -e POSTGRES_DB=muoi_deutsch `
  -p 5432:5432 `
  -d postgres:16-alpine

# Kiểm tra container đang chạy
docker ps
```

---

## 2. Cài đặt Dependencies

```powershell
# Di chuyển vào thư mục managert
cd D:\Working\stitch_german_course_levels_page\managert

# Cài đặt tất cả packages
npm install

# Hoặc dùng pnpm (nếu có)
pnpm install
```

**Packages quan trọng được cài:**
- `@prisma/client` - Prisma Client
- `prisma` - Prisma CLI (dev dependency)
- `class-validator`, `class-transformer` - Validation
- `@nestjs/swagger` - API Documentation
- `slugify` - Tạo URL-friendly slugs

---

## 3. Chạy Migrations & Seed

### Bước 1: Tạo file .env (nếu chưa có)

```powershell
# File .env đã được tạo tự động với nội dung:
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/muoi_deutsch?schema=public"
```

**Chỉnh sửa nếu cần:**
- Đổi `postgres:postgres` thành `username:password` của bạn
- Đổi `localhost:5432` nếu DB ở server khác
- Đổi `muoi_deutsch` thành tên database của bạn

### Bước 2: Generate Prisma Client

```powershell
npm run prisma:generate
```

**Output mong đợi:**
```
✔ Generated Prisma Client to .\node_modules\@prisma\client
```

### Bước 3: Chạy Migration

```powershell
npm run prisma:migrate
```

**Nhập tên migration khi được hỏi:**
```
Enter a name for the new migration: › init
```

**Output mong đợi:**
```
✔ Generated Prisma Client
✔ Database synchronized with Prisma schema
```

### Bước 4: Seed Database

```powershell
npm run prisma:seed
```

**Output mong đợi:**
```
🌱 Starting seed...
✅ Created teachers
✅ Created courses
🎉 Seed completed successfully!
```

### 🚀 One-Command Setup (Khuyên dùng)

```powershell
# Chạy tất cả các bước trên cùng lúc
npm run db:setup
```

---

## 4. Test Prisma Client

### Option A: Sử dụng Prisma Studio (Visual Tool)

```powershell
npm run prisma:studio
```

**Mở browser tự động:** http://localhost:5555

**Bạn sẽ thấy:**
- 📊 Bảng `courses` với 4 khóa học (A1, A2, B1, B2)
- 👨‍🏫 Bảng `teachers` với 2 giáo viên
- 🔗 Relations giữa courses và teachers

### Option B: Test bằng TypeScript Script

**Tạo file test:** `test-prisma.ts`

```typescript
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🧪 Testing Prisma Client...\n');

  // 1. Đếm số courses
  const courseCount = await prisma.course.count();
  console.log(`📚 Total courses: ${courseCount}`);

  // 2. Lấy tất cả courses với teacher
  const courses = await prisma.course.findMany({
    include: {
      teacher: true,
    },
  });

  console.log('\n📖 Courses List:');
  courses.forEach((course) => {
    console.log(`  - ${course.level}: ${course.title}`);
    console.log(`    Teacher: ${course.teacher?.name || 'No teacher'}`);
    console.log(`    Students: ${course.currentStudents}/${course.maxStudents}`);
  });

  // 3. Tìm course theo level
  const a1Courses = await prisma.course.findMany({
    where: { level: 'A1' },
  });
  console.log(`\n🔍 A1 Courses found: ${a1Courses.length}`);

  // 4. Test search với slug
  const foundCourse = await prisma.course.findUnique({
    where: { slug: 'tieng-duc-co-ban-a1' },
  });
  console.log(`\n✅ Found by slug: ${foundCourse?.title}`);

  console.log('\n✨ All tests passed!');
}

main()
  .catch((e) => {
    console.error('❌ Error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
```

**Chạy test:**
```powershell
npx ts-node test-prisma.ts
```

### Option C: Test trong Node REPL

```powershell
node
```

```javascript
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// Test query
prisma.course.findMany().then(console.log);

// Đóng connection
prisma.$disconnect();
```

---

## 5. Troubleshooting

### ❌ Error: "Can't reach database server"

**Nguyên nhân:** PostgreSQL không chạy hoặc connection string sai

**Fix:**
```powershell
# Kiểm tra PostgreSQL service
Get-Service postgresql*

# Hoặc kiểm tra Docker container
docker ps -a

# Restart container nếu cần
docker start muoi-postgres
```

### ❌ Error: "Environment variable not found: DATABASE_URL"

**Fix:**
```powershell
# Tạo file .env trong thư mục managert
echo 'DATABASE_URL="postgresql://postgres:postgres@localhost:5432/muoi_deutsch?schema=public"' > .env
```

### ❌ Error: "P1003: Database does not exist"

**Fix:**
```powershell
# Tạo database bằng psql
psql -U postgres -c "CREATE DATABASE muoi_deutsch;"
```

### ❌ Error: Migration failed

**Fix:**
```powershell
# Reset database (⚠️ XÓA TẤT CẢ DATA)
npm run prisma:migrate -- reset

# Sau đó chạy lại
npm run db:setup
```

### ❌ Error: "Prisma Client not generated"

**Fix:**
```powershell
npm run prisma:generate
```

---

## 📊 Kiểm tra kết quả

### ✅ Checklist

Sau khi setup thành công, bạn phải thấy:

- [ ] File `.env` có `DATABASE_URL`
- [ ] Thư mục `prisma/migrations/` có migration files
- [ ] `node_modules/@prisma/client` được generate
- [ ] Prisma Studio mở được và hiển thị data
- [ ] Database có 3 tables: `courses`, `teachers`, `enrollments`
- [ ] Có 4 courses và 2 teachers trong database

### 📈 Expected Data

**Teachers Table:**
| id | name | email |
|-----|---------------|--------------------------|
| ... | Frau Schmidt | schmidt@muoideutsch.com |
| ... | Herr Müller | muller@muoideutsch.com |

**Courses Table:**
| level | title | slug | currentStudents | maxStudents |
|-------|----------------------|---------------------------|-----------------|-------------|
| A1 | Tiếng Đức Cơ Bản A1 | tieng-duc-co-ban-a1 | 8 | 12 |
| A2 | Tiếng Đức Sơ Cấp A2 | tieng-duc-so-cap-a2 | 5 | 12 |
| B1 | Tiếng Đức Trung Cấp B1 | tieng-duc-trung-cap-b1 | 3 | 10 |
| B2 | Tiếng Đức Trung Cao Cấp B2 | tieng-duc-trung-cao-cap-b2 | 2 | 10 |

---

## 🚀 Next Steps

Sau khi test thành công:

1. **Tạo Service & Controller** cho Course module
2. **Setup Swagger** documentation
3. **Tạo REST API endpoints**
4. **Viết Unit Tests**
5. **Viết E2E Tests**

---

## 📝 Useful Commands

```powershell
# Xem schema trong database
npm run prisma:studio

# Generate Prisma Client sau khi sửa schema
npm run prisma:generate

# Tạo migration mới
npm run prisma:migrate

# Reset database (⚠️ Xóa hết data)
npx prisma migrate reset

# Format schema file
npx prisma format

# Validate schema
npx prisma validate
```

---

**Created**: January 2026  
**Last Updated**: January 2026  
**Maintainer**: Muối Deutsch Development Team

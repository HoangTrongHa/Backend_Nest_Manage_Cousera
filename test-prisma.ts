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
    console.log(`    Price: ${course.price.toLocaleString('vi-VN')} VNĐ`);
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

  // 5. Đếm teachers
  const teacherCount = await prisma.teacher.count();
  console.log(`\n👨‍🏫 Total teachers: ${teacherCount}`);

  // 6. Test filter active courses
  const activeCourses = await prisma.course.count({
    where: { isActive: true },
  });
  console.log(`\n✨ Active courses: ${activeCourses}`);

  console.log('\n✅ All tests passed!');
}

main()
  .catch((e) => {
    console.error('❌ Error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

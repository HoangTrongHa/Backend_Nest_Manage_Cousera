import { PrismaClient, CourseLevel } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting seed...');

  // Create Teachers
  const teacher1 = await prisma.teacher.create({
    data: {
      name: 'Dr. Schmidt Müller',
      email: 'schmidt.muller@german-center.com',
      bio: 'Giảng viên bản ngữ người Đức với hơn 15 năm kinh nghiệm giảng dạy tiếng Đức cho người nước ngoài. Tốt nghiệp Đại học Heidelberg chuyên ngành Ngôn ngữ học. Chuyên về các khóa học từ A1 đến A2.',
      avatar: 'https://i.pravatar.cc/300?img=12',
      isActive: true,
    },
  });

  const teacher2 = await prisma.teacher.create({
    data: {
      name: 'Prof. Anna Weber',
      email: 'anna.weber@german-center.com',
      bio: 'Tiến sĩ Ngôn ngữ học từ Đại học Goethe Frankfurt. Chuyên gia về giảng dạy tiếng Đức trình độ trung và cao cấp (B1-C2). Có kinh nghiệm làm giám khảo thi chứng chỉ Goethe-Zertifikat.',
      avatar: 'https://i.pravatar.cc/300?img=47',
      isActive: true,
    },
  });

  const teacher3 = await prisma.teacher.create({
    data: {
      name: 'Nguyễn Minh Hà',
      email: 'nguyen.ha@german-center.com',
      bio: 'Thạc sĩ Ngôn ngữ Đức tại Đại học Humboldt Berlin. 10 năm kinh nghiệm giảng dạy tại Việt Nam. Hiểu rõ tâm lý và khó khăn của người Việt khi học tiếng Đức.',
      avatar: 'https://i.pravatar.cc/300?img=32',
      isActive: true,
    },
  });

  console.log('✅ Created teachers');

  // Create Courses
  const courses = [
    {
      level: CourseLevel.A1,
      title: 'Tiếng Đức Cơ Bản A1',
      slug: 'tieng-duc-co-ban-a1',
      description:
        'Khóa học dành cho người mới bắt đầu. Học cách chào hỏi, giới thiệu bản thân và giao tiếp cơ bản hàng ngày.',
      longDescription:
        'Khóa học Tiếng Đức A1 được thiết kế đặc biệt cho những người mới bắt đầu học tiếng Đức. Bạn sẽ được trang bị những kiến thức nền tảng về ngữ pháp, từ vựng và kỹ năng giao tiếp cơ bản. Sau khi hoàn thành khóa học, bạn có thể hiểu và sử dụng các cụm từ quen thuộc trong cuộc sống hàng ngày, giới thiệu bản thân và người khác, hỏi và trả lời các câu hỏi về thông tin cá nhân cơ bản.',
      duration: '8 tuần',
      sessions: 24,
      price: 3500000,
      schedule: 'Thứ 2, 4, 6 - 18h00-20h00',
      features: [
        'Giáo viên bản ngữ',
        'Lớp nhỏ (tối đa 12 học viên)',
        'Tài liệu học tập miễn phí',
        'Chứng chỉ hoàn thành',
      ],
      curriculum: [
        'Chào hỏi và giới thiệu bản thân',
        'Số đếm và thời gian',
        'Gia đình và bạn bè',
        'Hoạt động hàng ngày',
        'Mua sắm và đặt hàng',
        'Ngữ pháp cơ bản',
      ],
      teacherId: teacher1.id,
      startDate: new Date('2026-02-01'),
      maxStudents: 12,
      currentStudents: 8,
    },
    {
      level: CourseLevel.A2,
      title: 'Tiếng Đức Sơ Cấp A2',
      slug: 'tieng-duc-so-cap-a2',
      description:
        'Xây dựng sự tự tin trong giao tiếp. Học cách thảo luận về sở thích, công việc và kế hoạch tương lai.',
      longDescription:
        'Khóa học A2 giúp bạn nâng cao khả năng giao tiếp tiếng Đức trong các tình huống thường gặp. Bạn sẽ học cách mô tả kinh nghiệm, sự kiện, ước mơ và kế hoạch tương lai. Khóa học tập trung vào việc phát triển kỹ năng nghe, nói, đọc, viết một cách cân bằng.',
      duration: '10 tuần',
      sessions: 30,
      price: 4200000,
      schedule: 'Thứ 3, 5, 7 - 19h00-21h00',
      features: [
        'Giáo viên bản ngữ có kinh nghiệm',
        'Thực hành giao tiếp thực tế',
        'Luyện thi A2 Goethe',
        'Học liệu đa phương tiện',
      ],
      curriculum: [
        'Thì quá khứ và tương lai',
        'Mô tả sở thích và hoạt động giải trí',
        'Công việc và nghề nghiệp',
        'Du lịch và phương tiện giao thông',
        'Sức khỏe và thể thao',
        'Viết email và thư đơn giản',
      ],
      teacherId: teacher1.id,
      startDate: new Date('2026-02-10'),
      maxStudents: 12,
      currentStudents: 5,
    },
    {
      level: CourseLevel.B1,
      title: 'Tiếng Đức Trung Cấp B1',
      slug: 'tieng-duc-trung-cap-b1',
      description:
        'Sử dụng tiếng Đức độc lập. Thảo luận ý kiến, viết văn bản và hiểu các chủ đề phức tạp hơn.',
      longDescription:
        'Ở cấp độ B1, bạn sẽ đạt được sự tự tin để sử dụng tiếng Đức một cách độc lập trong hầu hết các tình huống. Bạn có thể hiểu những ý chính trong các văn bản rõ ràng về những chủ đề quen thuộc, xử lý hầu hết các tình huống có thể xảy ra khi du lịch, và tạo ra văn bản đơn giản về các chủ đề quen thuộc hoặc quan tâm cá nhân.',
      duration: '12 tuần',
      sessions: 36,
      price: 5000000,
      schedule: 'Thứ 2, 4, 6 - 18h30-20h30',
      features: [
        'Giáo viên chuyên về B1',
        'Luyện thi Goethe-Zertifikat B1',
        'Thực hành với người bản ngữ',
        'Tài liệu thi thử',
      ],
      curriculum: [
        'Ngữ pháp nâng cao',
        'Thảo luận về các chủ đề xã hội',
        'Viết bài luận và báo cáo',
        'Đọc hiểu văn bản phức tạp',
        'Trình bày ý kiến và lập luận',
        'Văn hóa và phong tục Đức',
      ],
      teacherId: teacher2.id,
      startDate: new Date('2026-03-01'),
      maxStudents: 10,
      currentStudents: 3,
    },
    {
      level: CourseLevel.B2,
      title: 'Tiếng Đức Trung Cao Cấp B2',
      slug: 'tieng-duc-trung-cao-cap-b2',
      description:
        'Thành thạo nâng cao. Trình độ chuyên nghiệp, thảo luận về chủ đề trừu tượng và viết văn bản phức tạp.',
      longDescription:
        'B2 là trình độ cao cấp cho phép bạn sử dụng tiếng Đức một cách lưu loát và tự nhiên trong môi trường chuyên nghiệp. Bạn có thể hiểu các ý chính của văn bản phức tạp về cả chủ đề cụ thể và trừu tượng, bao gồm các cuộc thảo luận kỹ thuật trong lĩnh vực chuyên môn của mình.',
      duration: '14 tuần',
      sessions: 42,
      price: 6500000,
      schedule: 'Thứ 3, 5, 7 - 18h00-20h30',
      features: [
        'Giảng viên chuyên gia',
        'Chuẩn bị thi Goethe-Zertifikat B2',
        'Thực hành chuyên sâu',
        'Mock tests hàng tuần',
      ],
      curriculum: [
        'Ngữ pháp cấu trúc phức tạp',
        'Viết báo cáo và thuyết trình chuyên nghiệp',
        'Phân tích văn bản học thuật',
        'Thảo luận chủ đề xã hội và chính trị',
        'Kỹ năng đàm phán và tranh luận',
        'Văn hóa kinh doanh Đức',
      ],
      teacherId: teacher2.id,
      startDate: new Date('2026-03-15'),
      maxStudents: 10,
      currentStudents: 2,
    },
  ];

  for (const courseData of courses) {
    await prisma.course.create({
      data: courseData,
    });
  }

  console.log('✅ Created courses');
  console.log('🎉 Seed completed successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

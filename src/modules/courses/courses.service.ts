import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { CourseLevel } from '@prisma/client';
import slugify from 'slugify';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';
import { QueryCourseDto } from './dto/query-course.dto';
import {
  CourseResponseDto,
  PaginatedCourseResponseDto,
} from './dto/course-response.dto';

@Injectable()
export class CoursesService {
  constructor(private readonly prisma: PrismaService) {}

  /**
   * Create a new course
   */
  async create(createCourseDto: CreateCourseDto): Promise<CourseResponseDto> {
    const slug = this.generateSlug(
      createCourseDto.title,
      createCourseDto.level,
    );

    // Check if slug already exists
    const existingCourse = await this.prisma.course.findUnique({
      where: { slug },
    });

    if (existingCourse) {
      throw new ConflictException(
        `Course with slug "${slug}" already exists`,
      );
    }

    const course = await this.prisma.course.create({
      data: {
        ...createCourseDto,
        slug,
      },
      include: {
        teacher: true,
      },
    });

    return this.mapToCourseResponse(course);
  }

  /**
   * Find all courses with pagination and filtering
   */
  async findAll(
    query: QueryCourseDto,
  ): Promise<PaginatedCourseResponseDto> {
    const {
      page = 1,
      limit = 10,
      level,
      isActive,
      teacherId,
      search,
      sortBy = 'createdAt',
      sortOrder = 'desc',
    } = query;

    const skip = (page - 1) * limit;

    // Build where clause
    const where: any = {};

    if (level) {
      where.level = level;
    }

    if (typeof isActive === 'boolean') {
      where.isActive = isActive;
    }

    if (teacherId) {
      where.teacherId = teacherId;
    }

    if (search) {
      where.OR = [
        { title: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } },
        { longDescription: { contains: search, mode: 'insensitive' } },
      ];
    }

    // Execute query with pagination
    const [courses, total] = await Promise.all([
      this.prisma.course.findMany({
        where,
        skip,
        take: limit,
        orderBy: { [sortBy]: sortOrder },
        include: {
          teacher: true,
        },
      }),
      this.prisma.course.count({ where }),
    ]);

    const totalPages = Math.ceil(total / limit);

    return {
      data: courses.map(this.mapToCourseResponse),
      meta: {
        total,
        page,
        limit,
        totalPages,
      },
    };
  }

  /**
   * Find one course by ID
   */
  async findOne(id: string): Promise<CourseResponseDto> {
    const course = await this.prisma.course.findUnique({
      where: { id },
      include: {
        teacher: true,
        enrollments: true,
      },
    });

    if (!course) {
      throw new NotFoundException(`Course with ID "${id}" not found`);
    }

    return this.mapToCourseResponse(course);
  }

  /**
   * Find one course by slug
   */
  async findBySlug(slug: string): Promise<CourseResponseDto> {
    const course = await this.prisma.course.findUnique({
      where: { slug },
      include: {
        teacher: true,
        enrollments: true,
      },
    });

    if (!course) {
      throw new NotFoundException(`Course with slug "${slug}" not found`);
    }

    return this.mapToCourseResponse(course);
  }

  /**
   * Update a course
   */
  async update(
    id: string,
    updateCourseDto: UpdateCourseDto,
  ): Promise<CourseResponseDto> {
    // Check if course exists
    await this.findOne(id);

    // If title or level changed, regenerate slug
    let slug: string | undefined;
    if (updateCourseDto.title || updateCourseDto.level) {
      const course = await this.prisma.course.findUnique({
        where: { id },
      });

      slug = this.generateSlug(
        updateCourseDto.title || course!.title,
        updateCourseDto.level || course!.level,
      );

      // Check if new slug conflicts with another course
      const existingCourse = await this.prisma.course.findUnique({
        where: { slug },
      });

      if (existingCourse && existingCourse.id !== id) {
        throw new ConflictException(
          `Course with slug "${slug}" already exists`,
        );
      }
    }

    const updatedCourse = await this.prisma.course.update({
      where: { id },
      data: {
        ...updateCourseDto,
        ...(slug && { slug }),
      },
      include: {
        teacher: true,
      },
    });

    return this.mapToCourseResponse(updatedCourse);
  }

  /**
   * Delete a course
   */
  async remove(id: string): Promise<void> {
    // Check if course exists
    await this.findOne(id);

    await this.prisma.course.delete({
      where: { id },
    });
  }

  /**
   * Generate slug from title and level
   */
  private generateSlug(title: string, level: CourseLevel): string {
    const baseSlug = slugify(title, {
      lower: true,
      strict: true,
      locale: 'vi',
    });

    return `${baseSlug}-${level.toLowerCase()}`;
  }

  /**
   * Map Prisma course to response DTO
   */
  private mapToCourseResponse(course: any): CourseResponseDto {
    return {
      id: course.id,
      title: course.title,
      slug: course.slug,
      level: course.level,
      description: course.description,
      longDescription: course.longDescription,
      shortDescription: course.shortDescription,
      duration: course.duration,
      schedule: course.schedule,
      price: course.price,
      discountPrice: course.discountPrice,
      maxStudents: course.maxStudents,
      startDate: course.startDate,
      features: course.features,
      curriculum: course.curriculum,
      prerequisites: course.prerequisites,
      targetAudience: course.targetAudience,
      isActive: course.isActive,
      teacherId: course.teacherId,
      teacher: course.teacher
        ? {
            id: course.teacher.id,
            name: course.teacher.name,
            title: course.teacher.title,
            bio: course.teacher.bio,
            avatar: course.teacher.avatar,
            specializations: course.teacher.specializations,
          }
        : undefined,
      createdAt: course.createdAt,
      updatedAt: course.updatedAt,
    };
  }
}

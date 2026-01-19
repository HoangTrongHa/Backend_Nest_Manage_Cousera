import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateTeacherDto } from './dto/create-teacher.dto';
import { UpdateTeacherDto } from './dto/update-teacher.dto';
import { QueryTeacherDto } from './dto/query-teacher.dto';
import {
  TeacherResponseDto,
  PaginatedTeacherResponseDto,
} from './dto/teacher-response.dto';

@Injectable()
export class TeachersService {
  constructor(private readonly prisma: PrismaService) {}

  /**
   * Create a new teacher
   */
  async create(
    createTeacherDto: CreateTeacherDto,
  ): Promise<TeacherResponseDto> {
    // Check if email already exists
    const existingTeacher = await this.prisma.teacher.findUnique({
      where: { email: createTeacherDto.email },
    });

    if (existingTeacher) {
      throw new ConflictException(
        `Teacher with email "${createTeacherDto.email}" already exists`,
      );
    }

    const teacher = await this.prisma.teacher.create({
      data: createTeacherDto,
      include: {
        courses: {
          select: {
            id: true,
            title: true,
            slug: true,
            level: true,
            isActive: true,
          },
        },
      },
    });

    return this.mapToTeacherResponse(teacher);
  }

  /**
   * Find all teachers with pagination and filtering
   */
  async findAll(
    query: QueryTeacherDto,
  ): Promise<PaginatedTeacherResponseDto> {
    const {
      page = 1,
      limit = 10,
      isActive,
      search,
      sortBy = 'createdAt',
      sortOrder = 'desc',
    } = query;

    const skip = (page - 1) * limit;

    // Build where clause
    const where: any = {};

    if (typeof isActive === 'boolean') {
      where.isActive = isActive;
    }

    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { email: { contains: search, mode: 'insensitive' } },
      ];
    }

    // Execute query with pagination
    const [teachers, total] = await Promise.all([
      this.prisma.teacher.findMany({
        where,
        skip,
        take: limit,
        orderBy: {
          [sortBy]: sortOrder,
        },
        include: {
          courses: {
            select: {
              id: true,
              title: true,
              slug: true,
              level: true,
              isActive: true,
            },
          },
        },
      }),
      this.prisma.teacher.count({ where }),
    ]);

    const totalPages = Math.ceil(total / limit);

    return {
      data: teachers.map((teacher) => this.mapToTeacherResponse(teacher)),
      meta: {
        total,
        page,
        limit,
        totalPages,
      },
    };
  }

  /**
   * Find one teacher by ID
   */
  async findOne(id: string): Promise<TeacherResponseDto> {
    const teacher = await this.prisma.teacher.findUnique({
      where: { id },
      include: {
        courses: {
          select: {
            id: true,
            title: true,
            slug: true,
            level: true,
            isActive: true,
          },
        },
      },
    });

    if (!teacher) {
      throw new NotFoundException(`Teacher with ID "${id}" not found`);
    }

    return this.mapToTeacherResponse(teacher);
  }

  /**
   * Update a teacher
   */
  async update(
    id: string,
    updateTeacherDto: UpdateTeacherDto,
  ): Promise<TeacherResponseDto> {
    // Check if teacher exists
    const existingTeacher = await this.prisma.teacher.findUnique({
      where: { id },
    });

    if (!existingTeacher) {
      throw new NotFoundException(`Teacher with ID "${id}" not found`);
    }

    // If updating email, check if new email already exists
    if (
      updateTeacherDto.email &&
      updateTeacherDto.email !== existingTeacher.email
    ) {
      const emailExists = await this.prisma.teacher.findUnique({
        where: { email: updateTeacherDto.email },
      });

      if (emailExists) {
        throw new ConflictException(
          `Teacher with email "${updateTeacherDto.email}" already exists`,
        );
      }
    }

    const teacher = await this.prisma.teacher.update({
      where: { id },
      data: updateTeacherDto,
      include: {
        courses: {
          select: {
            id: true,
            title: true,
            slug: true,
            level: true,
            isActive: true,
          },
        },
      },
    });

    return this.mapToTeacherResponse(teacher);
  }

  /**
   * Remove a teacher
   */
  async remove(id: string): Promise<void> {
    const teacher = await this.prisma.teacher.findUnique({
      where: { id },
      include: {
        _count: {
          select: { courses: true },
        },
      },
    });

    if (!teacher) {
      throw new NotFoundException(`Teacher with ID "${id}" not found`);
    }

    // Check if teacher has courses
    if (teacher._count.courses > 0) {
      throw new ConflictException(
        `Cannot delete teacher. Teacher is assigned to ${teacher._count.courses} course(s)`,
      );
    }

    await this.prisma.teacher.delete({
      where: { id },
    });
  }

  /**
   * Map database model to response DTO
   */
  private mapToTeacherResponse(teacher: any): TeacherResponseDto {
    return {
      id: teacher.id,
      name: teacher.name,
      email: teacher.email,
      bio: teacher.bio,
      avatar: teacher.avatar,
      isActive: teacher.isActive,
      createdAt: teacher.createdAt,
      updatedAt: teacher.updatedAt,
      courses: teacher.courses,
      courseCount: teacher.courses?.length || 0,
    };
  }
}

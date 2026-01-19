import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { CourseLevel } from '@prisma/client';

export class TeacherResponseDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  name: string;

  @ApiPropertyOptional()
  title?: string;

  @ApiPropertyOptional()
  bio?: string;

  @ApiPropertyOptional()
  avatar?: string;

  @ApiPropertyOptional({ type: [String] })
  specializations?: string[];
}

export class CourseResponseDto {
  @ApiProperty()
  id: string;

  @ApiProperty({ enum: CourseLevel })
  level: CourseLevel;

  @ApiProperty()
  title: string;

  @ApiProperty()
  slug: string;

  @ApiProperty()
  description: string;

  @ApiProperty()
  longDescription: string;

  @ApiPropertyOptional()
  shortDescription?: string;

  @ApiProperty()
  duration: string;

  @ApiProperty()
  schedule: string;

  @ApiProperty()
  price: number;

  @ApiPropertyOptional()
  discountPrice?: number;

  @ApiProperty()
  maxStudents: number;

  @ApiPropertyOptional()
  startDate?: Date;

  @ApiProperty({ type: [String] })
  features: string[];

  @ApiProperty({ type: [String] })
  curriculum: string[];

  @ApiPropertyOptional({ type: [String] })
  prerequisites?: string[];

  @ApiPropertyOptional({ type: [String] })
  targetAudience?: string[];

  @ApiProperty()
  isActive: boolean;

  @ApiProperty()
  teacherId: string;

  @ApiPropertyOptional({ type: TeacherResponseDto })
  teacher?: TeacherResponseDto;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;
}

export class PaginationMetaDto {
  @ApiProperty()
  total: number;

  @ApiProperty()
  page: number;

  @ApiProperty()
  limit: number;

  @ApiProperty()
  totalPages: number;
}

export class PaginatedCourseResponseDto {
  @ApiProperty({ type: [CourseResponseDto] })
  data: CourseResponseDto[];

  @ApiProperty({ type: PaginationMetaDto })
  meta: PaginationMetaDto;
}

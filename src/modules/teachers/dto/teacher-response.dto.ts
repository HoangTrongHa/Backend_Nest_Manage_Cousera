import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CourseInfoDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  title: string;

  @ApiProperty()
  slug: string;

  @ApiProperty()
  level: string;

  @ApiProperty()
  isActive: boolean;
}

export class TeacherResponseDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  name: string;

  @ApiProperty()
  email: string;

  @ApiPropertyOptional()
  bio?: string;

  @ApiPropertyOptional()
  avatar?: string;

  @ApiProperty()
  isActive: boolean;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;

  @ApiPropertyOptional({ type: [CourseInfoDto] })
  courses?: CourseInfoDto[];

  @ApiPropertyOptional()
  courseCount?: number;
}

export class PaginatedTeacherResponseDto {
  @ApiProperty({ type: [TeacherResponseDto] })
  data: TeacherResponseDto[];

  @ApiProperty({
    example: {
      total: 100,
      page: 1,
      limit: 10,
      totalPages: 10,
    },
  })
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

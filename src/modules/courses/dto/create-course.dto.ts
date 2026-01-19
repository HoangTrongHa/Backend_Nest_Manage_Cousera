import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsString,
  IsEnum,
  IsInt,
  IsBoolean,
  IsArray,
  IsOptional,
  IsDateString,
  IsUrl,
  Min,
  Max,
  MinLength,
  MaxLength,
  IsUUID,
} from 'class-validator';
import { CourseLevel } from '@prisma/client';

export class CreateCourseDto {
  @ApiProperty({
    enum: CourseLevel,
    description: 'Course level (A1, A2, B1, B2, C1, C2)',
    example: 'A1',
  })
  @IsEnum(CourseLevel, { message: 'Cấp độ khóa học không hợp lệ' })
  level: CourseLevel;

  @ApiProperty({
    description: 'Course title',
    example: 'Tiếng Đức Cơ Bản A1',
    minLength: 5,
    maxLength: 200,
  })
  @IsString({ message: 'Tiêu đề phải là chuỗi ký tự' })
  @MinLength(5, { message: 'Tiêu đề phải có ít nhất 5 ký tự' })
  @MaxLength(200, { message: 'Tiêu đề không được vượt quá 200 ký tự' })
  title: string;

  @ApiProperty({
    description: 'Short description (100-300 characters)',
    example:
      'Khóa học dành cho người mới bắt đầu. Học cách chào hỏi, giới thiệu bản thân.',
    minLength: 100,
    maxLength: 300,
  })
  @IsString({ message: 'Mô tả ngắn phải là chuỗi ký tự' })
  @MinLength(100, { message: 'Mô tả ngắn phải có ít nhất 100 ký tự' })
  @MaxLength(300, { message: 'Mô tả ngắn không được vượt quá 300 ký tự' })
  description: string;

  @ApiProperty({
    description: 'Detailed long description',
    example:
      'Khóa học Tiếng Đức A1 được thiết kế đặc biệt cho những người mới bắt đầu học tiếng Đức...',
    minLength: 50,
  })
  @IsString({ message: 'Mô tả chi tiết phải là chuỗi ký tự' })
  @MinLength(50, { message: 'Mô tả chi tiết phải có ít nhất 50 ký tự' })
  longDescription: string;

  @ApiProperty({
    description: 'Course duration',
    example: '8 tuần',
    maxLength: 50,
  })
  @IsString({ message: 'Thời lượng phải là chuỗi ký tự' })
  @MaxLength(50, { message: 'Thời lượng không được vượt quá 50 ký tự' })
  duration: string;

  @ApiProperty({
    description: 'Number of sessions',
    example: 24,
    minimum: 1,
    maximum: 1000,
  })
  @IsInt({ message: 'Số buổi học phải là số nguyên' })
  @Min(1, { message: 'Số buổi học phải lớn hơn hoặc bằng 1' })
  @Max(1000, { message: 'Số buổi học không được vượt quá 1000' })
  sessions: number;

  @ApiProperty({
    description: 'Course price in VND',
    example: 3500000,
    minimum: 0,
    maximum: 1000000000,
  })
  @IsInt({ message: 'Học phí phải là số nguyên' })
  @Min(0, { message: 'Học phí phải lớn hơn hoặc bằng 0' })
  @Max(1000000000, { message: 'Học phí không được vượt quá 1,000,000,000 VNĐ' })
  price: number;

  @ApiProperty({
    description: 'Class schedule',
    example: 'Thứ 2, 4, 6 - 18h00-20h00',
    maxLength: 200,
  })
  @IsString({ message: 'Lịch học phải là chuỗi ký tự' })
  @MaxLength(200, { message: 'Lịch học không được vượt quá 200 ký tự' })
  schedule: string;

  @ApiProperty({
    description: 'List of course features',
    example: ['Giáo viên bản ngữ', 'Lớp nhỏ (tối đa 12 học viên)'],
    type: [String],
  })
  @IsArray({ message: 'Đặc điểm khóa học phải là mảng' })
  @IsString({ each: true, message: 'Mỗi đặc điểm phải là chuỗi ký tự' })
  features: string[];

  @ApiProperty({
    description: 'Course curriculum/topics',
    example: ['Chào hỏi và giới thiệu', 'Số đếm và thời gian'],
    type: [String],
  })
  @IsArray({ message: 'Chương trình học phải là mảng' })
  @IsString({ each: true, message: 'Mỗi chủ đề phải là chuỗi ký tự' })
  curriculum: string[];

  @ApiPropertyOptional({
    description: 'Is course active/available for enrollment',
    example: true,
    default: true,
  })
  @IsOptional()
  @IsBoolean({ message: 'Trạng thái hoạt động phải là giá trị boolean' })
  isActive?: boolean;

  @ApiPropertyOptional({
    description: 'Maximum number of students',
    example: 12,
    default: 12,
    minimum: 1,
    maximum: 30,
  })
  @IsOptional()
  @IsInt({ message: 'Số học viên tối đa phải là số nguyên' })
  @Min(1, { message: 'Số học viên tối đa phải lớn hơn hoặc bằng 1' })
  @Max(30, { message: 'Số học viên tối đa không được vượt quá 30' })
  maxStudents?: number;

  @ApiPropertyOptional({
    description: 'Course start date (ISO 8601)',
    example: '2026-02-01T00:00:00Z',
  })
  @IsOptional()
  @IsDateString({}, { message: 'Ngày bắt đầu phải có định dạng ngày hợp lệ' })
  startDate?: string;

  @ApiPropertyOptional({
    description: 'Course end date (ISO 8601)',
    example: '2026-04-01T00:00:00Z',
  })
  @IsOptional()
  @IsDateString({}, { message: 'Ngày kết thúc phải có định dạng ngày hợp lệ' })
  endDate?: string;

  @ApiPropertyOptional({
    description: 'Course thumbnail image URL',
    example: 'https://example.com/images/course-a1.jpg',
  })
  @IsOptional()
  @IsUrl({}, { message: 'URL hình ảnh không hợp lệ' })
  thumbnailUrl?: string;

  @ApiPropertyOptional({
    description: 'Teacher UUID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @IsOptional()
  @IsUUID('4', { message: 'ID giáo viên không hợp lệ' })
  teacherId?: string;
}

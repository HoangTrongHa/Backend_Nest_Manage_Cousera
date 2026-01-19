import { PartialType, ApiPropertyOptional } from '@nestjs/swagger';
import { CreateCourseDto } from './create-course.dto';
import { IsOptional, IsString, MinLength, MaxLength } from 'class-validator';

export class UpdateCourseDto extends PartialType(CreateCourseDto) {
  @ApiPropertyOptional({
    description: 'URL-friendly slug (will be auto-generated if not provided)',
    example: 'tieng-duc-co-ban-a1',
  })
  @IsOptional()
  @IsString()
  @MinLength(5)
  @MaxLength(200)
  slug?: string;
}

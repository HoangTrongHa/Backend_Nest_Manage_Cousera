import { Course as PrismaCourse } from '@prisma/client';

export class Course implements PrismaCourse {
  id: string;
  level: 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
  title: string;
  slug: string;
  description: string;
  longDescription: string;
  duration: string;
  sessions: number;
  price: number;
  schedule: string;
  features: string[];
  curriculum: string[];
  isActive: boolean;
  maxStudents: number;
  currentStudents: number;
  startDate: Date | null;
  endDate: Date | null;
  thumbnailUrl: string | null;
  teacherId: string | null;
  createdAt: Date;
  updatedAt: Date;
}

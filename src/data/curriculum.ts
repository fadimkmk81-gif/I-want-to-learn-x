import { PRIMARY_MIDDLE_LESSONS } from './curriculumPrimaryMiddle';
import { HIGH_UNI_LESSONS } from './curriculumHighUni';
import { Lesson } from '../types';

export const ALL_LESSONS: Lesson[] = [
  ...PRIMARY_MIDDLE_LESSONS,
  ...HIGH_UNI_LESSONS,
];

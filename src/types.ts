export type Language = 'en' | 'ar' | 'he' | 'fr';

export type AppView = 'home' | 'studies' | 'audio' | 'lab' | 'difficulty';

export type StageId = 'elementary' | 'middle' | 'high' | 'university';

export type SectorId =
  | 'math'
  | 'science'
  | 'languages'
  | 'humanities'
  | 'technology'
  | 'skills';

export type LocalizedText = Record<Language, string>;
export type LocalizedList = Record<Language, string[]>;

export interface QuizQuestion {
  id: string;
  question: LocalizedText;
  options: LocalizedList;
  correctIndex: number;
  hint: LocalizedText;
  explanation: LocalizedText;
}

export interface Lesson {
  id: string;
  stage: StageId;
  sector: SectorId;
  durationMinutes: number;
  title: LocalizedText;
  summary: LocalizedText;
  sentences: LocalizedList;
  simplifiedSentences: LocalizedList;
  keyConcept: LocalizedText;
  tutorTip: LocalizedText;
  quiz: QuizQuestion[];
}

export interface AccommodationSettings {
  dyslexiaSpacing: boolean;
  bionicAnchors: boolean;
  stepByStepChunking: boolean;
  calmTint: boolean;
  readingRuler: boolean;
  plainLanguage: boolean;
  slowAudio: boolean;
}

export type DifficultyProfileId =
  | 'dyslexia'
  | 'dyscalculia'
  | 'adhd'
  | 'auditory_language'
  | 'dysgraphia'
  | 'anxiety_executive';

export interface DifficultyProfile {
  id: DifficultyProfileId;
  title: LocalizedText;
  subtitle: LocalizedText;
  observedSigns: Record<StageId, LocalizedText>;
  multisensorySteps: LocalizedList;
  doPractices: LocalizedList;
  avoidPractices: LocalizedList;
  recommendedSettings: Partial<AccommodationSettings>;
}

export type ChallengeId =
  | 'reading_decoding'
  | 'number_sense'
  | 'focus_memory'
  | 'language_auditory'
  | 'writing_organization'
  | 'exam_anxiety';

export interface StudyProgress {
  completedLessonIds: string[];
  quizScores: Record<string, { correct: number; total: number }>;
  bookmarkedLessonIds: string[];
  tutorNotes: Record<string, string>;
}

export type TrackCategory = 'web' | 'backend' | 'mobile' | 'system' | 'data' | 'tools';

export type DifficultyLevel = 'Pemula' | 'Menengah' | 'Mahir';

export type EducationLevel =
  | ''
  | 'SD'
  | 'SMP'
  | 'SMA / SMK'
  | 'Kuliah'
  | 'Sudah Bekerja';

export type ReadingFontSize = 'sm' | 'md' | 'lg';

export interface LessonCard {
  title: string;
  body: string;
  code?: string;
  codeLabel?: string;
  tip?: string;
}

export interface QuizQuestion {
  id: string;
  type: 'mcq' | 'output' | 'fill';
  prompt: string;
  code?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Lesson {
  id: string;
  title: string;
  level: DifficultyLevel;
  xp: number;
  durationMin: number;
  summary: string;
  cards: LessonCard[];
  questions: QuizQuestion[];
}

export interface MiniProject {
  id: string;
  trackId: string;
  title: string;
  level: DifficultyLevel;
  goal: string;
  steps: string[];
  starter?: string;
}

export interface CheatsheetItem {
  syntax: string;
  desc: string;
  example?: string;
}

export interface Cheatsheet {
  trackId: string;
  trackName: string;
  accent: string;
  items: CheatsheetItem[];
}

export interface Track {
  id: string;
  name: string;
  badge: string;
  category: TrackCategory;
  accent: string;
  accentDark: string;
  tagline: string;
  description: string;
  lessons: Lesson[];
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon:
    | 'flame'
    | 'zap'
    | 'trophy'
    | 'book'
    | 'target'
    | 'star'
    | 'code'
    | 'award'
    | 'hammer'
    | 'bookmark'
    | 'note'
    | 'shield';
  color: string;
  condition: (stats: ProgressStats) => boolean;
}

export interface ProgressState {
  xp: number;
  streak: number;
  lastActiveDate: string | null;
  completedLessons: string[];
  perfectLessons: string[];
  bookmarkedLessons: string[];
  wrongQuestionIds: string[];
  completedProjects: string[];
  projectSteps: Record<string, number[]>;
  notes: Record<string, string>;
  dailyXp: number;
  dailyGoal: number;
  dailyDate: string;
  dailyHistory: Record<string, number>;
  streakFreezes: number;
  displayName: string;
  educationLevel: EducationLevel;
  avatarUrl: string;
  bio: string;
  unlockedAchievements: string[];
  soundEnabled: boolean;
  darkMode: boolean;
  activeTrackId: string;
  totalCorrect: number;
  totalAnswered: number;
  bossScores: Record<string, number>;
  flashcardMarks: Record<string, 'known' | 'review'>;
  lastLessonId: string | null;
}

export interface ProgressStats extends ProgressState {
  level: number;
  completedTracks: number;
  accuracy: number;
}

export interface ToastItem {
  id: string;
  title: string;
  message?: string;
  tone: 'xp' | 'badge' | 'level' | 'info' | 'warn';
}

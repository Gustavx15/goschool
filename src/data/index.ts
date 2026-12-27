import type { Achievement, DifficultyLevel, Track, TrackCategory } from './types';
import { TRACKS_CORE_A } from './tracksCoreA';
import { TRACKS_CORE_B1 } from './tracksCoreB1';
import { TRACKS_CORE_B2 } from './tracksCoreB2';
import { TRACKS_WEB_1 } from './tracksWeb1';
import { TRACKS_WEB_2 } from './tracksWeb2';
import { TRACKS_MOBILE_1 } from './tracksMobile1';
import { TRACKS_MOBILE_2 } from './tracksMobile2';
import { TRACKS_MODERN_A } from './tracksModernA';
import { TRACKS_MODERN_B } from './tracksModernB';
import { TRACKS_MODERN_C } from './tracksModernC';
import { TRACKS_MODERN_D } from './tracksModernD';
import { EXPAND_A } from './expandA';
import { EXPAND_B } from './expandB';
import { EXPAND_C } from './expandC';
import { EXPAND_D } from './expandD';
import { DEEP_A } from './deepA';
import { DEEP_B } from './deepB';
import { DEEP_C } from './deepC';
import { DEEP_D } from './deepD';
import { W3_DEPTH_WEB_A } from './w3DepthWebA';
import { W3_DEPTH_BACKEND_B } from './w3DepthBackendB';
import { W3_DEPTH_FRONTEND_C } from './w3DepthFrontendC';
import { W3_DEPTH_SYSTEMS_D } from './w3DepthSystemsD';
import { W3_DEPTH_MODERN_E } from './w3DepthModernE';
import { W3_DEPTH_WEB_F } from './w3DepthWebF';
import { W3_DEPTH_MOBILE_G } from './w3DepthMobileG';
import { W3_DEPTH_FINAL_H } from './w3DepthFinalH';
import { ZERO_START_A } from './zeroStartA';
import { ZERO_START_B } from './zeroStartB';
import { ZERO_START_C } from './zeroStartC';
import { ZERO_START_D } from './zeroStartD';
import { enrichTrackCurriculum } from './enrichCurriculum';

const LEVEL_ORDER: Record<DifficultyLevel, number> = {
  Pemula: 0,
  Menengah: 1,
  Mahir: 2,
};

const ALL_PACKS = [EXPAND_A, EXPAND_B, EXPAND_C, EXPAND_D, DEEP_A, DEEP_B, DEEP_C, DEEP_D];
const ZERO_START_CARDS: Record<string, typeof W3_DEPTH_WEB_A[string]> = {
  ...ZERO_START_A,
  ...ZERO_START_B,
  ...ZERO_START_C,
  ...ZERO_START_D,
};
const W3_DEPTH_CARDS: Record<string, typeof W3_DEPTH_WEB_A[string]> = {
  ...W3_DEPTH_WEB_A,
  ...W3_DEPTH_BACKEND_B,
  ...W3_DEPTH_FRONTEND_C,
  ...W3_DEPTH_SYSTEMS_D,
  ...W3_DEPTH_MODERN_E,
  ...W3_DEPTH_WEB_F,
  ...W3_DEPTH_MOBILE_G,
  ...W3_DEPTH_FINAL_H,
};

const BASE_TRACKS: Track[] = [
  ...TRACKS_CORE_A,
  ...TRACKS_CORE_B1,
  ...TRACKS_CORE_B2,
  ...TRACKS_WEB_1,
  ...TRACKS_WEB_2,
  ...TRACKS_MOBILE_1,
  ...TRACKS_MOBILE_2,
  ...TRACKS_MODERN_A,
  ...TRACKS_MODERN_B,
  ...TRACKS_MODERN_C,
  ...TRACKS_MODERN_D,
];

export const TRACKS: Track[] = BASE_TRACKS.map((track) => {
  const extras = ALL_PACKS.flatMap((pack) => pack[track.id] ?? []);
  const merged = [...track.lessons, ...extras]
    .sort((a, b) => LEVEL_ORDER[a.level] - LEVEL_ORDER[b.level])
    .map((lesson) => {
      const zeroCards = ZERO_START_CARDS[lesson.id] ?? [];
      const extraCards = W3_DEPTH_CARDS[lesson.id] ?? [];
      if (!zeroCards.length && !extraCards.length) return lesson;
      return { ...lesson, cards: [...zeroCards, ...lesson.cards, ...extraCards] };
    });
  return enrichTrackCurriculum({ ...track, lessons: merged });
});

export const CATEGORY_LABELS: Record<'all' | TrackCategory, string> = {
  all: 'Semua Bahasa',
  web: 'Web & UI',
  backend: 'Backend & API',
  mobile: 'Mobile',
  system: 'Sistem',
  data: 'Database',
  tools: 'DevTools & Cloud',
};

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'first-step',
    title: 'Langkah Pertama',
    description: 'Selesaikan 1 pelajaran pertamamu di GoSchool.',
    icon: 'star',
    color: '#FFC800',
    condition: (s) => s.completedLessons.length >= 1,
  },
  {
    id: 'xp-100',
    title: 'Pemanasan Seru',
    description: 'Kumpulkan total 100 XP dari belajar dan kuis.',
    icon: 'zap',
    color: '#1CB0F6',
    condition: (s) => s.xp >= 100,
  },
  {
    id: 'streak-3',
    title: 'Konsisten 3 Hari',
    description: 'Jaga streak belajar minimal 3 hari berturut-turut.',
    icon: 'flame',
    color: '#FF9600',
    condition: (s) => s.streak >= 3,
  },
  {
    id: 'streak-7',
    title: 'Seminggu Penuh',
    description: 'Pertahankan streak belajar selama 7 hari beruntun.',
    icon: 'flame',
    color: '#EA580C',
    condition: (s) => s.streak >= 7,
  },
  {
    id: 'streak-14',
    title: 'Dua Minggu Baja',
    description: 'Jaga streak belajar konsisten 14 hari berturut-turut.',
    icon: 'flame',
    color: '#DC2626',
    condition: (s) => s.streak >= 14,
  },
  {
    id: 'five-lessons',
    title: 'Rajin Ngulik',
    description: 'Selesaikan 5 pelajaran di bahasa apa pun.',
    icon: 'book',
    color: '#58CC02',
    condition: (s) => s.completedLessons.length >= 5,
  },
  {
    id: 'twenty-lessons',
    title: 'Pembelajar Serius',
    description: 'Tuntaskan 20 modul materi atau kuis.',
    icon: 'book',
    color: '#16A34A',
    condition: (s) => s.completedLessons.length >= 20,
  },
  {
    id: 'fifty-lessons',
    title: 'Ensiklopedia Berjalan',
    description: 'Tuntaskan 50 modul di GoSchool.',
    icon: 'award',
    color: '#0D9488',
    condition: (s) => s.completedLessons.length >= 50,
  },
  {
    id: 'hundred-lessons',
    title: 'Kolektor 100 Modul',
    description: 'Selesaikan 100 modul lintas bahasa pemrograman.',
    icon: 'trophy',
    color: '#0284C7',
    condition: (s) => s.completedLessons.length >= 100,
  },
  {
    id: 'first-track',
    title: 'Penakluk Jalur',
    description: 'Tamatkan 1 bahasa/teknologi secara penuh.',
    icon: 'trophy',
    color: '#FF9600',
    condition: (s) => s.completedTracks >= 1,
  },
  {
    id: 'polyglot',
    title: 'Calon Polyglot',
    description: 'Tamatkan minimal 3 jalur bahasa pemrograman.',
    icon: 'code',
    color: '#00ADD8',
    condition: (s) => s.completedTracks >= 3,
  },
  {
    id: 'master-polyglot',
    title: 'Arsitek Full-Stack',
    description: 'Tamatkan minimal 6 jalur bahasa/teknologi.',
    icon: 'code',
    color: '#6366F1',
    condition: (s) => s.completedTracks >= 6,
  },
  {
    id: 'sharp-mind',
    title: 'Akurasi Tajam',
    description: 'Pertahankan akurasi ≥ 85% setelah 10 soal.',
    icon: 'target',
    color: '#CE82FF',
    condition: (s) => s.totalAnswered >= 10 && s.accuracy >= 85,
  },
  {
    id: 'quiz-50',
    title: 'Penguji Handal',
    description: 'Jawab minimal 50 soal kuis di GoSchool.',
    icon: 'target',
    color: '#8B5CF6',
    condition: (s) => s.totalAnswered >= 50,
  },
  {
    id: 'first-bookmark',
    title: 'Kolektor Materi',
    description: 'Simpan minimal 3 bab ke daftar Bookmark.',
    icon: 'bookmark',
    color: '#F59E0B',
    condition: (s) => s.bookmarkedLessons.length >= 3,
  },
  {
    id: 'first-note',
    title: 'Pencatat Tekun',
    description: 'Tulis catatan pribadi di minimal 1 bab.',
    icon: 'note',
    color: '#0EA5E9',
    condition: (s) => Object.values(s.notes).some((n) => n.trim().length > 0),
  },
  {
    id: 'first-project',
    title: 'Builder Sejati',
    description: 'Selesaikan minimal 1 Proyek Mini.',
    icon: 'hammer',
    color: '#10B981',
    condition: (s) => s.completedProjects.length >= 1,
  },
  {
    id: 'five-projects',
    title: 'Insinyur Praktik',
    description: 'Selesaikan minimal 5 Proyek Mini pilihanmu.',
    icon: 'hammer',
    color: '#059669',
    condition: (s) => s.completedProjects.length >= 5,
  },
  {
    id: 'legend-500',
    title: 'Veteran 500 XP',
    description: 'Capai 500 XP dan naik ke level atas.',
    icon: 'award',
    color: '#FF4B4B',
    condition: (s) => s.xp >= 500,
  },
  {
    id: 'grandmaster-2500',
    title: 'Legenda 2.500 XP',
    description: 'Tembus 2.500 total XP di GoSchool!',
    icon: 'shield',
    color: '#9333EA',
    condition: (s) => s.xp >= 2500,
  },
];

export const DAILY_QUEST_TARGET = 30;

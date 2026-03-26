

export enum View {
  DASHBOARD = 'DASHBOARD',
  SUBJECTS = 'SUBJECTS',
  QUIZ = 'QUIZ',
  NOTES = 'NOTES',
  ERROR_NOTEBOOK = 'ERROR_NOTEBOOK',
  REVISION = 'REVISION',
  MOCK_TESTS = 'MOCK_TESTS',
  AI_INSIGHTS = 'AI_INSIGHTS',
  AI_CHAT = 'AI_CHAT'
}

export interface Chapter {
  id: string;
  title: string;
  subtitle?: string;
  isCompleted?: boolean;
}

export interface Subject {
  id: string;
  name: string;
  icon: string;
  color: string;
  totalChapters: number;
  completedChapters: number;
  chapters: Chapter[];
}

export interface MCQ {
  id: string;
  subjectId: string;
  chapterId?: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  isPYQ: boolean;
  year?: number;
  difficulty: 'Easy' | 'Medium' | 'Hard';
}

export interface UserStats {
  totalMcqsSolved: number;
  accuracy: number;
  daysStreak: number;
  lastMockScore: number;
  weakSubjects: string[];
}

export interface QuizState {
  currentMcqIndex: number;
  answers: Record<string, number>;
  score: number;
  isFinished: boolean;
  startTime: number;
  timeSpent: number;
}

export interface MistakeLog {
  mcqId: string;
  timestamp: number;
  userAnswer: number;
}

export interface DailyTarget {
  id: string;
  label: string;
  completed: boolean;
}

export interface UserProfile {
  name: string;
  targetScore: number;
  examYear: number;
}

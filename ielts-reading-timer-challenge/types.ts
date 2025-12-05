export interface ReadingContent {
  title: string;
  paragraphs: string[];
}

export interface QuestionOption {
  value: string;
  label: string;
}

export interface QuestionData {
  id: number;
  correctAnswer: string;
}

export interface AnswerGroup {
  ids: number[];
  validAnswers: string[];
  label: string;
}

export type AppPhase = 'reading_only' | 'reading_answering' | 'review' | 'finished';

export interface TestState {
  currentParagraphIndex: number; // 0 to 6 (7 paragraphs)
  phase: AppPhase;
  timeLeft: number; // in seconds
  answers: Record<number, string>;
  isReviewMode: boolean; // True only for the final 2 minutes
}
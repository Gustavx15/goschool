import { REAL_QUIZ_A, type RawLangQuestion } from './realQuizA';
import { REAL_QUIZ_B } from './realQuizB';
import { REAL_QUIZ_C } from './realQuizC';
import { REAL_QUIZ_D } from './realQuizD';

export type { RawLangQuestion };

export const REAL_QUIZ_BANK: Record<string, RawLangQuestion[]> = {
  ...REAL_QUIZ_A,
  ...REAL_QUIZ_B,
  ...REAL_QUIZ_C,
  ...REAL_QUIZ_D,
};

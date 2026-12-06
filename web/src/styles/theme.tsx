export type ThemeMode = 'light' | 'dark';

export interface DifficultyTierInfo {
  tier: 1 | 2 | 3 | 4 | 5 | 6;
  label: string;
  bgVar: string;
  fgVar: string;
}

export function getDifficultyTier(difficulty: number): DifficultyTierInfo {
  if (difficulty <= 5) {
    return { tier: 1, label: '입문', bgVar: 'var(--tier-1-bg)', fgVar: 'var(--tier-1-fg)' };
  }
  if (difficulty <= 10) {
    return { tier: 2, label: '초급', bgVar: 'var(--tier-2-bg)', fgVar: 'var(--tier-2-fg)' };
  }
  if (difficulty <= 15) {
    return { tier: 3, label: '중급', bgVar: 'var(--tier-3-bg)', fgVar: 'var(--tier-3-fg)' };
  }
  if (difficulty <= 20) {
    return { tier: 4, label: '중상', bgVar: 'var(--tier-4-bg)', fgVar: 'var(--tier-4-fg)' };
  }
  if (difficulty <= 25) {
    return { tier: 5, label: '고급', bgVar: 'var(--tier-5-bg)', fgVar: 'var(--tier-5-fg)' };
  }
  return { tier: 6, label: '최상급', bgVar: 'var(--tier-6-bg)', fgVar: 'var(--tier-6-fg)' };
}

export type SubmissionStatusKind = 'ac' | 'wa' | 're' | 'pending' | 'neutral';

export function normalizeStatusKind(status?: string | null): SubmissionStatusKind {
  if (!status) return 'pending';
  const upper = status.toUpperCase();
  if (
    upper === 'COMPLETE' ||
    upper === 'AC' ||
    upper === 'ACCEPTED' ||
    status.includes('성공') ||
    status.includes('맞았습니다') ||
    status.includes('완료')
  ) {
    return 'ac';
  }
  if (
    upper === 'WRONG' ||
    upper === 'WA' ||
    status.includes('오답') ||
    status.includes('실패')
  ) {
    return 'wa';
  }
  if (
    upper === 'RUNTIME_ERROR' ||
    upper === 'RE' ||
    upper === 'COMPILE_ERROR' ||
    upper === 'TIME_LIMIT' ||
    upper === 'MEMORY_LIMIT' ||
    status.includes('런타임') ||
    status.includes('에러')
  ) {
    return 're';
  }
  if (upper === 'PENDING' || status.includes('대기') || status.includes('검수 중') || status.includes('채점')) {
    return 'pending';
  }
  return 'neutral';
}

export function getSubmissionStatusLabel(status?: string | null): string {
  if (!status) return '채점 대기';
  const map: Record<string, string> = {
    COMPLETE: '정답',
    PENDING: '채점 대기',
    RUNTIME_ERROR: '런타임 에러',
    WRONG: '오답',
  };
  return map[status] ?? status;
}

export const breakpoints = {
  mobile: '640px',
  tablet: '900px',
  desktop: '1200px',
} as const;
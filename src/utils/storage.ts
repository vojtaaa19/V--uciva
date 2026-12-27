import type { StoredProgress } from '../types/quiz';

const STORAGE_KEY = 'kardiosestra_progress_v1';

export const DEFAULT_PROGRESS: StoredProgress = {
  answeredIds: {},
  missedIds: [],
  history: [],
  rocketBestStars: 0,
};

export function loadProgress(): StoredProgress {
  if (typeof window === 'undefined') return { ...DEFAULT_PROGRESS };
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_PROGRESS };
    const parsed = JSON.parse(raw) as Partial<StoredProgress>;
    return {
      answeredIds:
        parsed.answeredIds && typeof parsed.answeredIds === 'object'
          ? parsed.answeredIds
          : {},
      missedIds: Array.isArray(parsed.missedIds) ? parsed.missedIds : [],
      history: Array.isArray(parsed.history) ? parsed.history : [],
      rocketBestStars:
        typeof parsed.rocketBestStars === 'number' ? parsed.rocketBestStars : 0,
    };
  } catch {
    return { ...DEFAULT_PROGRESS };
  }
}

export function saveProgress(progress: StoredProgress): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function clearProgress(): StoredProgress {
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  }
  return { ...DEFAULT_PROGRESS };
}

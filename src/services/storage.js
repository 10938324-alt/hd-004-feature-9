const STORAGE_KEY = 'neighbor-help-board:v1';

export function createInitialState() {
  return {
    requests: [],
    helpers: [],
    reviews: [],
  };
}

export function loadBoardState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return createInitialState();
    }

    const parsed = JSON.parse(raw);
    return {
      ...createInitialState(),
      ...parsed,
      requests: Array.isArray(parsed.requests) ? parsed.requests : [],
      helpers: Array.isArray(parsed.helpers) ? parsed.helpers : [],
      reviews: Array.isArray(parsed.reviews) ? parsed.reviews : [],
    };
  } catch {
    return createInitialState();
  }
}

export function saveBoardState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

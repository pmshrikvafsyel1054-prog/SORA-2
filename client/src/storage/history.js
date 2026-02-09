const STORAGE_KEY = 'sora-studio-history';

export const loadHistory = () => {
  if (typeof window === 'undefined') {
    return [];
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (error) {
    console.error('Failed to load history', error);
    return [];
  }
};

export const saveHistory = (items) => {
  if (typeof window === 'undefined') {
    return;
  }
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
};

export const createHistoryEntry = ({ prompt, settings }) => ({
  id: crypto.randomUUID(),
  prompt,
  settings,
  status: 'queued',
  progress: 0,
  videoUrl: '',
  error: '',
  createdAt: new Date().toISOString()
});

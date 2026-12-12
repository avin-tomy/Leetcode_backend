export const DIFFICULTIES = ['easy', 'medium', 'hard'];
export const DIFFICULTY_LABEL = { easy: 'Easy', medium: 'Medium', hard: 'Hard' };
export const DIFFICULTY_TEXT = { easy: 'text-success', medium: 'text-warning', hard: 'text-error' };
export const DIFFICULTY_PROGRESS = { easy: 'progress-success', medium: 'progress-warning', hard: 'progress-error' };

export const TOPICS = ['array', 'linkedList', 'graph', 'dp'];
export const TOPIC_LABEL = { array: 'Array', linkedList: 'Linked List', graph: 'Graph', dp: 'Dynamic Programming' };

export const LANGUAGES = ['cpp', 'java', 'javascript'];
export const LANG_LABELS = { cpp: 'C++', java: 'Java', javascript: 'JavaScript' };

export const SUBMISSION_STATUS = {
  accepted: { label: 'Accepted', tone: 'text-success' },
  wrong: { label: 'Wrong Answer', tone: 'text-error' },
  error: { label: 'Runtime / Compile Error', tone: 'text-error' },
  pending: { label: 'Pending', tone: 'text-warning' },
};

export const formatRuntime = (seconds) => `${Math.round((Number(seconds) || 0) * 1000)} ms`;

export const formatMemory = (kb) => {
  const value = Number(kb) || 0;
  return value >= 1024 ? `${(value / 1024).toFixed(1)} MB` : `${value} KB`;
};

export const formatDuration = (seconds) => {
  const total = Math.floor(Number(seconds) || 0);
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`;
};

const RELATIVE_UNITS = [
  ['year', 31536000], ['month', 2592000], ['week', 604800],
  ['day', 86400], ['hour', 3600], ['minute', 60],
];
const relativeFormat = new Intl.RelativeTimeFormat(undefined, { numeric: 'auto' });

export const timeAgo = (date, now = Date.now()) => {
  const seconds = Math.round((new Date(date).getTime() - now) / 1000);
  for (const [unit, size] of RELATIVE_UNITS) {
    if (Math.abs(seconds) >= size) return relativeFormat.format(Math.round(seconds / size), unit);
  }
  return 'just now';
};

export const DIFFICULTIES = ['easy', 'medium', 'hard'];
export const DIFFICULTY_LABEL = { easy: 'Easy', medium: 'Medium', hard: 'Hard' };
export const DIFFICULTY_TEXT = { easy: 'text-success', medium: 'text-warning', hard: 'text-error' };
export const DIFFICULTY_PROGRESS = { easy: 'progress-success', medium: 'progress-warning', hard: 'progress-error' };

export const TOPICS = ['array', 'linkedList', 'graph', 'dp'];
export const TOPIC_LABEL = { array: 'Array', linkedList: 'Linked List', graph: 'Graph', dp: 'Dynamic Programming' };

// Keep in sync with SUPPORTED_LANGUAGES in the backend (src/config/languages.js).
export const LANGUAGES = ['cpp', 'java', 'python', 'javascript'];
export const LANG_LABELS = { cpp: 'C++', java: 'Java', python: 'Python', javascript: 'JavaScript' };
export const LANG_EXTENSIONS = { cpp: 'cpp', java: 'java', python: 'py', javascript: 'js' };

// Used when a problem has no starter code for a language (e.g. problems created before
// that language was added). Each is a valid stdin/stdout program in its own language.
export const FALLBACK_TEMPLATES = {
  cpp: '#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // Read input from stdin and print the answer to stdout\n    return 0;\n}\n',
  java: 'import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // Read input from stdin and print the answer to stdout\n    }\n}\n',
  python: 'import sys\n\n\ndef main():\n    data = sys.stdin.read().split()\n    # Parse the input and print the answer\n\n\nif __name__ == "__main__":\n    main()\n',
  javascript: "const input = require('fs').readFileSync(0, 'utf8').trim();\n// Parse the input and print the answer with console.log\n",
};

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

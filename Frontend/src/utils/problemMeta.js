export const DIFFICULTIES = ['easy', 'medium', 'hard'];
export const DIFFICULTY_LABEL = { easy: 'Easy', medium: 'Medium', hard: 'Hard' };
export const DIFFICULTY_TEXT = { easy: 'text-success', medium: 'text-warning', hard: 'text-error' };
export const DIFFICULTY_PROGRESS = { easy: 'progress-success', medium: 'progress-warning', hard: 'progress-error' };

// Keep in sync with TOPICS in the backend (src/config/topics.js).
// Data-structure tags first, then technique tags. A problem has one or more; its first is the main topic.
export const TOPICS = [
  'array', 'string', 'hashTable', 'matrix', 'linkedList', 'stack', 'heap', 'tree', 'binarySearchTree', 'trie', 'graph',
  'twoPointers', 'slidingWindow', 'prefixSum', 'monotonicStack', 'binarySearch', 'sorting', 'divideAndConquer',
  'backtracking', 'dfs', 'bfs', 'unionFind', 'topologicalSort', 'shortestPath', 'dp', 'greedy', 'intervals',
  'bitManipulation', 'math',
];
export const TOPIC_LABEL = {
  array: 'Array',
  string: 'String',
  hashTable: 'Hash Table',
  matrix: 'Matrix',
  linkedList: 'Linked List',
  stack: 'Stack',
  heap: 'Heap',
  tree: 'Tree',
  binarySearchTree: 'Binary Search Tree',
  trie: 'Trie',
  graph: 'Graph',
  twoPointers: 'Two Pointers',
  slidingWindow: 'Sliding Window',
  prefixSum: 'Prefix Sum',
  monotonicStack: 'Monotonic Stack',
  binarySearch: 'Binary Search',
  sorting: 'Sorting',
  divideAndConquer: 'Divide and Conquer',
  backtracking: 'Backtracking',
  dfs: 'Depth-First Search',
  bfs: 'Breadth-First Search',
  unionFind: 'Union Find',
  topologicalSort: 'Topological Sort',
  shortestPath: 'Shortest Path',
  dp: 'Dynamic Programming',
  greedy: 'Greedy',
  intervals: 'Intervals',
  bitManipulation: 'Bit Manipulation',
  math: 'Math',
};

// Older problems stored a single `topic`; always work with a non-empty array when possible.
export const topicsOf = (problem) => {
  if (Array.isArray(problem?.topics) && problem.topics.length) return problem.topics;
  return problem?.topic ? [problem.topic] : [];
};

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

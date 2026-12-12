// Topic tags a problem can have (a problem has one or more). Keep in sync with TOPICS in
// Frontend/src/utils/problemMeta.js. Data-structure tags come first, then technique tags.
const TOPICS = [
    'array', 'string', 'hashTable', 'matrix', 'linkedList', 'stack', 'heap', 'tree', 'binarySearchTree', 'trie', 'graph',
    'twoPointers', 'slidingWindow', 'prefixSum', 'monotonicStack', 'binarySearch', 'sorting', 'divideAndConquer',
    'backtracking', 'dfs', 'bfs', 'unionFind', 'topologicalSort', 'shortestPath', 'dp', 'greedy', 'intervals',
    'bitManipulation', 'math',
];

// Older documents stored a single `topic`; always expose a non-empty `topics` array.
const topicsOf = (problem) => {
    if (Array.isArray(problem.topics) && problem.topics.length) return problem.topics;
    return problem.topic ? [problem.topic] : [];
};

module.exports = { TOPICS, topicsOf };

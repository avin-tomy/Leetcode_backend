/**
 * @param {string} beginWord
 * @param {string} endWord
 * @param {string[]} wordList
 * @return {number}
 */
function ladderLength(beginWord, endWord, wordList) {
    const words = new Set(wordList);
    if (!words.has(endWord)) return 0;
    let level = [beginWord];
    const seen = new Set([beginWord]);
    for (let steps = 1; level.length; steps++) {
        const next = [];
        for (const word of level) {
            if (word === endWord) return steps;
            for (let i = 0; i < word.length; i++) {
                for (let code = 97; code <= 122; code++) {
                    const candidate = word.slice(0, i) + String.fromCharCode(code) + word.slice(i + 1);
                    if (words.has(candidate) && !seen.has(candidate)) {
                        seen.add(candidate);
                        next.push(candidate);
                    }
                }
            }
        }
        level = next;
    }
    return 0;
}

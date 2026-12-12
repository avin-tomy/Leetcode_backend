// @@USER_CODE@@

(() => {
    const data = require('fs').readFileSync(0, 'utf8').split(/\s+/).filter(Boolean);
    let pos = 0;
    const next = () => data[pos++];
    const word1 = next();
    const word2 = next();
    console.log(minDistance(word1, word2));
})();

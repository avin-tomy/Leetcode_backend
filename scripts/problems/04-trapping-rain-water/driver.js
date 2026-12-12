// @@USER_CODE@@

(() => {
    const data = require('fs').readFileSync(0, 'utf8').split(/\s+/).filter(Boolean);
    let pos = 0;
    const next = () => data[pos++];
    const n = Number(next());
    const height = [];
    for (let i = 0; i < n; i++) height.push(Number(next()));
    console.log(trap(height));
})();

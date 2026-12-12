// @@USER_CODE@@

(() => {
    const data = require('fs').readFileSync(0, 'utf8').split(/\s+/).filter(Boolean);
    let pos = 0;
    const next = () => data[pos++];
    const n = Number(next());
    const m = Number(next());
    const prerequisites = [];
    for (let i = 0; i < m; i++) prerequisites.push([Number(next()), Number(next())]);
    console.log(canFinish(n, prerequisites) ? 'true' : 'false');
})();

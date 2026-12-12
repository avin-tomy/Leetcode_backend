// @@USER_CODE@@

(() => {
    const data = require('fs').readFileSync(0, 'utf8').split(/\s+/).filter(Boolean);
    let pos = 0;
    const next = () => data[pos++];
    const n = Number(next());
    const intervals = [];
    for (let i = 0; i < n; i++) intervals.push([Number(next()), Number(next())]);
    console.log(merge(intervals).map((iv) => iv.join(' ')).join('\n'));
})();

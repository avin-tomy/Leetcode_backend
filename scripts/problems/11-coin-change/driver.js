// @@USER_CODE@@

(() => {
    const data = require('fs').readFileSync(0, 'utf8').split(/\s+/).filter(Boolean);
    let pos = 0;
    const next = () => data[pos++];
    const n = Number(next());
    const amount = Number(next());
    const coins = [];
    for (let i = 0; i < n; i++) coins.push(Number(next()));
    console.log(coinChange(coins, amount));
})();

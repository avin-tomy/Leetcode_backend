class ListNode {
    constructor(val, next) {
        this.val = val === undefined ? 0 : val;
        this.next = next === undefined ? null : next;
    }
}

// @@USER_CODE@@

(() => {
    const data = require('fs').readFileSync(0, 'utf8').split(/\s+/).filter(Boolean);
    let pos = 0;
    const next = () => data[pos++];
    const buildList = (count) => {
        const dummy = new ListNode();
        let tail = dummy;
        for (let i = 0; i < count; i++) {
            tail.next = new ListNode(Number(next()));
            tail = tail.next;
        }
        return dummy.next;
    };
    const formatList = (head) => {
        const out = [];
        for (let node = head; node; node = node.next) out.push(node.val);
        return out.join(' ');
    };
    const size = Number(next());
    const n = Number(next());
    const head = buildList(size);
    console.log(formatList(removeNthFromEnd(head, n)));
})();

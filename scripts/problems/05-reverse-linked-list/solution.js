const data = require('fs').readFileSync(0, 'utf8').split(/\s+/).filter(Boolean);
let pos = 0;
const next = () => data[pos++];

class ListNode {
    constructor(val, next) {
        this.val = val === undefined ? 0 : val;
        this.next = next === undefined ? null : next;
    }
}

/**
 * Reverse the linked list and return its new head.
 */
function reverseList(head) {
    // Walk the list once, pointing each node back at the previous one.
    let prev = null;
    while (head) {
        const nxt = head.next;
        head.next = prev;
        prev = head;
        head = nxt;
    }
    return prev;
}

function build(values) {
    const dummy = new ListNode();
    let tail = dummy;
    for (const v of values) {
        tail.next = new ListNode(v);
        tail = tail.next;
    }
    return dummy.next;
}

function toArray(head) {
    const out = [];
    for (let node = head; node; node = node.next) out.push(node.val);
    return out;
}

const n = Number(next());
const values = [];
for (let i = 0; i < n; i++) values.push(Number(next()));
const head = build(values);
console.log(toArray(reverseList(head)).join(' '));

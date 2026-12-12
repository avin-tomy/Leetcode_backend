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
 * Merge two sorted linked lists into one sorted list by splicing their nodes together. Return its head.
 */
function mergeTwoLists(list1, list2) {
    // Write your solution here
    return list1;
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
const m = Number(next());
const a = [];
for (let i = 0; i < n; i++) a.push(Number(next()));
const b = [];
for (let i = 0; i < m; i++) b.push(Number(next()));
const list1 = build(a);
const list2 = build(b);
console.log(toArray(mergeTwoLists(list1, list2)).join(' '));

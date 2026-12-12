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
 * Remove the n-th node from the end of the list (n = 1 is the last node) and return the head.
 */
function removeNthFromEnd(head, n) {
    // Move `fast` n nodes ahead, then advance both; `slow` stops just before the target.
    const dummy = new ListNode(0, head);
    let fast = dummy;
    let slow = dummy;
    for (let i = 0; i < n; i++) fast = fast.next;
    while (fast.next) {
        fast = fast.next;
        slow = slow.next;
    }
    slow.next = slow.next.next;
    return dummy.next;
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

const size = Number(next());
const n = Number(next());
const values = [];
for (let i = 0; i < size; i++) values.push(Number(next()));
const head = build(values);
console.log(toArray(removeNthFromEnd(head, n)).join(' '));

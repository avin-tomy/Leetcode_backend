/**
 * Definition for singly-linked list:
 * class ListNode {
 *     constructor(val = 0, next = null) { this.val = val; this.next = next; }
 * }
 */

/**
 * @param {ListNode|null} head
 * @param {number} k
 * @return {ListNode|null}
 */
function reverseKGroup(head, k) {
    const dummy = new ListNode(0, head);
    let groupPrev = dummy;
    while (true) {
        let kth = groupPrev;
        for (let i = 0; i < k && kth; i++) kth = kth.next;
        if (!kth) return dummy.next;
        const groupNext = kth.next;
        let prev = groupNext;
        let cur = groupPrev.next;
        while (cur !== groupNext) {
            const next = cur.next;
            cur.next = prev;
            prev = cur;
            cur = next;
        }
        const first = groupPrev.next;
        groupPrev.next = kth;
        groupPrev = first;
    }
}

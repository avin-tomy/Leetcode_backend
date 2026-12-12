/**
 * Definition for singly-linked list (already provided):
 * class ListNode {
 *     constructor(val = 0, next = null) { this.val = val; this.next = next; }
 * }
 */

/**
 * Reverse the linked list and return its new head.
 * @param {ListNode|null} head
 * @return {ListNode|null}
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

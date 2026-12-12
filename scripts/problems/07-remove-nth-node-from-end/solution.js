/**
 * Definition for singly-linked list (already provided):
 * class ListNode {
 *     constructor(val = 0, next = null) { this.val = val; this.next = next; }
 * }
 */

/**
 * Remove the n-th node from the end of the list (n = 1 is the last node) and return the head.
 * @param {ListNode|null} head
 * @param {number} n
 * @return {ListNode|null}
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

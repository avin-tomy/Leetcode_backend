/**
 * Definition for singly-linked list:
 * class ListNode {
 *     constructor(val = 0, next = null) { this.val = val; this.next = next; }
 * }
 */

function mergePair(a, b) {
    const dummy = new ListNode();
    let tail = dummy;
    while (a && b) {
        if (a.val <= b.val) { tail.next = a; a = a.next; }
        else { tail.next = b; b = b.next; }
        tail = tail.next;
    }
    tail.next = a || b;
    return dummy.next;
}

/**
 * @param {Array<ListNode|null>} lists
 * @return {ListNode|null}
 */
function mergeKLists(lists) {
    // Divide and conquer: merge lists in pairs until one remains.
    if (!lists.length) return null;
    let current = lists;
    while (current.length > 1) {
        const next = [];
        for (let i = 0; i < current.length; i += 2) next.push(mergePair(current[i], current[i + 1] || null));
        current = next;
    }
    return current[0];
}

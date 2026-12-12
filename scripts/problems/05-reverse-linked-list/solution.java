/**
 * Definition for singly-linked list (already provided):
 * class ListNode {
 *     int val;
 *     ListNode next;
 *     ListNode(int val) { this.val = val; }
 * }
 */

class Solution {
    // Reverse the linked list and return its new head.
    public ListNode reverseList(ListNode head) {
        // Walk the list once, pointing each node back at the previous one.
        ListNode prev = null;
        while (head != null) {
            ListNode nxt = head.next;
            head.next = prev;
            prev = head;
            head = nxt;
        }
        return prev;
    }
}

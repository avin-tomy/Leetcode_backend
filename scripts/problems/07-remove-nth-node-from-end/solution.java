/**
 * Definition for singly-linked list (already provided):
 * class ListNode {
 *     int val;
 *     ListNode next;
 *     ListNode(int val) { this.val = val; }
 * }
 */

class Solution {
    // Remove the n-th node from the end of the list (n = 1 is the last node) and return the head.
    public ListNode removeNthFromEnd(ListNode head, int n) {
        // Move `fast` n nodes ahead, then advance both; `slow` stops just before the target.
        ListNode dummy = new ListNode(0);
        dummy.next = head;
        ListNode fast = dummy, slow = dummy;
        for (int i = 0; i < n; i++) fast = fast.next;
        while (fast.next != null) {
            fast = fast.next;
            slow = slow.next;
        }
        slow.next = slow.next.next;
        return dummy.next;
    }
}

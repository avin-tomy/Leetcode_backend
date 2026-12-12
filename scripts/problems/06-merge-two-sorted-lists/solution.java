/**
 * Definition for singly-linked list (already provided):
 * class ListNode {
 *     int val;
 *     ListNode next;
 *     ListNode(int val) { this.val = val; }
 * }
 */

class Solution {
    // Merge two sorted linked lists by splicing their nodes together.
    // Return the head of the merged, sorted list.
    public ListNode mergeTwoLists(ListNode list1, ListNode list2) {
        // Repeatedly take the smaller head; attach whatever remains at the end.
        ListNode dummy = new ListNode(0), tail = dummy;
        while (list1 != null && list2 != null) {
            if (list1.val <= list2.val) {
                tail.next = list1;
                list1 = list1.next;
            } else {
                tail.next = list2;
                list2 = list2.next;
            }
            tail = tail.next;
        }
        tail.next = list1 != null ? list1 : list2;
        return dummy.next;
    }
}

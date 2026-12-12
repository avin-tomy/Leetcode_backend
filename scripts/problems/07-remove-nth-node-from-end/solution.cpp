/**
 * Definition for singly-linked list (already provided):
 * struct ListNode {
 *     int val;
 *     ListNode* next;
 *     ListNode(int v) : val(v), next(nullptr) {}
 * };
 */

class Solution {
public:
    // Remove the n-th node from the end of the list (n = 1 is the last node) and return the head.
    ListNode* removeNthFromEnd(ListNode* head, int n) {
        // Move `fast` n nodes ahead, then advance both; `slow` stops just before the target.
        ListNode dummy(0);
        dummy.next = head;
        ListNode* fast = &dummy;
        ListNode* slow = &dummy;
        for (int i = 0; i < n; i++) fast = fast->next;
        while (fast->next) {
            fast = fast->next;
            slow = slow->next;
        }
        slow->next = slow->next->next;
        return dummy.next;
    }
};

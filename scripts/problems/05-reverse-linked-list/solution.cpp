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
    // Reverse the linked list and return its new head.
    ListNode* reverseList(ListNode* head) {
        // Walk the list once, pointing each node back at the previous one.
        ListNode* prev = nullptr;
        while (head) {
            ListNode* nxt = head->next;
            head->next = prev;
            prev = head;
            head = nxt;
        }
        return prev;
    }
};

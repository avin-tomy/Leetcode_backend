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
    // Merge two sorted linked lists by splicing their nodes together.
    // Return the head of the merged, sorted list.
    ListNode* mergeTwoLists(ListNode* list1, ListNode* list2) {
        // Repeatedly take the smaller head; attach whatever remains at the end.
        ListNode dummy(0);
        ListNode* tail = &dummy;
        while (list1 && list2) {
            if (list1->val <= list2->val) {
                tail->next = list1;
                list1 = list1->next;
            } else {
                tail->next = list2;
                list2 = list2->next;
            }
            tail = tail->next;
        }
        tail->next = list1 ? list1 : list2;
        return dummy.next;
    }
};

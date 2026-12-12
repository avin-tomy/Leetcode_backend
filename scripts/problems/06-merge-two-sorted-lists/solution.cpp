#include <iostream>
#include <vector>
using namespace std;

struct ListNode {
    int val;
    ListNode* next;
    ListNode(int v) : val(v), next(nullptr) {}
};

// Merge two sorted linked lists into one sorted list by splicing their nodes together. Return its head.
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

ListNode* build(const vector<int>& values) {
    ListNode dummy(0);
    ListNode* tail = &dummy;
    for (int v : values) {
        tail->next = new ListNode(v);
        tail = tail->next;
    }
    return dummy.next;
}

void print(ListNode* head) {
    for (ListNode* node = head; node; node = node->next) cout << node->val << (node->next ? " " : "");
    cout << "\n";
}

vector<int> readInts(int count) {
    vector<int> values(count);
    for (auto& v : values) cin >> v;
    return values;
}

int main() {
    int n, m;
    cin >> n >> m;
    ListNode* list1 = build(readInts(n));
    ListNode* list2 = build(readInts(m));
    print(mergeTwoLists(list1, list2));
    return 0;
}

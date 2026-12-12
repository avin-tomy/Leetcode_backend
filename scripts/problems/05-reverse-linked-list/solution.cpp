#include <iostream>
#include <vector>
using namespace std;

struct ListNode {
    int val;
    ListNode* next;
    ListNode(int v) : val(v), next(nullptr) {}
};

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
    int n;
    cin >> n;
    ListNode* head = build(readInts(n));
    print(reverseList(head));
    return 0;
}

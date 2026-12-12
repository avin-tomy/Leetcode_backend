#include <iostream>
#include <vector>
using namespace std;

struct ListNode {
    int val;
    ListNode* next;
    ListNode(int v) : val(v), next(nullptr) {}
};

// Remove the n-th node from the end of the list (n = 1 is the last node) and return the head.
ListNode* removeNthFromEnd(ListNode* head, int n) {
    // Write your solution here
    return head;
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
    int size, n;
    cin >> size >> n;
    ListNode* head = build(readInts(size));
    print(removeNthFromEnd(head, n));
    return 0;
}

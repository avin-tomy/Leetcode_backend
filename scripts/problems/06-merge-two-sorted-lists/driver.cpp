#include <algorithm>
#include <climits>
#include <cmath>
#include <deque>
#include <iostream>
#include <map>
#include <numeric>
#include <queue>
#include <set>
#include <stack>
#include <string>
#include <unordered_map>
#include <unordered_set>
#include <utility>
#include <vector>
using namespace std;

struct ListNode {
    int val;
    ListNode* next;
    ListNode(int v) : val(v), next(nullptr) {}
};

// @@USER_CODE@@


ListNode* buildList(int count) {
    ListNode dummy(0);
    ListNode* tail = &dummy;
    for (int i = 0; i < count; i++) {
        int v;
        cin >> v;
        tail->next = new ListNode(v);
        tail = tail->next;
    }
    return dummy.next;
}

void printList(ListNode* head) {
    for (ListNode* node = head; node; node = node->next) cout << node->val << (node->next ? " " : "");
    cout << "\n";
}

int main() {
    int n, m;
    cin >> n >> m;
    ListNode* list1 = buildList(n);
    ListNode* list2 = buildList(m);
    printList(Solution().mergeTwoLists(list1, list2));
    return 0;
}

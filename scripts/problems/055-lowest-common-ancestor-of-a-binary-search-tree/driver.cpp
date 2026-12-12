#include <algorithm>
#include <climits>
#include <cmath>
#include <cctype>
#include <deque>
#include <functional>
#include <iomanip>
#include <iostream>
#include <map>
#include <numeric>
#include <queue>
#include <set>
#include <sstream>
#include <stack>
#include <string>
#include <unordered_map>
#include <unordered_set>
#include <utility>
#include <vector>
using namespace std;

struct TreeNode {
    int val;
    TreeNode *left;
    TreeNode *right;
    TreeNode() : val(0), left(nullptr), right(nullptr) {}
    TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}
    TreeNode(int x, TreeNode *left, TreeNode *right) : val(x), left(left), right(right) {}
};

// @@USER_CODE@@

struct CLJ {
    enum Type { NUL, BOOL, NUM, DBL, STR, ARR } t = NUL;
    long long n = 0;
    double d = 0;
    bool b = false;
    string s;
    vector<CLJ> a;
};

struct CLParser {
    const string& s;
    size_t p = 0;
    explicit CLParser(const string& str) : s(str) {}
    void ws() { while (p < s.size() && isspace((unsigned char) s[p])) p++; }
    CLJ value() {
        ws();
        CLJ j;
        char c = s[p];
        if (c == '[') {
            p++;
            j.t = CLJ::ARR;
            ws();
            if (s[p] == ']') { p++; return j; }
            while (true) {
                j.a.push_back(value());
                ws();
                if (s[p++] == ']') return j;
            }
        }
        if (c == '"') {
            p++;
            j.t = CLJ::STR;
            while (true) {
                char d = s[p++];
                if (d == '"') return j;
                if (d == '\\') {
                    char e = s[p++];
                    if (e == 'n') j.s += '\n';
                    else if (e == 't') j.s += '\t';
                    else if (e == 'r') j.s += '\r';
                    else if (e == 'u') { j.s += (char) stoi(s.substr(p, 4), nullptr, 16); p += 4; }
                    else j.s += e;
                } else {
                    j.s += d;
                }
            }
        }
        if (s.compare(p, 4, "true") == 0) { p += 4; j.t = CLJ::BOOL; j.b = true; return j; }
        if (s.compare(p, 5, "false") == 0) { p += 5; j.t = CLJ::BOOL; return j; }
        if (s.compare(p, 4, "null") == 0) { p += 4; return j; }
        size_t start = p;
        while (p < s.size() && string("+-0123456789.eE").find(s[p]) != string::npos) p++;
        string num = s.substr(start, p - start);
        if (num.find_first_of(".eE") != string::npos) { j.t = CLJ::DBL; j.d = stod(num); }
        else { j.t = CLJ::NUM; j.n = stoll(num); }
        return j;
    }
};

CLJ clParse(const string& line) { CLParser parser(line); return parser.value(); }
int clInt(const CLJ& j) { return j.t == CLJ::DBL ? (int) j.d : (int) j.n; }
long long clLong(const CLJ& j) { return j.t == CLJ::DBL ? (long long) j.d : j.n; }
double clDouble(const CLJ& j) { return j.t == CLJ::DBL ? j.d : (double) j.n; }
bool clBool(const CLJ& j) { return j.b; }
string clStr(const CLJ& j) { return j.s; }
vector<int> clIntVec(const CLJ& j) { vector<int> v; for (const auto& x : j.a) v.push_back(clInt(x)); return v; }
vector<vector<int>> clIntMat(const CLJ& j) { vector<vector<int>> v; for (const auto& x : j.a) v.push_back(clIntVec(x)); return v; }
vector<string> clStrVec(const CLJ& j) { vector<string> v; for (const auto& x : j.a) v.push_back(x.s); return v; }
vector<vector<string>> clStrMat(const CLJ& j) { vector<vector<string>> v; for (const auto& x : j.a) v.push_back(clStrVec(x)); return v; }
vector<vector<char>> clCharGrid(const CLJ& j) {
    vector<vector<char>> g;
    for (const auto& row : j.a) {
        vector<char> r;
        for (const auto& x : row.a) r.push_back(x.s.empty() ? ' ' : x.s[0]);
        g.push_back(r);
    }
    return g;
}

CLJ clNum(long long n) { CLJ j; j.t = CLJ::NUM; j.n = n; return j; }
CLJ clToJ(int x) { return clNum(x); }
CLJ clToJ(long long x) { return clNum(x); }
CLJ clToJ(bool x) { CLJ j; j.t = CLJ::BOOL; j.b = x; return j; }
CLJ clToJ(char c) { CLJ j; j.t = CLJ::STR; j.s = string(1, c); return j; }
CLJ clToJ(double x) { CLJ j; j.t = CLJ::DBL; j.d = x; return j; }
CLJ clToJ(const string& x) { CLJ j; j.t = CLJ::STR; j.s = x; return j; }

TreeNode* clTree(const CLJ& j) {
    if (j.a.empty() || j.a[0].t == CLJ::NUL) return nullptr;
    TreeNode* root = new TreeNode(clInt(j.a[0]));
    queue<TreeNode*> q;
    q.push(root);
    size_t i = 1;
    while (!q.empty() && i < j.a.size()) {
        TreeNode* node = q.front();
        q.pop();
        if (i < j.a.size() && j.a[i].t != CLJ::NUL) { node->left = new TreeNode(clInt(j.a[i])); q.push(node->left); }
        i++;
        if (i < j.a.size() && j.a[i].t != CLJ::NUL) { node->right = new TreeNode(clInt(j.a[i])); q.push(node->right); }
        i++;
    }
    return root;
}
CLJ clToJ(TreeNode* root) {
    CLJ j;
    j.t = CLJ::ARR;
    vector<TreeNode*> q{root};
    for (size_t head = 0; head < q.size(); head++) {
        TreeNode* node = q[head];
        if (!node) { j.a.push_back(CLJ()); continue; }
        j.a.push_back(clNum(node->val));
        q.push_back(node->left);
        q.push_back(node->right);
    }
    while (!j.a.empty() && j.a.back().t == CLJ::NUL) j.a.pop_back();
    return j;
}

template <class T>
CLJ clToJ(const vector<T>& v) {
    CLJ j;
    j.t = CLJ::ARR;
    for (const auto& x : v) j.a.push_back(clToJ(x));
    return j;
}

int clRank(const CLJ& j) {
    switch (j.t) {
        case CLJ::NUL: return 0;
        case CLJ::BOOL: return 1;
        case CLJ::NUM: case CLJ::DBL: return 2;
        case CLJ::STR: return 3;
        default: return 4;
    }
}

int clCmp(const CLJ& x, const CLJ& y) {
    int rx = clRank(x), ry = clRank(y);
    if (rx != ry) return rx < ry ? -1 : 1;
    if (rx == 1) return (int) x.b - (int) y.b;
    if (rx == 2) {
        double a = x.t == CLJ::DBL ? x.d : (double) x.n, b = y.t == CLJ::DBL ? y.d : (double) y.n;
        return a < b ? -1 : a > b ? 1 : 0;
    }
    if (rx == 3) return x.s < y.s ? -1 : x.s > y.s ? 1 : 0;
    if (rx == 4) {
        for (size_t i = 0; i < min(x.a.size(), y.a.size()); i++) {
            int c = clCmp(x.a[i], y.a[i]);
            if (c) return c;
        }
        return x.a.size() < y.a.size() ? -1 : x.a.size() > y.a.size() ? 1 : 0;
    }
    return 0;
}

CLJ clNormalize(CLJ j, const string& mode) {
    if (j.t != CLJ::ARR) return j;
    if (mode == "deep") for (auto& x : j.a) x = clNormalize(x, "sort");
    stable_sort(j.a.begin(), j.a.end(), [](const CLJ& x, const CLJ& y) { return clCmp(x, y) < 0; });
    return j;
}

void clDump(const CLJ& j, string& out) {
    switch (j.t) {
        case CLJ::NUL: out += "null"; break;
        case CLJ::BOOL: out += j.b ? "true" : "false"; break;
        case CLJ::NUM: out += to_string(j.n); break;
        case CLJ::DBL: { ostringstream os; os << j.d; out += os.str(); break; }
        case CLJ::STR:
            out += '"';
            for (char c : j.s) {
                if (c == '"') out += "\\\"";
                else if (c == '\\') out += "\\\\";
                else if (c == '\n') out += "\\n";
                else if (c == '\t') out += "\\t";
                else if (c == '\r') out += "\\r";
                else out += c;
            }
            out += '"';
            break;
        case CLJ::ARR:
            out += '[';
            for (size_t i = 0; i < j.a.size(); i++) {
                if (i) out += ',';
                clDump(j.a[i], out);
            }
            out += ']';
            break;
    }
}

string clOutput(const CLJ& j, const string& mode) {
    string out;
    clDump(mode.empty() ? j : clNormalize(j, mode), out);
    return out;
}

string clOutputDouble(double d) {
    ostringstream os;
    os << fixed << setprecision(5) << d;
    return os.str();
}

vector<string> clReadLines() {
    vector<string> lines;
    string line;
    while (getline(cin, line)) {
        if (!line.empty() && line.back() == '\r') line.pop_back();
        if (line.find_first_not_of(" \t") != string::npos) lines.push_back(line);
    }
    return lines;
}

int main() {
    vector<string> lines = clReadLines();
    TreeNode* root = clTree(clParse(lines[0]));
    int p = clInt(clParse(lines[1]));
    int q = clInt(clParse(lines[2]));
    auto result = Solution().lowestCommonAncestor(root, p, q);
    cout << clOutput(clToJ(result), "") << "\n";
    return 0;
}

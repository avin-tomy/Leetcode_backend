class TreeNode {
    constructor(val, left, right) {
        this.val = val === undefined ? 0 : val;
        this.left = left === undefined ? null : left;
        this.right = right === undefined ? null : right;
    }
}

// @@USER_CODE@@

(() => {
    const toList = (values) => {
        const dummy = new ListNode();
        let tail = dummy;
        for (const v of values) {
            tail.next = new ListNode(v);
            tail = tail.next;
        }
        return dummy.next;
    };
    const toTree = (values) => {
        if (!values.length || values[0] === null) return null;
        const root = new TreeNode(values[0]);
        const queue = [root];
        let head = 0;
        let i = 1;
        while (head < queue.length && i < values.length) {
            const node = queue[head++];
            if (i < values.length && values[i] !== null) {
                node.left = new TreeNode(values[i]);
                queue.push(node.left);
            }
            i++;
            if (i < values.length && values[i] !== null) {
                node.right = new TreeNode(values[i]);
                queue.push(node.right);
            }
            i++;
        }
        return root;
    };
    const gen = (v) => {
        if (v === undefined || v === null) return null;
        if (typeof ListNode !== 'undefined' && v instanceof ListNode) {
            const out = [];
            for (let n = v, guard = 0; n && guard < 100000; n = n.next, guard++) out.push(n.val);
            return out;
        }
        if (typeof TreeNode !== 'undefined' && v instanceof TreeNode) {
            const out = [];
            const queue = [v];
            for (let head = 0; head < queue.length; head++) {
                const node = queue[head];
                if (node === null) {
                    out.push(null);
                } else {
                    out.push(node.val);
                    queue.push(node.left);
                    queue.push(node.right);
                }
            }
            while (out.length && out[out.length - 1] === null) out.pop();
            return out;
        }
        if (ArrayBuffer.isView(v)) return Array.from(v);
        if (Array.isArray(v)) return v.map(gen);
        return v;
    };
    const rank = (v) => (v === null ? 0 : typeof v === 'boolean' ? 1 : typeof v === 'number' ? 2 : typeof v === 'string' ? 3 : 4);
    const cmp = (a, b) => {
        const ra = rank(a);
        const rb = rank(b);
        if (ra !== rb) return ra < rb ? -1 : 1;
        if (ra === 0) return 0;
        if (ra === 4) {
            for (let i = 0; i < Math.min(a.length, b.length); i++) {
                const c = cmp(a[i], b[i]);
                if (c) return c;
            }
            return a.length < b.length ? -1 : a.length > b.length ? 1 : 0;
        }
        return a < b ? -1 : a > b ? 1 : 0;
    };
    const normalize = (v, mode) => {
        if (!Array.isArray(v)) return v;
        const items = mode === 'deep' ? v.map((x) => normalize(x, 'sort')) : v.slice();
        return items.sort(cmp);
    };
    const output = (v, kind, mode) => {
        if (kind === 'double') return typeof v === 'number' ? v.toFixed(5) : 'null';
        if (kind === 'node' && (v === null || v === undefined)) return '[]';
        let g = gen(v);
        if (mode) g = normalize(g, mode);
        return JSON.stringify(g);
    };
    const lines = require('fs').readFileSync(0, 'utf8').split('\n').filter((l) => l.trim());
    const root = toTree(JSON.parse(lines[0]));
    const p = JSON.parse(lines[1]);
    const q = JSON.parse(lines[2]);
    const result = lowestCommonAncestor(root, p, q);
    console.log(output(result, 'json', ''));
})();

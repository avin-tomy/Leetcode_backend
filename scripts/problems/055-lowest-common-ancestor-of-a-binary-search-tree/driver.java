import java.io.*;
import java.util.*;
import java.util.function.*;

class TreeNode {
    int val;
    TreeNode left;
    TreeNode right;
    TreeNode() {}
    TreeNode(int val) { this.val = val; }
    TreeNode(int val, TreeNode left, TreeNode right) { this.val = val; this.left = left; this.right = right; }
}

// @@USER_CODE@@

public class Main {
    public static void main(String[] args) throws IOException {
        List<String> lines = CLJson.readLines();
        TreeNode root = CLJson.asTree(CLJson.parse(lines.get(0)));
        int p = CLJson.asInt(CLJson.parse(lines.get(1)));
        int q = CLJson.asInt(CLJson.parse(lines.get(2)));
        Object result = new Solution().lowestCommonAncestor(root, p, q);
        System.out.println(CLJson.output(result, "json", ""));
    }
}

class CLJson {
    private final String s;
    private int p;

    private CLJson(String s) { this.s = s; }

    static Object parse(String text) { return new CLJson(text.trim()).value(); }

    private void ws() { while (p < s.length() && Character.isWhitespace(s.charAt(p))) p++; }

    private Object value() {
        ws();
        char c = s.charAt(p);
        if (c == '[') {
            p++;
            List<Object> list = new ArrayList<>();
            ws();
            if (s.charAt(p) == ']') { p++; return list; }
            while (true) {
                list.add(value());
                ws();
                if (s.charAt(p++) == ']') return list;
            }
        }
        if (c == '"') {
            p++;
            StringBuilder sb = new StringBuilder();
            while (true) {
                char d = s.charAt(p++);
                if (d == '"') return sb.toString();
                if (d == '\\') {
                    char e = s.charAt(p++);
                    if (e == 'n') sb.append('\n');
                    else if (e == 't') sb.append('\t');
                    else if (e == 'r') sb.append('\r');
                    else if (e == 'u') { sb.append((char) Integer.parseInt(s.substring(p, p + 4), 16)); p += 4; }
                    else sb.append(e);
                } else {
                    sb.append(d);
                }
            }
        }
        if (s.startsWith("true", p)) { p += 4; return Boolean.TRUE; }
        if (s.startsWith("false", p)) { p += 5; return Boolean.FALSE; }
        if (s.startsWith("null", p)) { p += 4; return null; }
        int start = p;
        while (p < s.length() && "+-0123456789.eE".indexOf(s.charAt(p)) >= 0) p++;
        String num = s.substring(start, p);
        if (num.contains(".") || num.contains("e") || num.contains("E")) return Double.parseDouble(num);
        return Long.parseLong(num);
    }

    @SuppressWarnings("unchecked")
    static List<Object> list(Object o) { return (List<Object>) o; }
    static int asInt(Object o) { return ((Number) o).intValue(); }
    static long asLong(Object o) { return ((Number) o).longValue(); }
    static double asDouble(Object o) { return ((Number) o).doubleValue(); }
    static boolean asBool(Object o) { return (Boolean) o; }
    static String asString(Object o) { return (String) o; }

    static int[] asIntArray(Object o) {
        List<Object> l = list(o);
        int[] a = new int[l.size()];
        for (int i = 0; i < a.length; i++) a[i] = asInt(l.get(i));
        return a;
    }

    static int[][] asIntMatrix(Object o) {
        List<Object> l = list(o);
        int[][] a = new int[l.size()][];
        for (int i = 0; i < a.length; i++) a[i] = asIntArray(l.get(i));
        return a;
    }

    static String[] asStringArray(Object o) {
        List<Object> l = list(o);
        String[] a = new String[l.size()];
        for (int i = 0; i < a.length; i++) a[i] = (String) l.get(i);
        return a;
    }

    static char[][] asCharGrid(Object o) {
        List<Object> rows = list(o);
        char[][] g = new char[rows.size()][];
        for (int r = 0; r < g.length; r++) {
            List<Object> row = list(rows.get(r));
            g[r] = new char[row.size()];
            for (int c = 0; c < g[r].length; c++) g[r][c] = ((String) row.get(c)).charAt(0);
        }
        return g;
    }

    static List<Integer> asIntList(Object o) {
        List<Integer> out = new ArrayList<>();
        for (Object x : list(o)) out.add(asInt(x));
        return out;
    }

    static List<String> asStringList(Object o) {
        List<String> out = new ArrayList<>();
        for (Object x : list(o)) out.add((String) x);
        return out;
    }

    static List<List<Integer>> asIntListList(Object o) {
        List<List<Integer>> out = new ArrayList<>();
        for (Object x : list(o)) out.add(asIntList(x));
        return out;
    }

    static List<List<String>> asStringListList(Object o) {
        List<List<String>> out = new ArrayList<>();
        for (Object x : list(o)) out.add(asStringList(x));
        return out;
    }

    static TreeNode asTree(Object o) {
        List<Object> l = list(o);
        if (l.isEmpty() || l.get(0) == null) return null;
        TreeNode root = new TreeNode(asInt(l.get(0)));
        ArrayDeque<TreeNode> queue = new ArrayDeque<>();
        queue.add(root);
        int i = 1;
        while (!queue.isEmpty() && i < l.size()) {
            TreeNode node = queue.poll();
            if (i < l.size() && l.get(i) != null) { node.left = new TreeNode(asInt(l.get(i))); queue.add(node.left); }
            i++;
            if (i < l.size() && l.get(i) != null) { node.right = new TreeNode(asInt(l.get(i))); queue.add(node.right); }
            i++;
        }
        return root;
    }

    static Object gen(Object v) {
        if (v == null) return null;
        if (v instanceof String || v instanceof Boolean || v instanceof Double || v instanceof Float) return v;
        if (v instanceof Character) return String.valueOf(v);
        if (v instanceof Number) return ((Number) v).longValue();
        if (v instanceof TreeNode) {
            List<Object> out = new ArrayList<>();
            List<TreeNode> queue = new ArrayList<>();
            queue.add((TreeNode) v);
            for (int head = 0; head < queue.size(); head++) {
                TreeNode node = queue.get(head);
                if (node == null) {
                    out.add(null);
                } else {
                    out.add((long) node.val);
                    queue.add(node.left);
                    queue.add(node.right);
                }
            }
            while (!out.isEmpty() && out.get(out.size() - 1) == null) out.remove(out.size() - 1);
            return out;
        }
        List<Object> out = new ArrayList<>();
        if (v instanceof int[]) { for (int x : (int[]) v) out.add((long) x); return out; }
        if (v instanceof long[]) { for (long x : (long[]) v) out.add(x); return out; }
        if (v instanceof char[]) { for (char x : (char[]) v) out.add(String.valueOf(x)); return out; }
        if (v instanceof boolean[]) { for (boolean x : (boolean[]) v) out.add(x); return out; }
        if (v instanceof double[]) { for (double x : (double[]) v) out.add(x); return out; }
        if (v instanceof Object[]) { for (Object x : (Object[]) v) out.add(gen(x)); return out; }
        if (v instanceof Iterable) { for (Object x : (Iterable<?>) v) out.add(gen(x)); return out; }
        return v.toString();
    }

    static int rank(Object v) {
        if (v == null) return 0;
        if (v instanceof Boolean) return 1;
        if (v instanceof Number) return 2;
        if (v instanceof String) return 3;
        return 4;
    }

    static int cmp(Object a, Object b) {
        int ra = rank(a), rb = rank(b);
        if (ra != rb) return Integer.compare(ra, rb);
        if (ra == 0) return 0;
        if (ra == 1) return Boolean.compare((Boolean) a, (Boolean) b);
        if (ra == 2) return Double.compare(((Number) a).doubleValue(), ((Number) b).doubleValue());
        if (ra == 3) return ((String) a).compareTo((String) b);
        List<Object> x = list(a), y = list(b);
        for (int i = 0; i < Math.min(x.size(), y.size()); i++) {
            int c = cmp(x.get(i), y.get(i));
            if (c != 0) return c;
        }
        return Integer.compare(x.size(), y.size());
    }

    static Object normalize(Object v, String mode) {
        if (!(v instanceof List)) return v;
        List<Object> items = new ArrayList<>(list(v));
        if (mode.equals("deep")) for (int i = 0; i < items.size(); i++) items.set(i, normalize(items.get(i), "sort"));
        items.sort(CLJson::cmp);
        return items;
    }

    static void dump(Object v, StringBuilder sb) {
        if (v == null) {
            sb.append("null");
        } else if (v instanceof String) {
            sb.append('"');
            for (char c : ((String) v).toCharArray()) {
                if (c == '"') sb.append("\\\"");
                else if (c == '\\') sb.append("\\\\");
                else if (c == '\n') sb.append("\\n");
                else if (c == '\t') sb.append("\\t");
                else if (c == '\r') sb.append("\\r");
                else sb.append(c);
            }
            sb.append('"');
        } else if (v instanceof List) {
            sb.append('[');
            List<Object> l = list(v);
            for (int i = 0; i < l.size(); i++) {
                if (i > 0) sb.append(',');
                dump(l.get(i), sb);
            }
            sb.append(']');
        } else {
            sb.append(v);
        }
    }

    static String output(Object v, String kind, String mode) {
        if (kind.equals("double")) return v == null ? "null" : String.format(Locale.US, "%.5f", ((Number) v).doubleValue());
        if (kind.equals("node") && v == null) return "[]";
        Object g = gen(v);
        if (!mode.isEmpty()) g = normalize(g, mode);
        StringBuilder sb = new StringBuilder();
        dump(g, sb);
        return sb.toString();
    }

    static List<String> readLines() throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        List<String> lines = new ArrayList<>();
        String line;
        while ((line = br.readLine()) != null) if (!line.trim().isEmpty()) lines.add(line);
        return lines;
    }
}

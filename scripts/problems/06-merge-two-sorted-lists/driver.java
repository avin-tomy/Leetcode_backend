import java.io.*;
import java.util.*;

class ListNode {
    int val;
    ListNode next;
    ListNode(int val) { this.val = val; }
}

// @@USER_CODE@@

public class Main {
    public static void main(String[] args) throws IOException {
        StringTokenizer in = readAll();
        int n = Integer.parseInt(in.nextToken());
        int m = Integer.parseInt(in.nextToken());
        ListNode list1 = buildList(in, n);
        ListNode list2 = buildList(in, m);
        System.out.println(formatList(new Solution().mergeTwoLists(list1, list2)));
    }

    static ListNode buildList(StringTokenizer in, int count) {
        ListNode dummy = new ListNode(0), tail = dummy;
        for (int i = 0; i < count; i++) {
            tail.next = new ListNode(Integer.parseInt(in.nextToken()));
            tail = tail.next;
        }
        return dummy.next;
    }

    static String formatList(ListNode head) {
        StringBuilder sb = new StringBuilder();
        for (ListNode node = head; node != null; node = node.next) {
            if (sb.length() > 0) sb.append(' ');
            sb.append(node.val);
        }
        return sb.toString();
    }

    static StringTokenizer readAll() throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringBuilder sb = new StringBuilder();
        String line;
        while ((line = br.readLine()) != null) sb.append(line).append(' ');
        return new StringTokenizer(sb.toString());
    }
}

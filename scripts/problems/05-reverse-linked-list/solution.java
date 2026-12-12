import java.io.*;
import java.util.*;

public class Main {
    static class ListNode {
        int val;
        ListNode next;
        ListNode(int val) { this.val = val; }
    }

    // Reverse the linked list and return its new head.
    static ListNode reverseList(ListNode head) {
        // Walk the list once, pointing each node back at the previous one.
        ListNode prev = null;
        while (head != null) {
            ListNode nxt = head.next;
            head.next = prev;
            prev = head;
            head = nxt;
        }
        return prev;
    }

    public static void main(String[] args) throws IOException {
        StringTokenizer in = readAll();
        int n = Integer.parseInt(in.nextToken());
        ListNode head = build(readInts(in, n));
        System.out.println(format(reverseList(head)));
    }

    static ListNode build(int[] values) {
        ListNode dummy = new ListNode(0), tail = dummy;
        for (int v : values) {
            tail.next = new ListNode(v);
            tail = tail.next;
        }
        return dummy.next;
    }

    static String format(ListNode head) {
        StringBuilder sb = new StringBuilder();
        for (ListNode node = head; node != null; node = node.next) {
            if (sb.length() > 0) sb.append(' ');
            sb.append(node.val);
        }
        return sb.toString();
    }

    static int[] readInts(StringTokenizer in, int count) {
        int[] values = new int[count];
        for (int i = 0; i < count; i++) values[i] = Integer.parseInt(in.nextToken());
        return values;
    }

    static StringTokenizer readAll() throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringBuilder sb = new StringBuilder();
        String line;
        while ((line = br.readLine()) != null) sb.append(line).append(' ');
        return new StringTokenizer(sb.toString());
    }
}

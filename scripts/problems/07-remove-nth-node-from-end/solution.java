import java.io.*;
import java.util.*;

public class Main {
    static class ListNode {
        int val;
        ListNode next;
        ListNode(int val) { this.val = val; }
    }

    // Remove the n-th node from the end of the list (n = 1 is the last node) and return the head.
    static ListNode removeNthFromEnd(ListNode head, int n) {
        // Move `fast` n nodes ahead, then advance both; `slow` stops just before the target.
        ListNode dummy = new ListNode(0);
        dummy.next = head;
        ListNode fast = dummy, slow = dummy;
        for (int i = 0; i < n; i++) fast = fast.next;
        while (fast.next != null) {
            fast = fast.next;
            slow = slow.next;
        }
        slow.next = slow.next.next;
        return dummy.next;
    }

    public static void main(String[] args) throws IOException {
        StringTokenizer in = readAll();
        int size = Integer.parseInt(in.nextToken());
        int n = Integer.parseInt(in.nextToken());
        ListNode head = build(readInts(in, size));
        System.out.println(format(removeNthFromEnd(head, n)));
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

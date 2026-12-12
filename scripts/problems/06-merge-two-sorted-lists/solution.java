import java.io.*;
import java.util.*;

public class Main {
    static class ListNode {
        int val;
        ListNode next;
        ListNode(int val) { this.val = val; }
    }

    // Merge two sorted linked lists into one sorted list by splicing their nodes together. Return its head.
    static ListNode mergeTwoLists(ListNode list1, ListNode list2) {
        // Repeatedly take the smaller head; attach whatever remains at the end.
        ListNode dummy = new ListNode(0), tail = dummy;
        while (list1 != null && list2 != null) {
            if (list1.val <= list2.val) {
                tail.next = list1;
                list1 = list1.next;
            } else {
                tail.next = list2;
                list2 = list2.next;
            }
            tail = tail.next;
        }
        tail.next = list1 != null ? list1 : list2;
        return dummy.next;
    }

    public static void main(String[] args) throws IOException {
        StringTokenizer in = readAll();
        int n = Integer.parseInt(in.nextToken());
        int m = Integer.parseInt(in.nextToken());
        ListNode list1 = build(readInts(in, n));
        ListNode list2 = build(readInts(in, m));
        System.out.println(format(mergeTwoLists(list1, list2)));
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

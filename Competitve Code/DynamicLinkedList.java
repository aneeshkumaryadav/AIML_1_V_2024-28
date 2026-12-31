public class DynamicLinkedList {
    static class Node {
        int data;
        Node next;

        public Node(int data) {
            this.data = data;
            this.next = null;
        }
    }

    Node head = null;

    public void addLast(int data) {
        Node newNode = new Node(data);
        if (head == null) {
            head = newNode;
            return;
        }
        Node temp = head;
        while (temp.next != null) {
            temp = temp.next;
        }
        temp.next = newNode;
    }

    public boolean search(int key) {
        Node temp = head;
        while (temp != null) {
            if (temp.data == key) {
                return true;
            }
            temp = temp.next;
        }
        return false;
    }

    public void searchAndInsert(int key, int data) {
        if (head != null && head.data == key) {
            Node newNode = new Node(data);
            newNode.next = head;
            head = newNode;
            return;
        }
        Node temp = head;
        while (temp != null && temp.next != null) {
            if (temp.next.data == key) {
                Node newNode = new Node(data);
                newNode.next = temp.next;
                temp.next = newNode;
                return;
            }
            temp = temp.next;
        }
        System.out.println("Not Found");
    }

    public void display() {
        Node temp = head;
        while (temp != null) {
            System.out.print(temp.data + " -> ");
            temp = temp.next;
        }
        System.out.println("null");
    }

    public static void main(String args[]) {
        DynamicLinkedList ll = new DynamicLinkedList();

        ll.addLast(10);
        ll.addLast(20);
        ll.addLast(30);
        ll.addLast(40);
        ll.addLast(50);
        
        ll.display();
        ll.searchAndInsert(40, 100);
        ll.display();

        if (ll.search(40)) {
            System.out.println("Found");
        } else {
            System.out.println("Not Found");
        }
    }
}
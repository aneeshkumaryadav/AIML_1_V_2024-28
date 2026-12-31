import java.util.ArrayList;
import java.util.Scanner;

public class StackUsingArray {

    public static void push(ArrayList<Integer> Arr, int data) {
        Arr.add(data);
    }

    public static int pop(ArrayList<Integer> Arr) {
        return Arr.remove(Arr.size() - 1);
    }

    public static int peek(ArrayList<Integer> Arr) {
        return Arr.get(Arr.size() - 1);
    }

    public static void update(ArrayList<Integer> Arr, int index, int data) {
        Arr.set(index, data);
    }

    public static int search(ArrayList<Integer> Arr, int data) {
        return Arr.lastIndexOf(data);
    }

    public static void display(ArrayList<Integer> Arr) {
        System.out.println(Arr);
    }

    public static void listAll() {
        System.out.println("1 for Push");
        System.out.println("2 for Pop");
        System.out.println("3 for Peek");
        System.out.println("4 for Update");
        System.out.println("5 for Search");
        System.out.println("6 for Display");
        System.out.println("0 for Exit");
    }

    public static void main(String args[]) {

        ArrayList<Integer> Arr = new ArrayList<>();
        Scanner sc = new Scanner(System.in);

        int choice = -1;

        while (choice != 0) {

            listAll();
            System.out.print("Enter Choice: ");
            choice = sc.nextInt();

            switch (choice) {

                case 1:
                    System.out.print("Enter Data: ");
                    int data = sc.nextInt();
                    push(Arr, data);
                    break;

                case 2:
                    if (!Arr.isEmpty())
                        System.out.println(pop(Arr));
                    else
                        System.out.println("Stack is Empty");
                    break;

                case 3:
                    if (!Arr.isEmpty())
                        System.out.println(peek(Arr));
                    else
                        System.out.println("Stack is Empty");
                    break;

                case 4:
                    if (!Arr.isEmpty()) {
                        System.out.print("Enter Index: ");
                        int index = sc.nextInt();

                        if (index >= 0 && index < Arr.size()) {
                            System.out.print("Enter New Data: ");
                            int newData = sc.nextInt();
                            update(Arr, index, newData);
                        } else {
                            System.out.println("Invalid Index");
                        }
                    } else {
                        System.out.println("Stack is Empty");
                    }
                    break;

                case 5:
                    System.out.print("Enter Data to Search: ");
                    int search = sc.nextInt();
                    int result = search(Arr, search);

                    if (result != -1)
                        System.out.println("Found at Index: " + result);
                    else
                        System.out.println("Not Found");
                    break;

                case 6:
                    display(Arr);
                    break;

                case 0:
                    System.out.println("Program Ended");
                    break;

                default:
                    System.out.println("Invalid Choice");
            }
        }

        sc.close();
    }
}

#include<iostream>
using namespace std;

struct LinkedList
{
    int data;
    struct LinkedList *next;
};

int main(){
    struct LinkedList *start, *ptr, node1, node2, node3, node4;
    start = &node1;
    cout << "Data : ";
    cin >> node1.data;
    node1.next = &node2;

    cout << "Data : ";
    cin >> node2.data;
    node2.next = &node3;

    cout << "Data : ";
    cin >> node3.data;
    node3.next = &node4;

    cout << "Data : ";
    cin >> node4.data;
    node4.next = NULL;

    ptr = start;
    while (ptr != NULL){
        cout << ptr->data << "\t";
        ptr = ptr->next;
    }

    return 0;
}
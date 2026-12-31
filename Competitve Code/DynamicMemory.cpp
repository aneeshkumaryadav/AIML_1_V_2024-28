#include<iostream>
using namespace std;

int main(){
    int *p, i;
    p = (int *)malloc(50 * sizeof(int));
    for (int i = 0; i < 50; i++){
        *(p + i) = 50 + i;
    }

    for (int i = 0; i < 50; i++){
        cout << *(p + i) << "\t";
    }

    cout << "\nPosition of Pointer P : %d", *p;

    return 0;
}
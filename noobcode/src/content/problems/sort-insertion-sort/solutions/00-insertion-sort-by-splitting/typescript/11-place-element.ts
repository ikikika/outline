function insertionSort(arr: number[]): number[] {
  // outer loop starting from second element (i = 1)
  for (let i = 1; i < arr.length; i++) {

    // save current element 
    // set j to the index of the last element in the sorted portion (i - 1)
    let current = arr[i];
    let j = i - 1;

    // use a while loop for the inner loop as unknown number of swaps may be needed,
    // j should be nonnegative to ensure we don't go out of bounds while shifting elements
    // value at index j is compared with current to determine if shifting is needed
    while (j >= 0 && arr[j] > current) {
      arr[j + 1] = arr[j];
      // reduce j by 1 after each swap to continue checking the previous elements in the sorted portion, scan backward
      j--;
    }

    // place the current element in its correct position
    // if no shifts occurred, the current element is already in the correct position at i
    // if shifts occured, current element moved to j + 1
    arr[j + 1] = current;

  }
  return arr;
}

// The insertion sort algorithm works by building a sorted portion of the array one element at a time.
// It repeatedly takes the next element from the unsorted portion and inserts it into the correct position in the sorted portion.
// This process continues until all elements are in the sorted portion, resulting in a fully sorted array.

// analyse an example
// consider the array [5, 3, 8, 4, 2]
// n = 5

// start with the second element (i = 1) as first element is considered sorted

// first pass
// i = 1,
// compare arr[1] (3) with arr[0] (5), since 3 < 5, swap 3 and 5
// array becomes [3, 5, 8, 4, 2]

// second pass
// i = 2, compare arr[2] (8) with arr[1] (5)
// since 8 > 5, no shifting is needed,
// array remains [3, 5, 8, 4, 2]

// third pass
// i = 3,
// compare arr[3] (4) with arr[2] (8)
//  since 4 < 8, swap 4 and 8
//  array becomes [3, 5, 4, 8, 2]
// compare 4 with arr[1] (5)
//  since 4 < 5, swap 4 and 5
//  array becomes [3, 4, 5, 8, 2]
// compare 4 with arr[0] (3)
//  since 4 > 3, insert 4 at position 1
//  array remains [3, 4, 5, 8, 2]

// fourth pass
// i = 4,
// compare arr[4] (2) with arr[3] (8)
//  since 2 < 8, swap 2 and 8
//  array becomes [3, 4, 5, 2, 8]
// compare 2 with arr[2] (5)
//  since 2 < 5, swap 2 and 5
//  array becomes [3, 4, 2, 5, 8]
// compare 2 with arr[1] (4)
//  since 2 < 4, swap 2 and 4
//  array becomes [3, 2, 4, 5, 8]
// compare 2 with arr[0] (3)
//  since 2 < 3, swap 2 and 3
//  array becomes [2, 3, 4, 5, 8]

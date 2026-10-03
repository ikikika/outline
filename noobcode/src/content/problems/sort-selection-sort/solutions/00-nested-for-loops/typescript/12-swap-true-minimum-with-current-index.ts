function selectionSort(arr: number[]): number[] { 
  const n = arr.length;

  // outer loop for passes
  for (let i = 0; i < n - 1; i++) {

    // assume current index hold the minimum value
    let minIndex = i;

    // inner loop to find the minimum element in the unsorted region
    for (let j = i + 1; j < n; j++) {
      if (arr[j] < arr[minIndex]) {
        minIndex = j;
      }
    }

    // swap the found minimum element with the current index only if true minimum is found
    if (minIndex !== i) {
      const temp = arr[i];
      arr[i] = arr[minIndex];
      arr[minIndex] = temp;
    }
  }
  return arr;
}

// understand the problem
// Selection sort divides the array into a sorted and unsorted region.
// It repeatedly finds the minimum element from the unsorted region
// and moves it to the front of the sorted region.

// analyse an example
// Example: arr = [5, 3, 8, 4, 2]
// n = 5

// first pass, start from arr[0]
// i = 0, j = i + 1 (max comparison 4)
// j = 1, compare 5 and 3, 3 is smallest
// j = 2, compare 3 and 8, 3 is still smallest
// j = 3, compare 3 and 4, 3 is still smallest
// j = 4, compare 3 and 2, 2 is smallest
// swap arr[0] and arr[4], move smallest to front, arr = [2, 3, 8, 4, 5]

// second pass, start from arr[1]
// i = 1, j = i + 1 (max comparison 3)
// j = 2, compare 3 and 8, 3 is smallest
// j = 3, compare 3 and 4, 3 is still smallest
// j = 4, compare 3 and 5, 3 is still smallest
// since arr[1] = 3, no need to swap, arr = [2, 3, 8, 4, 5]

// third pass, start from arr[2]
// i = 2, j = i + 1 (max comparison 2)
// j = 3, compare 8 and 4, 4 is smallest
// j = 4, compare 4 and 5, 4 is still smallest
// swap arr[2] and arr[3], move smallest to front, arr = [2, 3, 4, 8, 5]

// fourth pass, start from arr[3]
// i = 3, j = i + 1 (max comparison 1)
// j = 4, compare 8 and 5, 5 is smallest
// swap arr[3] and arr[4], move smallest to front, arr = [2, 3, 4, 5, 8]

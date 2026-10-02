function bubbleSort(arr: number[]): number[] { 
  const n = arr.length;

  // outer loop for passes
  for (let i = 0; i < n - 1; i++) {
    let swapped = false;

    // inner loop for comparisons and swaps
    for (let j = 0; j < n - i - 1; j++) {

      // compare arr[j] and arr[j + 1]
      if (arr[j] > arr[j + 1]) {

        // swap if arr[j] > arr[j + 1]
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        swapped = true;
      }  
    }
    if (!swapped) break; // stop early if no swaps occurred in this pass
  }
  return arr;
}

// understand the problem
// we need to sort an array of numbers in ascending order
// repeatedly swap adjacent elements if they are in the wrong order
// continue until the array is sorted

// analyse an example
// consider the array [5, 3, 8, 4, 2]
// n = 5

// first pass through the array, start from arr[0]
// i = 0, j < n - i - 1 (4 comparisons max)
// j = 0, compare 5 and 3, swap them -> [3, 5, 8, 4, 2]
// j = 1, compare 5 and 8, no swap -> [3, 5, 8, 4, 2]
// j = 2, compare 8 and 4, swap them -> [3, 5, 4, 8, 2]
// j = 3, compare 8 and 2, swap them -> [3, 5, 4, 2, 8]
// observe that the largest element 8 has bubbled to the end of the array

// second pass starts from arr[0] and skips the sorted 8
// i = 1, j < n - i - 1 (3 comparisons max)
// j = 0, compare 3 and 5, no swap -> [3, 5, 4, 2, 8]
// j = 1, compare 5 and 4, swap them -> [3, 4, 5, 2, 8]
// j = 2, compare 5 and 2, swap them -> [3, 4, 2, 5, 8]

// third pass starts from arr[0] and skips the sorted 5 and 8
// i = 2, j < n - i - 1 (2 comparisons max)
// j = 0, compare 3 and 4, no swap -> [3, 4, 2, 5, 8]
// j = 1, compare 4 and 2, swap them -> [3, 2, 4, 5, 8]

// fourth pass starts from arr[0] and skips the sorted 4, 5 and 8
// i = 3, j < n - i - 1 (1 comparison max)
// j = 0, compare 3 and 2, swap them -> [2, 3, 4, 5, 8]
// final sorted array -> [2, 3, 4, 5, 8]
function bubbleSort(arr: number[]): number[] { 
  return [];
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
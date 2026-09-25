function matrix(n: number): number[][] { 

  // keep track of 5 values: counter, startRow, endRow, startCol, endCol
  let counter = 1;
  let startRow = 0;
  let endRow = n - 1;
  let startCol = 0;
  let endCol = n - 1;

  // form a results array to store the matrix
  const results: number[][] = [];
  for (let i = 0; i < n; i++) {
    results.push([]);
  }

  // use a while loop, it should continue running when startRow <= endRow and startCol <= endCol
  while (startRow <= endRow && startCol <= endCol) {
    // top row, fill in values from startCol(0) to endCol(n-1)
    for (let i = startCol; i <= endCol; i++) {
      results[startRow][i] = counter;
      counter++;
    }
    // increment startRow
    startRow++;

    // right col, fill in values from new startRow(1) to endRow(n-1)
    for (let i = startRow; i <= endRow; i++) {
      results[i][endCol] = counter;
      counter++;
    }
    // decrement endCol
    endCol--;

    // bottom row, fill in values from new endCol(n-2) to startCol(0)
    for (let i = endCol; i >= startCol; i--) {
      results[endRow][i] = counter;
      counter++;
    }
    // decrement endRow
    endRow--;

    // left col, fill in values from new endRow(n-2) to startRow(1)
    for (let i = endRow; i >= startRow; i--) {
      results[i][startCol] = counter;
      counter++;
    }
    // increment startCol
    startCol++;
  }

  return results;
}

// understand the problem

// each value will have 2 components, a row no and a column number value[row][column]
// when working on a row, keep row component constant while column conponent changes
// when working on a column, keep column component constant while row conponent changes

// start a while loop. keep while loop running until startRow > endRow or startCol > endCol
// inside the while loop, run a series of for loops to fill the circle
// start with row 0 and col 0

// for first row, fill up values with running sequence
//  1  2  3  4
//  *  *  *  *
//  *  *  *  *
//  *  *  *  *
// run a for loop 
// move start row forward

// for subsequent rows, fill up the right column first
//  1  2  3  4
//  *  *  *  5
//  *  *  *  6
//  *  *  *  7
// run a for loop but only fill up the value for the last column
// move end column backward

// move in reverse order along the bottom row
//  1  2  3  4
//  *  *  *  5
//  *  *  *  6
// 10  9  8  7
// fill up the bottom row in reverse order
// move end row backward

// move in reverse order along the left column
//  1  2  3  4
// 12  *  *  5
// 11  *  *  6
// 10  9  8  7
// run a for loop but only fill up the values for the first column
// move start column forward

// continue with nextt iteration of while loop

// use a for loop when u know the interations ahead of time 
// "do this n times"

// use a while loop when iterations uncertain or dynamic
// "keep doing this while something is true"
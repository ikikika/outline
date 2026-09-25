function matrix(n: number): number[][] { 
  return [];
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
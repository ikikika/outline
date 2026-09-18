function steps(n: number, row: number = 0, stairs: string = ''): void { 
  // we need to add row and stairs to the arguments as we need to compare them
  
  // base case: return if n is equal to row index. means we reach the end of the problem
  if (n === row) {
    return;
  }

  // if n === stairs.length, means we are at the end of the row
  if (n === stairs.length) {
    // print stairs
    console.log(stairs);
    // call the function again with the next row index
    return steps(n, row + 1);
  }

  // if column (stairs.length) is <= row index, means not at the end of the row 
  if (stairs.length <= row) {
    // update stairs, add a #
    stairs += '#';
  } else {
    // otherwise update stairs, add a space
    stairs += ' ';
  }

  // call the function again at the current row with the updated stairs string
  steps(n, row, stairs);
}

// analyse the problem
// output should have n rows and n columns
// each row should have n # characters and n - i spaces

// row  
// 0    #
// 1    #  #
// 2    #  #  #
// 3    #  #  #  #
// col `0  1  2  3

// observe that we should end the problem if we hit n rows
// observe that if stairs length === n, we are at the end of the row
// observe that if stairs length <= row, 
  // we should add a # to stairs
  // otherwise we should add a space to stairs

// how recursive functions work
// function printNumber(n: number): void { // always initialise optional argument
//
//  // always include a base case
//  // decide if theres no more work and stop the recursion
//   if (n === 0) {  
//     return;
//   }
//
//   console.log(n);
//   printNumber(n - 1); // must make sure the argument is changed
// }

// printNumber(5);
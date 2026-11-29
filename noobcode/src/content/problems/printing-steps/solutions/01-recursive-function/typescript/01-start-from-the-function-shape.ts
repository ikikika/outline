function steps(n: number): void {
  console.log('');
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
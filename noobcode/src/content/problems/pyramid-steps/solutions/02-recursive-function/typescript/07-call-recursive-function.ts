function pyramid(n: number, row = 0, stairs = ''): void {
    // add row and stairs to the arguments as we need to compare them in our recursive function
    
    // base case: escape the function as max index of rows is n-1
    if (row === n) {
      return;
    }
  
    // if stairs length === 2n-1, means we are at the last column in the row
    if (stairs.length === 2 * n - 1) {
      // output the stairs string
      console.log(stairs);
      // call the function again with the next row index
      return pyramid(n, row + 1);
    }
  
    // determine midpoint
    const midpoint = Math.floor((2 * n - 1) / 2);
    
    // determine whether to add a # or a space
    let add;
    if (midpoint - row <= stairs.length && midpoint + row >= stairs.length) {
      add = '#';
    } else {
      add = ' ';
    }
    
    // call the function again with the updated stairs string
    pyramid(n, row, stairs + add);
}

// analyse the problem
// n = 5

// row  
// 0   - - - - # - - - -
// 1   - - - # # # - - -
// 2   - - # # # # # - -
// 3   - # # # # # # # -
// 4   # # # # # # # # #
// col 0 1 2 3 4 5 6 7 8

// analyse another example
// n=4
// row
// 0   - - - # - - -
// 1   - - # # # - -
// 2   - # # # # # -
// 3   # # # # # # #
// col 0 1 2 3 4 5 6

// observations are accurate
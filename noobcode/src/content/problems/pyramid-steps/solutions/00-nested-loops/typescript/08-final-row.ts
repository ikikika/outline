function pyramid(n: number): void {
  // loop through n rows
  for(let row = 0; row < n; row++) {

    // initialize a variable to store the row string
    let stairs = '';
    
    // initialise a variable to store the number of columns
    let cols = 2*n-1;
    
    // if row < n-1,
    if(row < n-1) {

      // loop through from column 0 to (n-row-2) inclusive, print spaces
      for(let col = 0; col <= n-row-2; col++) {
        stairs += ' ';
      }

      // loop through from column (n-row-1) to (n-1+row) inclusive, print #
      for(let col = n-row-1; col <= n-1+row; col++) {
        stairs += '#';
      }

      // loop through from column (n+row) to (2n-2) inclusive, print spaces
      for(let col = n+row; col < 2*n-1; col++) {
        stairs += ' ';
      }

    } else {
    // else 
    
      // set 2n-1 columns to #
      for(let col = 0; col < 2*n-1; col++) {
        stairs += '#';
      }
      
    }
    // print the row string
    console.log(stairs);

  }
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

// colummn indexes
// | row     | spc start | spc end | # start | # end    | spc start | spc end |
// | 0       | 0         | 3       | 4       | 4        | 5         | 8       |
// | 1       | 0         | 2       | 3       | 5        | 6         | 8       |
// | 2       | 0         | 1       | 2       | 6        | 7         | 8       |
// | 3       | 0         | 0       | 1       | 7        | 8         | 8       |
// | 4       | NA        | NA      | 0       | 8        | NA        | NA      |
// | formula | 0         | n-row-2 | n-row-1 | n-1+row  | n+row     | 2n-1    |

// analyse another example
// n=4
// row
// 0   - - - # - - -
// 1   - - # # # - -
// 2   - # # # # # -
// 3   # # # # # # #
// col 0 1 2 3 4 5 6

// | row     | spc start | spc end | # start | # end    | spc start | spc end |
// | 0       | 0         | 2       | 3       | 3        | 4         | 6       |
// | 1       | 0         | 1       | 2       | 4        | 5         | 6       |
// | 2       | 0         | 0       | 1       | 5        | 6         | 6       |
// | 3       | NA        | NA      | 0       | 6        | NA        | NA      |
// | formula | 0         | n-row-2 | n-row-1 | n-1+row  | n+row     | 2n-1    |

// formulas are accurate

// observe that output should have n rows and 2n-1 columns
// observe that for rows < index (n-1),
  // position of spaces before the # is from column 0 to (n-row-2)
  // position of # starts at column with index (n-row-1) and ends at (n+row)
  // position of spaces after the # is from column (n+row) to (2n-1)
// observe that for row index (n-1),
  // # starts at column 0 and ends at (2n-1)

// we can write a series of nested loops, 
  // 1 to loop through rows 
  // 3 to loop through columns within rows to determine whether to print spaces before, # or spaces after
// as we loop through columns, divide into 3 cases
  // from col 0 to (n-row-2), print spaces
  // from col (n-row-1) to (n-1+row), print #
  // from col (n+row) to (2n-1), print spaces
// after each row, print a new line
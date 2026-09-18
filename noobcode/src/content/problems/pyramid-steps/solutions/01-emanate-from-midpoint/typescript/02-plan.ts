function pyramid(n: number): void {
    // determine midpoint

    // loop through rows

        // initialise variable for row string

        // loop through columns

            // determine whether to print spaces or #
        
        // print the row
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

// observe that the midpoint is at column index (n-1)
// observe that there are (row) # characters to the left and right of the midpoint
// observe that there are (n-row-1) spaces to the left and right of the # characters
// observe that if the column index <= midpoint - row and >= midpoint + row, print # else print spaces

// analyse another example
// n=4
// row
// 0   - - - # - - -
// 1   - - # # # - -
// 2   - # # # # # -
// 3   # # # # # # #
// col 0 1 2 3 4 5 6

// observations are accurate
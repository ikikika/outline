function steps(n: number): void {
  // loop through n rows

    // initialize an empty string to store the row, "stairs"
  
    // loop through n columns within each row

      // if column index is less than or equal to row index, 
        
        // add # to stairs
        
        // otherwise add a space to stairs
  
     // print the row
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

// observe that if column index is less than or equal to row index, print #

// we can write 2 loops, 
  // 1 to loop through rows 
  // 1 to loop through columns within rows
// as we loop through columns
  // if column index is less than or equal to row index, print #
  // otherwise print a space
// after each row, print a new line



function fib(n: number): number {

  // initialise a results array
  const results = [0,1];

  // write a for loop to form the first n items in teh fib series
  for( let i=2; i<= n; i++ ){
    // last item
    const a = results[i-1];
    // second last item
    const b = results[i-2]
    // current item
    results.push(a+b)
  }
    
  return results[n];
}

// understand the problem

// form the fibonacci sequence first
// loop through n integers, adding preceeding 2 items to get the new item

// runtime complexity: linear
// only 1 for loop, start at fixed number and iterate until we reach the answer

// not hte most optimal approach, since we need to form the intermediate items first before we can get to the answer we want.
// easier to crash if n is too large
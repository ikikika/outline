function memoise(fn: MemoisedFunction) {
  const cache: CacheType = {};
  return function(...args: number[]) {   
    const key = args.join(",");
    if (key in cache) {         // has calculated before
      return cache[key];
    }
    const result = fn(...args); // if never calcualted before, calculate and store in cache
    cache[key] = result;
    return result;
  };
}
function slowFib(n: number): number {
  if(n < 2) {
    return n;
  }
  return fib(n - 1) + fib(n - 2); // this still calls the memoised version
}

const fib: MemoisedFunction = memoise(slowFib);

interface MemoisedFunction {
  (...args: number[]): number;
}

type CacheType = Record<string, number>;

// understand the problem

//                          fib(5)
//                     /               \ 
//               fib(4)                 fib(3)
//              /      \                   / \
//        fib(3)        fib(2)        fib(2) fib(1)
//         / \           / \           / \
//    fib(2) fib(1) fib(1) fib(0) fib(1) fib(0)
//      / \
// fib(1) fib(0)

// fib(4) -> 8 calls to fib function 
// fib(5) -> 15 calls to fib function
// fib(6) -> 27 calls to fib function
// exponential time

// notice fib(3), fib(2), fib(1) repeaqtedly being called
// adds to complexity
// use memoization to store results of previous calls to reduce complexity

// memoization
// store arugments of each function call along with the result
// if function is called again with the same arguments,
// return the precomputed result rather than running the function again

// function memoise(fn) {
//   const cache = {};
//   return function(...args) {   // ...args simply means consider all arguments passed to the function
//     if (cache[args]) {         // has calculated before
//       return cache[args];
//     }
//     const result = fn(...args); // if never calcualted before, calculate and store in cache
//     cache[args] = result;
//     return result;
//   };
// }
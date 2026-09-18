// helper function to clean a string
function cleanString(str: string): string {

  // remove any non-alphanumeric characters
  return str.replace(/[^\w]/g, '')
  // convert to lowercase
  .toLowerCase()
  // split into an array
  .split('')
  // sort the array
  .sort()
  // join the array back into a string
  .join('')
}

function anagrams(string1: string, string2: string): boolean {
  // clean and compare the strings
  return cleanString(string1) === cleanString(string2);
}

// understand the problem
// we need to check if two strings are anagrams of each other
// anagrams are strings that have the same characters in the same quantity
// only consider characters, not spaces or punctuation
// consider capital letters to be the same as lower case

// clean both strings of any non-alphanumeric characters
// convert to lowercase
// sort the strings
// compare the sorted strings
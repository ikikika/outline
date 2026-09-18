function anagrams(string1: string, string2: string): boolean {
  return false;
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
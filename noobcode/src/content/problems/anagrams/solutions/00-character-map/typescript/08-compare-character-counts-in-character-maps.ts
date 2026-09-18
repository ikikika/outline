// make a common helper function to build a character map
function buildCharacterMap(string: string): Record<string, number> {
  const characterMap: Record<string, number> = {};

  // convert all alphanumeric characters to lowercase and remove non-alphanumeric characters
  const cleanedString = string.replace(/[^\w]/g, '').toLowerCase(); // w = word character (alphanumeric and underscore)

  // loop through all the characters in the string using a for of loop
  for (let char of cleanedString) {

    // if the character is not in the map, add it to the map with a value of 1
    // else increment the value of the character in the map
    characterMap[char] = characterMap[char] + 1 || 1;
    
  }

  return characterMap;
}

function anagrams(string1: string, string2: string): boolean {
  // build character maps for both strings
  const charMapA = buildCharacterMap(string1);
  const charMapB = buildCharacterMap(string2);

  // compare the character maps
  if (Object.keys(charMapA).length !== Object.keys(charMapB).length) {

    // if length of character maps are not the same, return false
    return false;
  }
  
  // loop through the first character map
  for (let char in charMapA) {

    // if the count of the character in the first character map is not the same as the count of the character in the second character map, return false
    // we only need to check the count and not the characters because if the character does not exist in the second character map, it will automatically return false
    if (charMapA[char] !== charMapB[char]) {
      return false;
    }
  }

  // if we make it through the loop, return true
  return true;
}

// understand the problem
// we need to check if two strings are anagrams of each other
// anagrams are strings that have the same characters in the same quantity
// only consider characters, not spaces or punctuation
// consider capital letters to be the same as lower case

// ultimately, check if 2 strings have the same character counts

// steps to build a regex
// /     /g
// /[   ]/g
// /[^\w]/g
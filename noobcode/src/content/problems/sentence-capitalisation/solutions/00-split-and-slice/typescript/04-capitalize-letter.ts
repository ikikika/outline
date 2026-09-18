function capitalize(str: string): string { 
  // initialize an empty array to store the words
  const words: string[] = [];

  // split the string into an array of words and loop through them
  for (let word of str.split(' ')) {

    // access first letter, capitalize it, and add it to the rest of the word
    const capitalized = word[0].toUpperCase() + word.slice(1);

    // push the capitalized word to the array
    words.push(capitalized);
  }
  
  // join the array back into a string
  return words.join(' ');
}

// how slice works
// const word = 'hello'
// word.slice(1) // 'ello'
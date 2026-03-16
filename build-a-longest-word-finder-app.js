 

function findLongestWordLength (sentence) {
  let max = 0;
  for (let word of sentence.split(" ")) {
    if (word.length > max) {
      max = word.length;
    }
  }
  return max;
}

 


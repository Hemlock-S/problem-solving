function canBeTypedWords(text, brokenLetters) {
  const broken = new Set(brokenLetters.split(""));

  function can(word) {
    for (let c of word) {
      if (broken.has(c)) {
        return false;
      }
    }
    return true;
  }

  let count = 0;
  // for (let word of text.split(" ")) {
  //     if (can(word)) {
  //         count += 1;
  //     }
  // }
  text.split(" ").forEach((word) => {
    if (can(word)) {
      count += 1;
    }
  });

  return count;
}
console.log(canBeTypedWords("hello world", "ed"));

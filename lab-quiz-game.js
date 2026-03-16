 

let questions = [];
let q1 = {
  category: "python",
  question: "When was python invented?",
  choices: ["1990","1989","1991"],
  answer: "1989"
};
let q2 = {
  category: "js",
  question: "What operator is used to get all the non destructured values of an object?",
  choices: ["rest","spread","concat"],
  answer: "spread"
};
let q3 = {
  category: "python",
  question: "What will print(type([])) output?",
  choices: ["<class 'tuple'>","<class 'list'>", "<class 'set'>"],
  answer: "<class 'list'>"
};
let q4 = {
  category: "java",
  question: "Which of these is not a primitive type in Java?",
  choices: ["int","String","boolean"],
  answer: "String"
};
let q5 = {
  category: "js",
  question: "How will you find the index of an element in an array/string in js?",
  choices: ["valOf obj", "indexOf obj","obj.indexOf('val')"],
  answer: "obj.indexOf('val')"
};
questions.push(q1,q2,q3,q4,q5);
function getRandomQuestion (arr) {
  let max = arr.length
  let randomInt = Math.floor(Math.random()*(max));
  return arr[randomInt];
}
function getRandomComputerChoice (arr) {
    let max = arr.length
    let randomInt = Math.floor(Math.random()*(max));
    return arr[randomInt];
}
function getResults (q,c) {
  if (q.answer === c) {
    return "The computer's choice is correct!";
  } else {
    return `The computer's choice is wrong. The correct answer is: ${q.answer}`;
  }
}

 


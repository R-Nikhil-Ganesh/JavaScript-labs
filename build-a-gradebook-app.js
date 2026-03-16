 

function getAverage (test_scores) {
  let total = test_scores.reduce((accumulator, currentval) => accumulator+currentval,0);
  return total/test_scores.length;
}
function getGrade (score) {
  if (score == 100) {
    return "A+"
  }
  else if (score >= 90 && score <= 99) {
    return "A"
  }
  else if (score >= 80 && score <= 89) {
    return "B"
  }
  else if (score >= 70 && score <= 79) {
    return "C"
  }
  else if (score >= 60 && score <= 69) {
    return "D"
  }
  else {
    return "F"
  }
}
function hasPassingGrade (score) {
  if (getGrade(score) === "F") {
    return false
  }
  else {
    return true
  }
}
function studentMsg (test_scores,score) {
  if (hasPassingGrade(score) === true) {
    return `Class average: ${getAverage(test_scores)}. Your grade: ${getGrade(score)}. You passed the course.`
  }
  else {
    return `Class average: ${getAverage(test_scores)}. Your grade: ${getGrade(score)}. You failed the course.`
  }
}


 


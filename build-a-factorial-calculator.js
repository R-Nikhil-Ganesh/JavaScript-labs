 
let num = 15;
function factorialCalculator (number) {
  let result = 1;
  if (number == 0) {
    return result
  }
  for (let i = 1; i <= number; i++) {
    result *= i;
  }
  return result;
}
let factorial = factorialCalculator(num);
let resultMsg = `Factorial of ${num} is ${factorial}`;
console.log(resultMsg);
 



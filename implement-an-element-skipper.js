 

function dropElements(arr, func) {
  let i = 0;
  while (!func(arr[i]) && i < arr.length) {
    i += 1;
  }
  return arr.slice(i);
}
console.log(dropElements([1, 2, 3], function(n) {return n > 0;}))
console.log(dropElements([1, 2, 3, 4], function(n) {return n > 5;}))
console.log(dropElements([0, 1, 0, 1], function(n) {return n === 1;}))

 


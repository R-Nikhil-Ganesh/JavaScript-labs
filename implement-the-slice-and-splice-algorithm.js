// Removed start and end markers

function frankenSplice (arr1,arr2,index) {
  let arr3 = arr2.slice(0,index);
  for (let i = 0; i < arr1.length; i++) {
    arr3.push(arr1[i]);
  }
  for (let i = index; i < arr2.length; i++) {
    arr3.push(arr2[i]);
  }
  return arr3;
}
console.log(frankenSplice([1, 2, 3], [4, 5], 1))



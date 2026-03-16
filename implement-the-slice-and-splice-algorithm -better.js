 

function frankenSplice (arr1,arr2,index) {
  let arr3 = arr2.slice();
  arr3.splice(index,0,...arr1);
  return arr3;
}  
console.log(frankenSplice([1, 2, 3], [4, 5], 1))//[ 4, 1, 2, 3, 5 ]

 


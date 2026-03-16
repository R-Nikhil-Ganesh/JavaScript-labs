 

function chunkArrayInGroups (arr,num) {
  let i = 0;
  let res = [];
  while (i < arr.length) {
    let p = [];
    for (let j = 0; j < num; j++){
      if (i + j < arr.length){
        p.push(arr[i + j]);
      }
    }
    res.push(p);
    i += num;
  }
  return res;
}
console.log(chunkArrayInGroups(["a", "b", "c", "d"], 2))
console.log(chunkArrayInGroups([0, 1, 2, 3, 4, 5], 4))

 


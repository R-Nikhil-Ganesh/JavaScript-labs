 

function uniteUnique(...args) { 
  let res = [];
  for (let arg of args) { 
    for (let j of arg) { 
      if (!(res.includes(j))){ 
        res.push(j);
        }
      }
   } 
  return res; 
}
console.log(uniteUnique([1, 3, 2], [5, 2, 1, 4], [2, 1]))

 


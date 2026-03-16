 

const sumFibs = num => {
  let c = 0;
  let i = 0;
  let j = 1;
  while (j <= num) {
    if (j %2 != 0) {
      c += j;
    }
    let t = i+j;
    i = j;
    j = t;
  }
  return c
}
console.log(sumFibs(1000))



 


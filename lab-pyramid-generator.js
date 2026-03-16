 

const pyramid = (str, num, bool) => {
  let res = "\n";
  if (bool == false) {
    for (let i = 1; i <= num; i++) {
      for (let j = 0; j < num-i; j++) {
        res+=" ";
      }
      for (let k = 1; k < 2*i; k++) {
        res+= str;
      }
      res += "\n";
    }
  }
  else {
    for (let i = num; i >= 1; i--) {
        for (let j=0; j < num-i; j++) {
          res += " ";
        }
        for (let k = 1; k < 2*i; k++) {
          res += str;
        }
        res += "\n";
    }
  }
  return res;
}
console.log(pyramid("p", 5, true))

 


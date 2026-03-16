 

function mutation (arr) {
  let arr0sp = arr[0].toLowerCase().split("");
  for (let ch of arr[1].toLowerCase()){
    if (!(arr0sp.includes(ch))) {
      return false;
    }
  }
  return true;
}

 


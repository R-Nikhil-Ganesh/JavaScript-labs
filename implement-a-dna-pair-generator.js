 

function pairElement (str) {
  let res = [];
  for (let i of str){
    let p = [];
    p.push(i);
    if (i == "A") {
      p.push("T");
    }
    if (i == "T") {
      p.push("A")
    }
    if (i == "C") {
      p.push("G")
    }
    if (i == "G") {
      p.push("C")
    }
    res.push(p)
  }
  return res;
}
console.log(pairElement("ATCGA"))

 


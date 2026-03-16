 

function titleCase(str) {
  let split = str.split(" ");
  for (let i = 0; i < split.length; i++) {
    split[i] = split[i][0].toUpperCase() + split[i].slice(1).toLowerCase();
  }
  return split.join(" ");
}
console.log(titleCase("i like to code"));
console.log(titleCase("HERE IS MY HANDLE HERE IS MY SPOUT"))
console.log(titleCase("sHoRt AnD sToUt"))


 


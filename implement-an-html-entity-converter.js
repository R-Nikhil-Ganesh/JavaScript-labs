 

function convertHTML (str) {
  let rep = {
    "&" : "&amp;",
    "<" : "&lt;" ,
    ">" : "&gt;" ,
    '"' :"&quot;",
    "'" :"&apos;",
  };
  str = str.split("");
  for (let i = 0; i < str.length; i++) {
    if (Object.hasOwn(rep, str[i])) {
      str[i] = rep[str[i]];
      console.log(str[i]);
    }
  }
  return str.join("");
}
console.log(convertHTML("Dolce & Gabbana"))

 


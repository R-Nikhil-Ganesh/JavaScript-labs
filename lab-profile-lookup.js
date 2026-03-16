 

let contacts = [
  {
    firstName: "Akira",
    lastName: "Laine",
    number: "0543236543",
    likes: ["Pizza", "Coding", "Brownie Points"],
  },
  {
    firstName: "Harry",
    lastName: "Potter",
    number: "0994372684",
    likes: ["Hogwarts", "Magic", "Hagrid"],
  },
  {
    firstName: "Sherlock",
    lastName: "Holmes",
    number: "0487345643",
    likes: ["Intriguing Cases", "Violin"],
  },
  {
    firstName: "Kristian",
    lastName: "Vos",
    number: "unknown",
    likes: ["JavaScript", "Gaming", "Foxes"],
  },
];
function lookUpProfile (name,prop) {
  for (let p of contacts) {
    for (let val in p) {
      if(p[val] == name) {
        if (!p.hasOwnProperty(prop)) {
          return "No such property";
        } else {
          return p[prop];
        }
      }
    }
  }
  return "No such contact";
}
console.log(lookUpProfile("Kristian", "lastName"))

 


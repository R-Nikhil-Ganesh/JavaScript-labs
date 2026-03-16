 

const lunches = [];
const addLunchToEnd = (arr,str) => {
  arr.push(str);
  console.log(`${str} added to the end of the lunch menu.`);
  return arr;
}
const addLunchToStart = (arr,str) => {
  arr.unshift(str);
  console.log(`${str} added to the start of the lunch menu.`)
  return arr;
}
const removeLastLunch = arr => {
  if (arr.length == 0) {
    console.log("No lunches to remove.");
  } else {
    console.log(`${arr.pop()} removed from the end of the lunch menu.`)
  }
 return arr;
}
const removeFirstLunch = arr => {
  if (arr.length == 0) {
    console.log("No lunches to remove.");
  } else {
    console.log(`${arr.shift()} removed from the start of the lunch menu.`)
  }
 return arr;
}

const getRandomLunch = arr => {
  if (arr.length == 0) {
    console.log("No lunches available.")
  } else {
  let max = arr.length;
  let min = 0;
  const randomInt = Math.floor(Math.random()*(max));
  console.log(`Randomly selected lunch: ${arr[randomInt]}`);
  }
}

const showLunchMenu = arr => {
  if (arr.length == 0) {
    console.log("The menu is empty.");
  } else {
    console.log("Menu items: " + arr.join(", "));

  }

}
showLunchMenu(["Greens", "Corns", "Beans"]);
removeFirstLunch(["Greens", "Corns", "Beans"]);
removeFirstLunch(["Salad", "Eggs", "Cheese"]);

 


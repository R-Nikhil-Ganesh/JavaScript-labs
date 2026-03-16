 

let inventory = [];
function findProductIndex(name_arg) {
  for (let value of inventory) {
    if (value["name"] == name_arg.toLowerCase()) {
      return inventory.indexOf(value)
    }
  }
  return -1
}
function addProduct(obj) {
  let f =1 ;
  for (let value of inventory) {
    if (obj["name"].toLowerCase() == value["name"]) {
      value["quantity"] += obj["quantity"];
      f = 0;
       console.log(`${value["name"]} quantity updated`);
       break;
    }
  }
  if (f==1){
  obj["name"]=obj["name"].toLowerCase();
  inventory.push(obj);
  console.log(`${obj["name"]} added to inventory`);
  }
}
function removeProduct(prod_name,qty) {
  let f = 1;
  for (let value of inventory) {
    if (value["name"].toLowerCase() == prod_name.toLowerCase()){
      f == 0;
      if (value["quantity"]-qty == 0) {
        f == 0;
        inventory.splice(inventory.indexOf(value),1);
        console.log(`Remaining ${prod_name.toLowerCase()} pieces: ${value["quantity"]}`);
      }
      else if (value["quantity"]-qty < 0) {
        f = 0;
        console.log(`Not enough ${prod_name.toLowerCase()} available, remaining pieces: ${value["quantity"]}`);
        break;
      }
      else {
        f = 0;
        value["quantity"] -= qty;
        console.log(`Remaining ${prod_name.toLowerCase()} pieces: ${value["quantity"]}`);
        break;
      }
    }
  }
  if (f==1) {
  console.log(`${prod_name.toLowerCase()} not found`);
  }
}



 


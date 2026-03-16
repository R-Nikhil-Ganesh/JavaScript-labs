 

function generatePassword (len) {
  let helper = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()";
  let hel_len = (helper.length);
  let password = ""
  for (let i = 0; i < len; i++) {
    let r_i = Math.floor(Math.random()*hel_len);
    password += helper[r_i];
  }
  return(`${password}`);
}
let password = generatePassword(5);
console.log(`Generated password: ${password}`);


 


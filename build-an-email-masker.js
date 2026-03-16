 

const maskEmail = (email) => {
  return email.replace(email.slice(1,email.indexOf('@')-1),"*".repeat(email.indexOf('@')-2));
}
let email = "apple.pie@example.com";
console.log(maskEmail(email));
email = "freecodecamp@example.com";
console.log(maskEmail(email));
email = "info@test.dev";
console.log(maskEmail(email));

 


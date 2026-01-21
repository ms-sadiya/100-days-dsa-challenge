// // Number is even or add
// function numCheck(a) {
//   if (a % 2 === 0) {
//     return "Even";
//   } else {
//     return "Odd";
//   }
// }

// console.log(numCheck(5)); // Odd

// // Number is prime or not
// function primeOrNot(a){
//   if(a===2){
//     return "Prime"
//   }else if(a %2 ===0 && a<=1){
//     return "Not Prime"
//   }
//   else{
//     return "Prime"
//   }
// }

// console.log(primeOrNot(75));

// Valid voter
// let input = prompt("What's your age?");
// let age = Number(input);

// if (input === null || input.trim() === "" || isNaN(age)) {
//   console.log("Wrong Input");
// }
// else if (age >= 18) {
//   console.log("You are eligible for voting");
// }
// else {
//   console.log("You are not eligible for voting");
// }

// SHop discount
// let amount = Number(prompt("What is your final amount?"));
// let discount = 0;
// if (amount > 0 && amount <= 5000) {
//   discount = 0;
// } else if (amount > 5000 && amount <= 7000) {
//   discount = 5;
// } else if (amount > 7000 && amount <= 9000) {
//   discount = 10;
// } else if (amount > 9000) {
//   discount = 20;
// }

// console.log(amount - Math.floor((discount * amount) / 100));

// Electricity Bill
let unit = Number(prompt("Enter your electricity bill"));//700
let amount = 0
if(unit>=400){
  amount = (unit-400) * 13; //3900
  unit = 400
}
if(unit>200 && unit<=400){
  amount += (unit-200) * 8;
  unit = 200;
}
if(unit>100 && unit<=200){
  amount +=(unit-100) * 6;
  unit = 100;
}
amount += unit *4;
console.log(amount);
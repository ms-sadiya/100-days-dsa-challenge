// Arithmetic Operator

// let a = 7;
// let b = 2;

// console.log(b/a); //Quotient
// console.log(a%b); //Remainder
// console.log(b%a); //Remainder only 2 is left and 2 is not divided by 2

// Relational Operator
// let a = 5; //assignment operator (=)
// let b = 10;
// let c = "5";

// console.log(a > b); // false
// console.log(a < b); //true
// console.log(a >= b); // false
// console.log(a <= b); //true
// console.log(a === c); //false
// console.log(a == c); //true
// console.log(10 != 10); //false

// Logical operator

// Sum of Digits
// let a = 1 + 2 + 3 + 4;

// console.log(a);

// // Reverse a string
// let b = 120;
// let c = 10;

// console.log(b / c);

// // Check palindrome number;
// function isPalindrome(num) {
//   let original = num;
//   let Reverse = 0;

//   while (num > 0) {
//     let digit = num % 10;
//     Reverse = Reverse * 10 + digit;
//     num = Math.floor(num / 10);
//   }

//   return original === Reverse;
// }

// console.log(isPalindrome(121));

// // Reverse String
// function revereString(num) {

//   let reverse = 0;

//   while (num > 0) {
//     let digit = num % 10;
//     reverse = reverse * 10 + digit;
//     num = Math.floor(num/10)
//   }

//   return reverse
// }

// console.log(revereString(210));

// // Swap two numbers
// let num1 = 5;
// let num2 = 10;

// let num;

// num=num1; //num=5
// num1=num2 //num1=10
// num2 = num //num2 = 5

// console.log(num1);
// console.log(num2);

// // Count digits
// function countDigits(num){
//   let count = 0;

//   while(num>0){
//     count++;
//     num = Math.floor(num / 10);
//   }

//   return count;
// }

// console.log(countDigits(98765));

// FInd Largest of 3 numbers
// let a= 10;
// let b = 25;
// let c = 15;

// if(a>b && a>c){
//   console.log("a is largest",  a);
// }else if (b>a && b>c){
//   console.log("b is largest", b);
// }else if(c>a && c>b){
//   console.log("c is largest", c);
// }

// console.log(Math.max(a,b,c));

// // CHeck even or odd
// function isEvenOrOdd(num){
//   if(num%2 === 0) {
//     return "Even";
//   }else{
//     return "Odd"
//   }
// }

// console.log(isEvenOrOdd(7));

// Valid Triangle Check
// function validTriangle() {
//   let a = 3;
//   let b = 4;
//   let c = 5;
//   if (a + b > c && a + c > b && b + c > a) {
//     console.log("Valid");
//   } else {
//     console.log("Invalid");
//   }
// }
// validTriangle()

// Check Eligible to Vote
function isElgibleToVote(age, citizen){
  if(age>=18 && citizen === true){
    return "You are Eligile"
  }
  else return "You are not Eligible"
}

console.log(isElgibleToVote(19, true));

console.log(-"5");
console.log(typeof(-"5"));
console.log(!" ");

let i =11;

i = i++ + ++i;
console.log(i);

let a = 11;
let b = 22;

let c = a+b+ a++ + b++ + ++a + ++b;
console.log(a);
console.log(b);
console.log(c);

let num = true;
num++;

console.log(num);



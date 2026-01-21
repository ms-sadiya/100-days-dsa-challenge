// console.log(Math.round(10.6));
// console.log(Math.round(10.3));

// console.log(Math.ceil(10.1)); //11
// console.log(Math.floor(-3.2)); //10

// console.log(Math.trunc(18.98));
// console.log(Math.pow(2,5)); //2 ^ 5 =  32
// console.log(Math.sqrt(25));
// console.log(Math.cbrt(8));
// console.log(Math.abs(-20));
// console.log(Math.max(78,65,52));
// console.log(Math.min(78,65,52));
// console.log(Math.floor(Math.random()*5)); //It gives value between 0 and 1
// let a = 3.458;

// console.log(a.toFixed(2));
// console.log(a.toFixed(0));

// DSA Questions

// 1️⃣ Convert float to integer (truncate)
function truncateNumber(x) {
  return Math.trunc(x);
}
console.log(truncateNumber(3.9));

// 2️⃣ Round down a number
function roundNumber(x) {
  return Math.floor(x);
}
console.log(roundNumber(-2.3));

// 3️⃣ Price formatting (UI based)
function priceFormatting(x) {
  return x.toFixed(1);
}

console.log(priceFormatting(19.567));

// 4️⃣ Count integers in a range
function countInteger(a, b) {
  return Math.floor(b) - Math.ceil(a) + 1;
}

console.log(countInteger(3.2, 7.8));

// Calculate area and perimeter
function calculateArea(a, b) {
  if (a <= 0 || b <= 0) return "Invalid input";
  return a * b;
}

function calculatePerimeter(a, b) {
  if (a <= 0 || b <= 0) return "Invalid input";
  return 2 * (a + b);
}

// Area of triangle using Heron's formula
function areaOfTriangle(a, b, c) {

  // Valid triangle check
  if (a <= 0 || b <= 0 || c <= 0) {
    return "Sides must be positive";
  }

  if (a + b <= c || a + c <= b || b + c <= a) {
    return "Not a valid triangle";
  }

  // Semi-perimeter
  let s = (a + b + c) / 2;

  // Area
  return Math.sqrt(s * (s - a) * (s - b) * (s - c));
}

console.log(areaOfTriangle(5, 3, 4));

// area of circle 
function areaOfCircle(r){
  return Number((Math.PI*r*r).toFixed(2))
}
console.log(areaOfCircle(12));


let f = 10;
let g = "20";
let h = 20;
let i = "20";

console.log("normal comparison");

console.log(Object.is(f,g));
console.log(Object.is(f,h));
console.log(Object.is(g,i));
// it will show false as Object.is() method checks whether two values are the same value or not. It returns true if the values are the same otherwise false.

//NaN MEANS NOT a NUMBER

let a= "hello"/20;
console.log(a);
// it will show NaN as hello is not a number so it will return NaN

console.log("NaN comparison");

console.log(NaN==NaN); // false kyuki standard equality operator (==) ke hisab se NaN is not equal to NaN
console.log(Object.is(NaN , NaN)); // true kyuki Object.is() ke hisab se NaN is equal to NaN

//special case me
console.log("special case comparison 0");           

let a1= 0;
let b1= -0;
console.log(a1==b1); // true kyuki standard equality operator (==) ke hisab se 0 is equal to -0
console.log(Object.is(a1 , b1)); // false kyuki Object.is() ke hisab se 0 is not equal to -0        




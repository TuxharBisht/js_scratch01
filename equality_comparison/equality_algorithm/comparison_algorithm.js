//yeah == ke comparison algorithm hai
// do value ko compare karta hai or jaaroorat padhne pe unke data type b convert kar deta hai
console.log("loose equality comparison");
let a=10;
let b="10"; 
console.log(a==b); // true kyuki standard equality operator (==) ke hisab se 10 is equal to "10"


//strict equality comparison ===
console.log("strict equality comparison");
// ye compare to karta hai par data type change  nahi karta
let c=10;
let d="10";
console.log(c===d); // false kyuki strict equality operator (===) ke hisab se 10 is not equal to "10"


//same zero comparison
console.log("same zero comparison");
let e=0;
let f=-0;
console.log(e==f);
// true kyuki standard equality operator (==) ke hisab se 0 is equal to -0
// same as NaN comparison

//same value comparison
console.log("same value comparison");
let g=NaN;
let h=NaN;
console.log(g==h);      
console.log(Object.is(g,h)); // true kyuki Object.is() method ke hisab se NaN is equal to NaN
//same as object comparison


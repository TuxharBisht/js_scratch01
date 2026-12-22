console.log("BUILT-IN OBJECTS");
console.log("Math square root of 25:", Math.sqrt(25));
//Math is predefined

//date
const today = new Date();
console.log("Current year:", today.getFullYear());

//json stands for javascript object notation
//json string mein convert karta hai. with JSON.stringify 
const student = { name: "Tushar", age: 20 };
const jsonText = JSON.stringify(student);
console.log("JSON string:", jsonText);

//array
const numbers = [10, 20, 30];
console.log("Array length:", numbers.length);

//REGEXP is used as a find option
const pattern = /hello/i; //i for case insenstive flag so hello HELLO Hello wont affect searching
console.log("RegExp match:", pattern.test("Hello bro"));

//promise 
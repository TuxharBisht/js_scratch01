const student = require("./student.json"); //json file ko load karta hai require("filepath") 

console.log(student);
console.log(student.name);
console.log(student.age);
console.log(student.cource);
console.log(student.address);
console.log(student.college);
console.log(student.college.name);// to call from nested object
//object to string
const result =  JSON.stringify(student);
console.log(typeof result , result); // JSON.stringify is used to put output in a string
//string to object
const parsestudent = JSON.parse(result)  //parsestudent as javascript object
console.log(student);                    //convert result as string to javascript again



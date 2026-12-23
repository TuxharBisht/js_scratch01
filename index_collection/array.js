let student = ["TUSHAR" , "KAPISH" , 12 , 54.5]
//yaha har tarah ka data type use kar sakte hai
console.log(student[0]);
// yaha oe 0 call kia index me jiska matlab h 1

student[0]="KUNAL";
console.log(student[0]);
//modify array value

console.log(student.length);
// push()	Last mein element add karta hai.
// pop()	Last element remove karta hai.
// unshift()	Starting mein element add karta hai.
// shift()	Starting ka element remove karta hai.
// indexOf()	Element ka index find karta hai.
// includes()	Check karta hai element present hai ya nahi.
// slice()	Array ka portion return karta hai.
// splice()	Elements add, remove ya replace karta hai.
student.push("RAHUL");
console.log(student[2]);
console.log(student.indexOf("RAHUL"));

console.log("DATA TYPE");

let text = "Hello";          
let count = 10;              
let bigCount = 123n;  //n used to declare its not mormal number its a bigint       
let isReady = true;          
let emptyValue = null;   
// typeof null is "object"    
let notAssigned;             
let uniqueId = Symbol("id"); 
//Symbol ek aisi unique value banata hai jo doosri Symbol value se different hoti hai, chahe dono ka description same ho.
console.log(typeof text, text);
console.log(typeof count, count);
console.log(typeof bigCount, bigCount);
console.log(typeof isReady, isReady);
console.log(typeof emptyValue, emptyValue); 
console.log(typeof notAssigned, notAssigned);
console.log(typeof uniqueId, uniqueId.toString());


//SYMBOL
console.log("Symbol");

const firstid=Symbol("id");
const secondid=Symbol("id");

console.log("are they equal" , firstid === secondid );

const student = 
{
    name:"tushar" , 
    [firstid]:101
};
console.log("student name:" , student.name);
console.log("unique id: " , student[firstid]);



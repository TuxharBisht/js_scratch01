const student = new Map();
//add values
student.set("name" , "tushar" );
student.set("age" ,20);
student.set("class" , "bca");

//access data
console.log(student.get("name"));

//check data
console.log(student.has("age"));

//erasing 
student.delete("age");

//now display erased data
console.log(student);






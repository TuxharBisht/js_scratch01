//Object Prototype and Prototypal Inheritance
console.log("OBJECT PROTOTYPE");

const person =
{
    city:"ludhiana" , introduce()
    {
        return "i live in" + this.city // this refers to call the object ( peron.city) but in this we call this 
    }
};

const student =
{
  name : " tushar"
};

Object.setPrototypeOf(student, person);
// isme student person ka prototype ban jayega or uska data inherit kar payega 
console.log("student name" , student.name);
console.log("inherited city" , student.city);
console.log("inherit method" , student.introduce());
console.log("is the person prototype?" ,Object.getPrototypeOf(student)===person );





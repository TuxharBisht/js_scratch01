
//typeof operator : used to know what type of function is using

console.log("typeof operator");
let name="tushar";
let age3=20;
let passed=true;
let average;

console.log(typeof name);
console.log(typeof age3 );
console.log(typeof passed);
console.log(typeof average);

//it will show : name as string age as number passed as boolean and average as undefined

//TYPE CONVERTION
//two types IMPLICIT AND EXPLICIT
console.log("TYPE CONVERSION");
const implicitResult=10+"20";
console.log('10+"20" =' , implicitResult);
console.log("result type : ", typeof implicitResult);
// this will show 1020output as JS convert 10 into string too as to print


// explicit : programmer convert string to number;
const explicitresult = Number("20")+10;
console.log('Number("20")+10 = ' , explicitresult);
console.log("RESULT TYPE" , typeof explicitresult);

//Number()	Converts value into Number
//String()	Converts value into String
//Boolean()	Converts value into Boolean

console.log("String(1234)" ,String(1234));
console.log("Boolean(1)" ,Boolean(1));

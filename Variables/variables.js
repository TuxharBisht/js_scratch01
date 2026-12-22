// variables ( var , let , const)

    console.log("VARIABLES");
    
    var city="LUDHIANA";
    let age=20;
    const cource="BCA";

    console.log("CITY:" , city);
    console.log("AGE" , age);
    console.log("COURCE" , cource);


// global , function , block scope

console.log("VARIABLE SCOPES");
let globalmessage = "I AM OUTSIDE THE FUNCTION ";
function show()
{
    let localmessage="I AM INSIDE THE FUNVTION";
 console.log(globalmessage);
 console.log(localmessage);
    
}
show();
if(true)
{
    let message="I AM INSIDE THE BLOCK"
    console.log(message);
    
}

// variable naming rules

console.log("VARIABLE NAMING RULES");
let studentname="tushar";
let marks=500;
let price=100;
let age2=67;
let ___marks=79;
let $price=120;

console.log(studentname, age2 , marks , ___marks , price , $price);

//valid names are studentname , age2 , marks  , __marks , #price
//invalid are 2age , let , student name




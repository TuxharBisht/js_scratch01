// // if else_if else

// const readline = require("readline");
// //importing readline module

// const rl = readline.createInterface({  //r1 for variable name  createinterface interface banara h input and output ke liye
//     input: process.stdin, // input lega
//     output: process.stdout //terminal pe output dega
// });


// rl.question("enter your marks: ", (marks) => // questipn method use karenge user se input lene ke liye
//     {



//     marks = Number(marks); // marks ko number me convert karenge kyuki readline module se input string me aata h
        
//     if(marks>=90)
//     {
//         console.log("a+");
//     }
//     else if(marks>=80)
// {
//     console.log("a");
// }       
// else if(marks>=70)
// {
//     console.log("b+");
// }
// else if(marks>=60)
// {
//     console.log("b");
// }                   
// else if(marks>=50)
// {
//     console.log("c+");
// }       
// else if(marks>=40)
// {
//     console.log("c");
// }       
// else if(marks>=30)
// {
//     console.log("d");
// }
// else
// {
//     console.log("f");
// }
// rl.close(); // close karenge readline interface ko
// });

// //switch case statement


const readline = require("readline");
const rl = readline.createInterface
({input: process.stdin, output: process.stdout});
rl.question("enter the week number you want to know (1=7):" , function(date)
{

switch(Number(date)) // date user input string and number name it into a integer form string date
{
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");   
                break;          
    case 3:
        console.log("Wednesday");
        break;      
    case 4:
        console.log("Thursday");
        break;          
    case 5:
        console.log("Friday");
        break;      
    case 6:
        console.log("Saturday");    
        break;
    case 7:
        console.log("Sunday");
        break;
    default:
        console.log("Invalid date");
}   
rl.close();
});

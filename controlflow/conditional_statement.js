// if else_if else

const readline = require("readline");
//importing readline module

const rl = readline.createInterface({  //r1 for variable name
    input: process.stdin, // input lega
    output: process.stdout //terminal pe output dega
});


rl.question("enter your marks: ", (marks) => // questipn method use karenge user se input lene ke liye
    {



    marks = Number(marks); // marks ko number me convert karenge kyuki readline module se input string me aata h
        
    if(marks>=90)
    {
        console.log("a+");
    }
    else if(marks>=80)
{
    console.log("a");
}       
else if(marks>=70)
{
    console.log("b+");
}
else if(marks>=60)
{
    console.log("b");
}                   
else if(marks>=50)
{
    console.log("c+");
}       
else if(marks>=40)
{
    console.log("c");
}       
else if(marks>=30)
{
    console.log("d");
}
else
{
    console.log("f");
}
rl.close(); // close karenge readline interface ko
});

//switch case statement


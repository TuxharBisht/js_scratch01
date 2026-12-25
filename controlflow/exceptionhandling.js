// //example program for exception handling
// console.log("Before exception");
// try
// {
//     let result = 10/12;
//     console.log("Result is: "+result);
//     }
//     catch(error)
//        {
// console.log("Error occured:");

//     }
//     console.log("After exception");

//     //here its correct cause 10 can be divided by 12

// let age = 19;
// try{
//     if (age < 18) {
//         throw new Error("you are not eligible");
//     }
//     console.log("u are eligible");
// } catch (error)
// {
//     console.log("error founded yay")
//     console.log("error", error.message);
// }
// finally{
// console.log("KHATAM");
// }


// //error.name	Error ka naam
// //error.message	Error ka message
// //error.stack	Error ka stack trace

try {
    throw new Error("Invalid age");
}
catch(error) {
    console.log(error.name);
    console.log(error.message);
    console.log(error.stack);
}
console.log("for loop");
//for(initialization; condition; increment/decrement or update)

// Initialization	Starting value set karta hai.
// Condition	Check karta hai loop continue hoga ya nahi.
// Update	Value increase ya decrease karta hai.

for(let i=0; i<5; i++)
{
    console.log(i);
}
//yaha par value 0 se shuru hoi positive or 5 tak count kia aage jab tak value ka count = 5 nahi ho jata tab tak loop chalega or value print hoti rahegi


console.log("while loop");
let i=1;
while(i<=5)
{
    console.log(i);
    i++;  
}

console.log("do while loop");
// do while pehle print hota h bad me conditon check hota h
let j=1;
do{
    console.log(j);
    j++;
    }
while(j<=5);

console.log("for..of loop");
//value ko access karta h index ko nahi

let fruits=["apple","banana","mango","grapes"];

for(let fruit of fruits)
{
console.log(fruit);
}
// for of loop me value ko access kia or index ko access nahi kia
// it helps ki value access karta hai jabki for in loop index ko access karta hai value ko nahi
// help in large data structure like array, string, map, set etc. it will give you the value of the data structure

let name ="hello";
for(let char of name)
{
    console.log(char);
}

console.log("for..in loop");
//index ko access karta h value ko nahi

let student = { name:"tushar",class:"BCA",ROLLNO: 123};

for(let key in student)
{
    console.log(key);
console.log(student[key]);
}
// key se index access hore hai or student se value acces hori h jo key me stored hui hai

//break ka use
for(let i=1 ; i<=5 ; i++){
    if(i==4){ 
    break;
    }
    console.log(i);   
}

//continue statement
//it used for skip current iteration without stopping the code 
for(let k=1;k<=5;k++)
{
    if(k==3)
        continue;
    {
        console.log(k)
    }
}
//here the value is skipped and next value is printed 
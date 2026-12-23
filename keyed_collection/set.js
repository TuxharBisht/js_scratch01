const numbers = new Set();

//put values on numbers
numbers.add(10);
numbers.add(20);
numbers.add(30);
numbers.add(10); // set wont display duplicate values so there will be only one first value of duplicate value

console.log(numbers); // only 1 10 wlill display
console.log(numbers.has(20)); // to check 
numbers.delete(20);// delete value

console.log(numbers);

// add() clear()  has() delete()
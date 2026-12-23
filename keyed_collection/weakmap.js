const student = new WeakMap();

let user={name:"tushar"};
//here user ki property me uska name call karne pe tushar aayega

student.set(user, "bca student");
//here when user is called bca student will appear cause its user value 

console.log(student.get(user));
//to print user property

console.log(user.name);
//to print user inside property


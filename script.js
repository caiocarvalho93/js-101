//variable declarations 
let username ="Me";
const age = 32;

let userlist;

console.log(username, age);
userlist="lost of whatever";
console.log(userlist);

let newGreeting ='Hello my name is ${username} and I am ${age} years old';
console.log(newGreeting)

function greet(){
    console.log('Hello, whats good?');
}
//function call
greet();

function greetUserFullName(firstName, lastName){
    console.log("Hello, my name is ${fitstName},  ${lastName}");
}
let message = greetUserFullName("John", "Wicked");
console.log(message);

function addNumbers(num1, num2){
    return num1 + num2;
}
let sum = addNumbers(5, 10);
console.log(sum);
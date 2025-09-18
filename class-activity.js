let x = 2;
let y = 20;
let apple = x;
let orange = y;

let strawberry = 10;
let banana = 5;

function addNums(x, y) {
    return x + y;
}


console.log(addNums(x, y));


function subtractNums(x, y) {
    return x - y;
} 

function multiplyNums(x, y) {
    return x * y;
}

function divideNums(x, y) {
    return x / y;
}



function calculator() {
    let input = Number(prompt("type 1 for addition, type 2 for subtraction, type 3 for multiplication, type 4 for division"));

    if (input >= 1 && input <= 4) {

        let firstNum = Number(prompt("Enter the first number:"));
        let secondNum = Number(prompt("Enter the second number:"));

    if (input == 1) {
        console.log(addNums(firstNum, secondNum));
    } else if (input == 2) {
        console.log(subtractNums(firstNum, secondNum));
    } else if (input == 3) {
        console.log(multiplyNums(firstNum, secondNum));
    } else if (input == 4) {
        console.log(divideNums(firstNum, secondNum));
    } else {
        console.log("sorry we are a dollar tree calculator, addition, subtraction, multiplication, and division only");
    }
} else {
        console.log("sorry we are a dollar tree calculator, addition, subtraction, multiplication, and division only");
}
}

calculator();
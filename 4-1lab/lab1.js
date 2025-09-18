function formatFullName(firstName, lastName) {
if (!firstName || !lastName || firstName.trim() === "" || lastName.trim() === "") {
        return "incorrect input.";
    }
    function capitalize(name) {
        if (typeof name !== "string") {
            return ""; 
        }
}
return `${capitalize(lastName)}, ${capitalize(firstName)}`;

}

console.log(formatFullName("Caio, carvalho"));


function calculateTotalCost(price, quantity, taxRate) {
    if (isNaN(price) || isNaN(quantity) || isNaN(taxRate)) {
        return "invalid - not a number";
    }
    let totalCost = (price * quantity) * (1+ taxRate);
    return totalCost;
}

function checkEligibility(age, isEmployed) {
    if (age > 18 && isEmployed) {
        return "Eligible for the program.";
    } else if (age >18 && !isEmployed) {
        return "not 100% eligible for the program"
    } else {
        return "not elgible for the program"
    }
}

function calculateTotalCostWithDiscount(price, quantity,taxRate,discount=0) {
    if(isNaN(price) || isNaN(quantity) || isNaN(taxRate) || isNaN(discount)) {
        return "Invalid tryyy ouutra vez.";
    }

    let subtotal = (price * quantity) - discount;
    if (subtotal < 0) subtotal = 0; 

    let totalCost = subtotal * (1 + taxRate);
    return totalCost;
    
}

console.log(calculateTotalCost(15,522,0.9999)); 

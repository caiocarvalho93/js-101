let secretNumber = Math.floor(Math.random() * 10) + 1;
let maxGuesses = 3;
let currentGuesses = 0;

for(let i=0; i< maxGuesses; i++) {
    let guess=(prompt(`$Enter your guess number:`));
//is alert work like system.out.print.ln?
    if (guess ==secretNumber) {
        alert("$yeet!");
    } else if(guess < secretNumber) {
        alert("not it! too small");
    } else {
        alert("not it! too large");
    }

    if (i === maxGuesses) {
        alert(`GameOVER! secret num is  ${secretNumber}`);
    }
}
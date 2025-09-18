let game = {
  secretNumber: Math.floor(Math.random() * 10) + 1,
  maxGuesses: 3,
  currentGuesses: 0,

  makeGuess:function(guess) {
    this.currentGuesses= this.currentGuesses + 1;
    if (this.currentGuesses >= this.maxGuesses) {
      return "No more guesses allowed!";
    }

    if (guess === this.secretNumber) {
      return "Congratz bruh! u win";
    } else if (guess < this.secretNumber) {
      return "Too low! Try again.";
    } else {
      return "Too high! Try again.";
    }
  }
};

//   another way to do it 
// makeGuess: function(guess) {
//     this.currentGuesses++;
//     if (guess === this.secretNumber) {
//       return "yeet!";
//     } else {
//       return "not it!";
//     }
//   }
// };


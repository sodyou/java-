const secretNumber = Math.floor(Math.random() * 10) + 1;
const maxAttempts = 5;

let attempts = 0;
let guess;

while (guess !== secretNumber && attempts < maxAttempts) {
  guess = Number(prompt("Guess a number between 1 and 10"));

  if (!guess) {
    console.log("Please enter a valid number!");
    continue;
  }

  attempts++;

  if (guess > secretNumber) {
    console.log("Too high!");
  } else if (guess < secretNumber) {
    console.log("Too low!");
  } else {
    console.log(`Correct! You guessed it in ${attempts} attempts 🎉`);
  }
}

if (guess !== secretNumber) {
  console.log("Game Over 😢");
  console.log(`The correct number was ${secretNumber}`);
}

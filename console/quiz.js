 const questions = [
  {
    question: "What does HTML stand for?",
    options: ["Hyper Text Markup Language", "Home Tool Markup Language", "Hyperlinks Text Mark Language"],
    answer: 1
  },
  {
    question: "Which language is used for styling web pages?",
    options: ["HTML", "JQuery", "CSS"],
    answer: 3
  },
  {
    question: "Which is not a JavaScript data type?",
    options: ["Number", "Boolean", "Float"],
    answer: 3
  }
];

let score = 0;

for (let i = 0; i < questions.length; i++) {
  let q = questions[i];

  let questionText = `${i + 1}. ${q.question}\n`;
  for (let j = 0; j < q.options.length; j++) {
    questionText += `${j + 1}. ${q.options[j]}\n`;
  }

  let userAnswer = Number(prompt(questionText));

  if (isNaN(userAnswer) || userAnswer < 1 || userAnswer > q.options.length) {
    console.log("Invalid answer. Skipped.");
    continue;
  }

  if (userAnswer === q.answer) {
    console.log("✅ Correct!");
    score++;
  } else {
    console.log("❌ Wrong!");
  }
}

console.log("Quiz Finished 🎉");
console.log(`Your Score: ${score}/${questions.length}`); 

/*
const questions = [
  {
    question: "What does HTML stand for?",
    options: ["Hyper Text Markup Language", "Home Tool Markup Language", "Hyperlinks Text Mark Language"],
    answer: 1
  },
  {
    question: "Which language is used for styling web pages?",
    options: ["HTML", "JQuery", "CSS"],
    answer: 3
  },
  {
    question: "Which is not a JavaScript data type?",
    options: ["Number", "Boolean", "Float"],
    answer: 3
  }
];

let playAgain = true;

while (playAgain) {
  let score = 0;
  let startTime = Date.now();

  for (let i = 0; i < questions.length; i++) {
    let q = questions[i];

    let text = `${i + 1}. ${q.question}\n`;
    for (let j = 0; j < q.options.length; j++) {
      text += `${j + 1}. ${q.options[j]}\n`;
    }

    let answer = Number(prompt(text));

    if (answer === q.answer) {
      console.log("✅ Correct!");
      score++;
    } else {
      console.log("❌ Wrong!");
    }
  }

  let endTime = Date.now();
  let timeTaken = Math.floor((endTime - startTime) / 1000);
  let percentage = ((score / questions.length) * 100).toFixed(2);

  console.log("🎉 Quiz Finished!");
  console.log(`Score: ${score}/${questions.length}`);
  console.log(`Percentage: ${percentage}%`);
  console.log(`Time Taken: ${timeTaken} seconds`);

  playAgain = confirm("Do you want to play again?");
}
*/

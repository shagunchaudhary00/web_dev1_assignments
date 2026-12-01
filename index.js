

 const quizQuestions = [
  {
    question: "What does HTML stand for?",
    answer: "hypertext markup language"
  },
  {
    question: "Which keyword is used to declare a constant in JavaScript?",
    answer: "const"
  },
  {
    question: "What method removes whitespace from both ends of a string?",
    answer: "trim()"
  },
  {
    question: "What symbol is used for single-line comments in JavaScript?",
    answer: "//"
  },
  {
    question: "Which built-in method converts a string to lowercase letters?",
    answer: "tolowercase()"
  }
];


function runQuiz() {
  let score = 0; 

  for (let i = 0; i < quizQuestions.length; i++) {

    let userAnswer = prompt(`Question ${i + 1}: ${quizQuestions[i].question}`);

    if (userAnswer === null) {
      alert("Quiz cancelled.");
      return;
    }

    let formattedAnswer = userAnswer.trim().toLowerCase();

    if (formattedAnswer === quizQuestions[i].answer) {
      score++;
      alert("Correct! Well done.");
    } else {
      alert(`Incorrect! The correct answer is: ${quizQuestions[i].answer}`);
    }
  }


  alert(`Quiz Over! Your final score is ${score} out of ${quizQuestions.length}.`);
}


runQuiz();
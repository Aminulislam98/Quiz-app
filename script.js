const questions = [
  {
    question:
      "Which animal can survive complete decapitation for several days?",
    answer: [
      { text: "Jellyfish", correct: false },
      { text: "Flatworm", correct: false },
      { text: "Cockroach", correct: true },
      { text: "Octopus", correct: false },
    ],
  },
  {
    question: "What was the first item sold on eBay in 1995?",
    answer: [
      { text: " A broken laser pointer", correct: true },
      { text: "A comic book", correct: false },
      { text: "A wristwatch", correct: false },
      { text: "A baseball card", correct: false },
    ],
  },
  {
    question: " Which element’s name comes from the Greek word for “stranger”?",
    answer: [
      { text: "Xenon", correct: true },
      { text: "Neon", correct: false },
      { text: "Argon", correct: false },
      { text: "Helium", correct: false },
    ],
  },
  {
    question: "Which country has no official capital city?",
    answer: [
      { text: "Switzerland", correct: true },
      { text: "Monaco", correct: false },
      { text: "Vatican City", correct: false },
      { text: "Nauru", correct: false },
    ],
  },
];

const questionElement = document.getElementById("question");
const answerButton = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  nextButton.innerHTML = "NEXT";
  showQuestion();
}
function showQuestion() {
  resetState();
  let currentQuestion = questions[currentQuestionIndex];
  let questionNo = currentQuestionIndex + 1;
  questionElement.innerHTML = questionNo + "." + currentQuestion.question;

  currentQuestion.answer.forEach((answer) => {
    const button = document.createElement("button");
    button.innerHTML = answer.text;
    button.classList.add("btn");
    answerButton.appendChild(button);
    if (answer.correct) {
      button.dataset.correct = answer.correct;
    }
    button.addEventListener("click", selectAnswer);
  });
}

function resetState() {
  nextButton.style.display = "none";
  while (answerButton.firstChild) {
    answerButton.removeChild(answerButton.firstChild);
  }
}

function selectAnswer(e) {
  const selectedBtn = e.target;
  const isCorrect = selectedBtn.dataset.correct === "true";
  if (isCorrect) {
    selectedBtn.classList.add("correct");
    score++;
  } else {
    selectedBtn.classList.add("inCorrect");
  }
  Array.from(answerButton.children).forEach((button) => {
    if (button.dataset.correct === "true") {
      button.classList.add("correct");
    }
    button.disabled = true;
  });
  nextButton.style.display = "block";
}

function showScore() {
  resetState();
  questionElement.innerHTML = `Your score ${score} out of ${questions.length}!`;
  nextButton.innerHTML = "Play again";
  console.log(nextButton.innerHTML);
  nextButton.style.display = "block";
}

function handleNextButton() {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showScore();
  }
}

nextButton.addEventListener("click", () => {
  if (currentQuestionIndex < questions.length) {
    handleNextButton();
  } else {
    startQuiz();
  }
});
startQuiz();

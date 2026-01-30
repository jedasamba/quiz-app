const questions = [
  {
    question: "What does HTML stand for?",
    answers: [
      { text: "Hyper Text Markup Language", correct: true },
      { text: "High Tech Machine Language", correct: false },
      { text: "Hyperlink Text Mode Language", correct: false }
    ]
  },
  {
    question: "Which language is used for styling web pages?",
    answers: [
      { text: "HTML", correct: false },
      { text: "CSS", correct: true },
      { text: "Python", correct: false }
    ]
  },
  {
    question: "Which one is NOT a JavaScript framework?",
    answers: [
      { text: "React", correct: false },
      { text: "Vue", correct: false },
      { text: "Django", correct: true }
    ]
  }
];

let currentIndex = 0;
let score = 0;

const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const nextBtn = document.getElementById("nextBtn");
const progressEl = document.getElementById("progress");

loadQuestion();

function loadQuestion() {
  nextBtn.disabled = true;
  answersEl.innerHTML = "";

  const current = questions[currentIndex];
  questionEl.textContent = current.question;
  progressEl.textContent = `Question ${currentIndex + 1} of ${questions.length}`;

  current.answers.forEach(answer => {
    const btn = document.createElement("button");
    btn.textContent = answer.text;
    btn.onclick = () => selectAnswer(btn, answer.correct);
    answersEl.appendChild(btn);
  });
}

function selectAnswer(button, isCorrect) {
  if (isCorrect) {
    button.classList.add("correct");
    score++;
  } else {
    button.classList.add("wrong");
  }

  Array.from(answersEl.children).forEach(btn => btn.disabled = true);
  nextBtn.disabled = false;
}

nextBtn.addEventListener("click", () => {
  currentIndex++;
  if (currentIndex < questions.length) {
    loadQuestion();
  } else {
    showResult();
  }
});

function showResult() {
  questionEl.textContent = `You scored ${score} / ${questions.length}`;
  answersEl.innerHTML = "";
  nextBtn.style.display = "none";
}

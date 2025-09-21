const questions = [
  {
    question: "What does HTML stand for?",
    options: [
      "Hyper Trainer Marking Language",
      "Hyper Text Markup Language",
      "Hyper Text Marketing Language",
      "High Text Markup Language",
    ],
    answer: 1,
  },
  {
    question: "Which language is used for styling web pages?",
    options: ["HTML", "JQuery", "CSS", "XML"],
    answer: 2,
  },
  {
    question: "Which is not a JavaScript Framework?",
    options: ["React", "Vue", "Python", "Angular"],
    answer: 2,
  },
  {
    question: "Which is used for backend development?",
    options: ["Node.js", "CSS", "HTML", "React"],
    answer: 0,
  },
  {
    question: "What does CSS stand for?",
    options: [
      "Computer Style Sheets",
      "Creative Style System",
      "Cascading Style Sheets",
      "Colorful Style Sheets",
    ],
    answer: 2,
  },
];

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("next-btn");
const resultEl = document.getElementById("result");
const progressFill = document.getElementById("progress-fill");

let currentQuestion = 0;
let score = 0;

function loadQuestion() {
  const q = questions[currentQuestion];
  questionEl.textContent = q.question;
  optionsEl.innerHTML = "";

  q.options.forEach((option, index) => {
    const btn = document.createElement("button");
    btn.textContent = option;
    btn.onclick = () => selectOption(index);
    optionsEl.appendChild(btn);
  });

  nextBtn.disabled = true;
  updateProgress();
}

function selectOption(index) {
  const q = questions[currentQuestion];
  const buttons = optionsEl.querySelectorAll("button");

  buttons.forEach((btn, i) => {
    btn.disabled = true;
    if (i === q.answer) {
      btn.style.background = "#16a34a"; // green
    }
    if (i === index && index !== q.answer) {
      btn.style.background = "#dc2626"; // red
    }
  });

  if (index === q.answer) score++;

  nextBtn.disabled = false;
}

function showResult() {
  document.getElementById("quiz").style.display = "none";
  resultEl.style.display = "block";
  resultEl.innerHTML = `
    <h2>Quiz Completed!</h2>
    <p>You scored ${score} out of ${questions.length}!</p>
    <div class="score-display">
      ${score >= 4 ? "🎉 Excellent job!" : score >= 3 ? "👍 Good effort!" : "Keep learning! 💪"}
    </div>
    <button class="next-btn" onclick="location.reload()" style="margin-top: 20px;">Try Again</button>
  `;
}

nextBtn.addEventListener("click", () => {
  currentQuestion++;
  if (currentQuestion < questions.length) {
    loadQuestion();
  } else {
    showResult();
  }
});

function updateProgress() {
  const progress = (currentQuestion / questions.length) * 100;
  progressFill.style.width = `${progress}%`;
}

// Initialize quiz
loadQuestion();

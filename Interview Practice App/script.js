
const questions = {
  javascript: {
    easy: ["What is JavaScript?"],
    medium: ["Explain closures in JavaScript."],
    hard: ["Explain event loop in JavaScript."]
  },
  react: {
    easy: ["What is React?"],
    medium: ["Explain useState hook."],
    hard: ["Explain reconciliation in React."]
  },
  java: {
    easy: ["What is JVM?"],
    medium: ["Explain OOP concepts."],
    hard: ["Explain garbage collection in Java."]
  }
};

let currentQuestion = "";

function generateQuestion() {
  const topic = document.getElementById("topic").value;
  const difficulty = document.getElementById("difficulty").value;
  const list = questions[topic][difficulty];
  currentQuestion = list[Math.floor(Math.random() * list.length)];
  document.getElementById("question").innerText = currentQuestion;
}

function evaluateAnswer() {
  const ans = document.getElementById("answer").value;
  if (!ans) {
    alert("Please write an answer");
    return;
  }

  let score = "Poor";
  if (ans.length > 50) score = "Good";
  if (ans.length > 120) score = "Excellent";

  document.getElementById("feedback").innerText =
    "AI Evaluation: " + score;

  saveHistory(currentQuestion, ans, score);
  loadHistory();
  document.getElementById("answer").value = "";
}

function saveHistory(q, a, s) {
  const history = JSON.parse(localStorage.getItem("history")) || [];
  history.push({ q, a, s });
  localStorage.setItem("history", JSON.stringify(history));
}

function loadHistory() {
  const history = JSON.parse(localStorage.getItem("history")) || [];
  const ul = document.getElementById("history");
  ul.innerHTML = "";
  history.forEach(item => {
    const li = document.createElement("li");
    li.innerText = item.q + " → " + item.s;
    ul.appendChild(li);
  });
}

loadHistory();

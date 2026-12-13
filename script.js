// Small interactions for the learning guide.
const root = document.documentElement;
const themeToggle = document.querySelector("#themeToggle");
const menuToggle = document.querySelector("#menuToggle");
const nav = document.querySelector("#primaryNav");
const toast = document.querySelector("#toast");

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 1800);
}

// Restore the theme selected during the current browser session.
const savedTheme = localStorage.getItem("fieldguide-theme");
if (savedTheme === "light") root.classList.add("light");

themeToggle.addEventListener("click", () => {
  root.classList.toggle("light");
  localStorage.setItem("fieldguide-theme", root.classList.contains("light") ? "light" : "dark");
});

menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

// Copy code examples and commands.
document.querySelectorAll("[data-copy]").forEach(button => {
  button.addEventListener("click", async () => {
    const code = document.getElementById(button.dataset.copy);
    await copyText(code.innerText);
  });
});
document.querySelectorAll("[data-copy-text]").forEach(button => {
  button.addEventListener("click", async () => copyText(button.dataset.copyText));
});
async function copyText(value) {
  try {
    await navigator.clipboard.writeText(value);
    showToast("Copied to clipboard");
  } catch {
    showToast("Clipboard unavailable. Select and copy the text.");
  }
}

// Interactive JavaScript demonstration.
document.querySelector("#demoButton").addEventListener("click", () => {
  document.querySelector("#demoOutput").textContent = "Nice! The click event updated this message.";
});

// A short three-question quiz.
const questions = [
  {q:"Which language defines the structure of a webpage?",a:["CSS","HTML","JavaScript"],correct:1,why:"HTML provides the structure and meaning of webpage content."},
  {q:"Which command displays IP addresses on Linux?",a:["ip address","mkdir","whoami"],correct:0,why:"ip address displays addresses assigned to network interfaces."},
  {q:"What does DNS do?",a:["Styles a webpage","Assigns file permissions","Resolves domain names to IP addresses"],correct:2,why:"DNS helps devices find the IP address for a domain name."}
];
let questionIndex = 0;
const questionTitle = document.querySelector("#quizQuestion");
const optionsBox = document.querySelector("#quizOptions");
const feedback = document.querySelector("#quizFeedback");
const nextButton = document.querySelector("#nextQuestion");

function renderQuestion() {
  const item = questions[questionIndex];
  document.querySelector(".quiz-count").textContent = `QUESTION ${String(questionIndex + 1).padStart(2,"0")} / ${questions.length}`;
  questionTitle.textContent = item.q;
  feedback.textContent = "Select an answer to continue.";
  nextButton.disabled = true;
  nextButton.textContent = questionIndex === questions.length - 1 ? "Restart quiz ↻" : "Next question →";
  optionsBox.innerHTML = "";
  item.a.forEach((answer, index) => {
    const option = document.createElement("button");
    option.className = "quiz-option";
    option.textContent = answer;
    option.addEventListener("click", () => {
      if (nextButton.disabled === false) return;
      [...optionsBox.children].forEach((choice, i) => {
        choice.disabled = true;
        if (i === item.correct) choice.classList.add("correct");
      });
      if (index !== item.correct) option.classList.add("wrong");
      feedback.textContent = index === item.correct ? `Correct! ${item.why}` : `Not quite. ${item.why}`;
      nextButton.disabled = false;
    });
    optionsBox.appendChild(option);
  });
}
nextButton.addEventListener("click", () => {
  questionIndex = (questionIndex + 1) % questions.length;
  renderQuestion();
});
renderQuestion();

document.querySelector("#year").textContent = new Date().getFullYear();

const questions = [
{
    q: "What does HTML stand for?",
    options: [
        "Hyper Text Markup Language",
        "High Tech Modern Language",
        "Home Tool Markup Language",
        "Hyperlinks Text Mark Language"
    ],
    answer: 0
},
{
    q: "Which CSS property changes text color?",
    options: ["font-style", "color", "background", "text-color"],
    answer: 1
},
{
    q: "Which JS keyword declares variable?",
    options: ["var", "int", "define", "dim"],
    answer: 0
},
{
    q: "Which tag is used for links?",
    options: ["<a>", "<link>", "<href>", "<url>"],
    answer: 0
},
{
    q: "Which is not a JS data type?",
    options: ["Number", "Boolean", "Float", "String"],
    answer: 2
}
];


let current = 0;
let score = 0;
let timer = 90;
let interval;
let selectedIndex = null;


const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("results-screen");

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const timerEl = document.getElementById("timer");
const progressBar = document.getElementById("progress-bar");
const scoreEl = document.getElementById("score");

document.getElementById("start-btn").onclick = startQuiz;
document.getElementById("next-btn").onclick = nextQuestion;
document.getElementById("restart-btn").onclick = restartQuiz;


function startQuiz() {
    startScreen.classList.add("hidden");
    quizScreen.classList.remove("hidden");
    loadQuestion();
}


function loadQuestion() {
    clearInterval(interval);
    timer = 90;
    selectedIndex = null;
    document.getElementById("next-btn").disabled = true;

    const q = questions[current];
    questionEl.textContent = q.q;
    optionsEl.innerHTML = "";

    q.options.forEach((opt, i) => {
        const div = document.createElement("div");
        div.className = "option";
        div.textContent = opt;
        div.onclick = () => selectOption(i, div);
        optionsEl.appendChild(div);
    });

    updateScore();
    startTimer();
}


function selectOption(i, element) {
    selectedIndex = i;
    document.querySelectorAll(".option").forEach(o => o.onclick = null);
    element.classList.add("selected");
    document.getElementById("next-btn").disabled = false;
}


function startTimer() {
    timerEl.textContent = timer;

    interval = setInterval(() => {
        timer--;
        timerEl.textContent = timer;
        progressBar.style.width = ((90 - timer) / 90) * 100 + "%";

        if (timer <= 0) {
            clearInterval(interval);
            nextQuestion();
        }
    }, 1000);
}


function nextQuestion() {
    clearInterval(interval);

    if (selectedIndex === questions[current].answer) {
        score++;
    }

    current++;

    if (current >= questions.length) {
        showResult();
    } else {
        loadQuestion();
    }
}

function updateScore() {
    scoreEl.textContent = `Score: ${score}/${questions.length}`;
}


function showResult() {
    quizScreen.classList.add("hidden");
    resultScreen.classList.remove("hidden");

    const percent = Math.round((score / questions.length) * 100);
    document.getElementById("final-score").textContent =
        `Final Score: ${score}/${questions.length} (${percent}%)`;

    const celeb = document.getElementById("celebration");

    if (percent >= 80) {
        celeb.textContent = "🎉🎉🎉 Excellent!";
    } else if (percent >= 50) {
        celeb.textContent = "👍 Good Job!";
    } else {
        celeb.textContent = "💪 Try Again!";
    }
}


function restartQuiz() {
    current = 0;
    score = 0;
    resultScreen.classList.add("hidden");
    startScreen.classList.remove("hidden");
}

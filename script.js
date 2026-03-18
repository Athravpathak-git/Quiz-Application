let questions = [
    {
        q: "What is HTML?",
        options: ["Programming Language", "Markup Language", "Database", "OS"],
        answer: 1
    },
    {
        q: "Which is CSS used for?",
        options: ["Logic", "Styling", "Database", "Networking"],
        answer: 1
    },
    {
        q: "Which language runs in browser?",
        options: ["C", "Java", "Python", "JavaScript"],
        answer: 3
    }
];

let current = 0;
let score = 0;
let selected = null;

function loadQuestion() {
    let q = questions[current];
    document.getElementById("question").innerText = q.q;

    q.options.forEach((opt, i) => {
        document.getElementById("opt" + i).innerText = opt;
        document.getElementById("opt" + i).style.background = "#eee";
    });

    selected = null;
}

function selectAnswer(index) {
    selected = index;


    for (let i = 0; i < 4; i++) {
        document.getElementById("opt" + i).style.background = "#eee";
    }
    document.getElementById("opt" + index).style.background = "#bbb";
}

function nextQuestion() {
    if (selected === null) return alert("Select an answer!");

    if (selected === questions[current].answer) {
        score++;
    }

    current++;

    if (current < questions.length) {
        loadQuestion();
    } else {
        document.querySelector(".quiz-container").innerHTML =
            "<h2>Quiz Finished 🎉</h2><h3>Your Score: " + score + "/" + questions.length + "</h3>";
    }
}

loadQuestion();
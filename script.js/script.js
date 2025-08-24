const questions = [
    { 
        question: "Quel est le résultat de 12 × 8 ?", 
        answers: [
            {text:"96", correct:true},
            {text:"108", correct:false},
            {text:"88", correct:false},
            {text:"86", correct:false}
        ]
    },
    { 
        question: "Qui a écrit 'Les Misérables' ?", 
        answers: [
            {text:"Victor Hugo", correct:true},
            {text:"Émile Zola", correct:false},
            {text:"Albert Camus", correct:false},
            {text:"Molière", correct:false}
        ]
    },
    { 
        question: "Quelle est la racine carrée de 144 ?", 
        answers: [
            {text:"12", correct:true},
            {text:"14", correct:false},
            {text:"16", correct:false},
            {text:"10", correct:false}
        ]
    },
    { 
        question: "Quelle planète est connue comme la planète rouge ?", 
        answers: [
            {text:"Mars", correct:true},
            {text:"Jupiter", correct:false},
            {text:"Vénus", correct:false},
            {text:"Mercure", correct:false}
        ]
    },
    { 
        question: "Combien de côtés a un octogone ?", 
        answers: [
            {text:"8", correct:true},
            {text:"6", correct:false},
            {text:"10", correct:false},
            {text:"12", correct:false}
        ]
    }
];

let current = 0;
let score = 0;

const questionEl = document.getElementById('question');
const answersEl = document.getElementById('answers');
const nextBtn = document.getElementById('next-btn');
const counterEl = document.getElementById('question-counter');
const scoreEl = document.getElementById('score');

function showQuestion() {
    answersEl.innerHTML = "";
    nextBtn.style.display = "none";
    const q = questions[current];
    questionEl.textContent = q.question;
    counterEl.textContent = `Question ${current+1} / ${questions.length}`;

    q.answers.forEach(a => {
        const btn = document.createElement('button');
        btn.textContent = a.text;
        btn.onclick = () => selectAnswer(a, btn);
        answersEl.appendChild(btn);
    });
}

function selectAnswer(answer, btn) {
    Array.from(answersEl.children).forEach(b => b.disabled = true);
    if(answer.correct) {
        score++;
        btn.classList.add('correct');
    } else {
        btn.classList.add('incorrect');
        // optionnel : montrer la bonne réponse
        const correctBtn = Array.from(answersEl.children).find(b => questions[current].answers.find(a => a.correct).text === b.textContent);
        correctBtn.classList.add('correct');
    }
    nextBtn.style.display = "block";
}

nextBtn.onclick = () => {
    current++;
    if(current < questions.length) {
        showQuestion();
    } else {
        questionEl.textContent = "Quiz terminé !";
        answersEl.innerHTML = "";
        nextBtn.style.display = "none";
        counterEl.textContent = "";
        scoreEl.textContent = `Votre score : ${score} / ${questions.length}`;
    }
}

showQuestion();

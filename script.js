const problemEl = document.getElementById('problem');
const inputEl = document.getElementById('answer-input');
const submitBtn = document.getElementById('submit-btn');
const nextBtn = document.getElementById('next-btn');
const questionArea = document.getElementById('question-area');
const feedbackArea = document.getElementById('feedback-area');
const feedbackIcon = document.getElementById('feedback-icon');
const feedbackText = document.getElementById('feedback-text');
const scoreCorrectEl = document.getElementById('score-correct');
const scoreIncorrectEl = document.getElementById('score-incorrect');
const mainCard = document.getElementById('main-card');
const historyList = document.getElementById('history-list');
const operationBtns = document.querySelectorAll('.operation-btn');

let currentProblem = { a: 0, b: 0, answer: 0, operation: '×' };
let scores = { correct: 0, incorrect: 0 };

function generateProblem() {
    const operation = document.querySelector('.operation-btn.active').getAttribute('data-operation');
    let a, b, answer;
    
    switch (operation) {
        case '+':
            a = Math.floor(Math.random() * 20) + 1; // 1-20
            b = Math.floor(Math.random() * 20) + 1; // 1-20
            answer = a + b;
            break;
        case '-':
            a = Math.floor(Math.random() * 20) + 10; // 10-29
            b = Math.floor(Math.random() * a) + 1; // 1 to a
            answer = a - b;
            break;
        case '×':
            a = Math.floor(Math.random() * 11) + 2; // 2-12
            b = Math.floor(Math.random() * 11) + 2; // 2-12
            answer = a * b;
            break;
        case '÷':
            answer = Math.floor(Math.random() * 10) + 1; // 1-10
            b = Math.floor(Math.random() * 10) + 1; // 1-10
            a = answer * b;
            break;
    }
    
    currentProblem = { a, b, answer, operation };
    problemEl.innerText = `${a} ${operation} ${b}`;
    inputEl.value = '';
    
    questionArea.classList.remove('hidden');
    feedbackArea.classList.add('hidden');
    mainCard.classList.remove('correct-pop', 'shake');
    inputEl.focus();
}

function addToHistory(isCorrect, problemStr, userAnswer, correctAnswer) {
    // Remove the placeholder "No answers yet" if it exists
    if (scores.correct + scores.incorrect === 1) {
        historyList.innerHTML = '';
    }

    const item = document.createElement('div');
    item.className = `history-item flex justify-between items-center p-4 rounded-xl text-white font-sans font-bold border-b-4 ${isCorrect ? 'bg-green-500 border-green-700' : 'bg-red-500 border-red-700'}`;
    
    const leftSide = document.createElement('div');
    leftSide.innerHTML = `<span class="opacity-70 mr-2">${problemStr} =</span> ${userAnswer}`;
    
    const rightSide = document.createElement('div');
    if (isCorrect) {
        rightSide.innerText = '✓';
    } else {
        rightSide.innerHTML = `<span class="text-xs opacity-75 mr-2">Correct: ${correctAnswer}</span> ✗`;
    }

    item.appendChild(leftSide);
    item.appendChild(rightSide);
    
    // Add to the top of the list
    historyList.insertBefore(item, historyList.firstChild);
}

function checkAnswer() {
    const val = inputEl.value.trim();
    if (val === "") return;
    
    const userAnswer = parseInt(val);
    const isCorrect = userAnswer === currentProblem.answer;
    const problemStr = `${currentProblem.a} ${currentProblem.operation} ${currentProblem.b}`;

    questionArea.classList.add('hidden');
    feedbackArea.classList.remove('hidden');

    if (isCorrect) {
        scores.correct++;
        scoreCorrectEl.innerText = scores.correct;
        feedbackIcon.innerText = "🌟";
        feedbackText.innerText = "CORRECT!";
        feedbackText.className = "text-3xl mb-6 text-green-500";
        mainCard.classList.add('correct-pop');
    } else {
        scores.incorrect++;
        scoreIncorrectEl.innerText = scores.incorrect;
        feedbackIcon.innerText = "❌";
        feedbackText.innerText = `NOPE! IT WAS ${currentProblem.answer}`;
        feedbackText.className = "text-3xl mb-6 text-red-500";
        mainCard.classList.add('shake');
    }

    addToHistory(isCorrect, problemStr, userAnswer, currentProblem.answer);
}

submitBtn.addEventListener('click', checkAnswer);
nextBtn.addEventListener('click', generateProblem);

operationBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        operationBtns.forEach(b => {
            b.classList.remove('active', 'bg-blue-700');
            b.classList.add('bg-blue-500', 'hover:bg-blue-600');
        });
        btn.classList.add('active', 'bg-blue-700');
        btn.classList.remove('bg-blue-500', 'hover:bg-blue-600');
        generateProblem();
    });
});

inputEl.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        if (questionArea.classList.contains('hidden')) {
            generateProblem();
        } else {
            checkAnswer();
        }
    }
});

window.onload = generateProblem;

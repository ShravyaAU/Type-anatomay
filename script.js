// Bank of Anatomy Terms and valid letters (Extracted from Design Doc)
const anatomyBank = [
    { term: "Ascender", letters: ["b", "d", "f", "h", "k", "l"] },
    { term: "Descender", letters: ["g", "j", "p", "q", "y"] },
    { term: "Bowl", letters: ["B", "D", "O", "P", "R", "a", "b", "d", "g", "p", "q"] },
    { term: "Counter", letters: ["A", "B", "D", "O", "P", "R", "a", "b", "d", "e", "g", "o", "p", "q"] },
    { term: "Crossbar", letters: ["A", "H", "e", "f", "t"] },
    { term: "Shoulder", letters: ["h", "m", "n"] },
    { term: "Tail", letters: ["Q", "R", "j"] },
    { term: "Tittle", letters: ["i", "j"] },
    { term: "Apex", letters: ["A", "M", "N"] },
    { term: "Crotch", letters: ["K", "M", "N", "V", "W"] }
];

const TOTAL_QUESTIONS = 20;
const POINTS_PER_QUESTION = 5;
let currentQuestionIndex = 0;
let score = 0;
let currentCorrectAnswer = "";
let questions = [];

// DOM Elements
const screens = {
    start: document.getElementById('start-screen'),
    game: document.getElementById('game-screen'),
    end: document.getElementById('end-screen')
};
const ui = {
    progress: document.getElementById('progress'),
    score: document.getElementById('score'),
    letterPlaceholder: document.getElementById('letter-placeholder'),
    optionsGrid: document.getElementById('options-grid'),
    optionBtns: document.querySelectorAll('.option-btn'),
    feedbackArea: document.getElementById('feedback-area'),
    feedbackText: document.getElementById('feedback-text'),
    nextBtn: document.getElementById('next-btn')
};

// --- Initialization ---
document.getElementById('start-btn').addEventListener('click', startGame);
document.getElementById('restart-btn').addEventListener('click', startGame);

function switchScreen(screenName) {
    Object.values(screens).forEach(s => s.classList.remove('active'));
    screens[screenName].classList.add('active');
}

function startGame() {
    currentQuestionIndex = 0;
    score = 0;
    generateQuestions();
    updateUI();
    switchScreen('game');
}

// --- Game Logic ---
function generateQuestions() {
    questions = [];
    for (let i = 0; i < TOTAL_QUESTIONS; i++) {
        // Pick a random concept
        const randomConcept = anatomyBank[Math.floor(Math.random() * anatomyBank.length)];
        const randomLetter = randomConcept.letters[Math.floor(Math.random() * randomConcept.letters.length)];
        
        // Generate smart distractors (unique terms)
        let options = [randomConcept.term];
        while (options.length < 4) {
            let randomDistractor = anatomyBank[Math.floor(Math.random() * anatomyBank.length)].term;
            if (!options.includes(randomDistractor)) {
                options.push(randomDistractor);
            }
        }
        
        // Shuffle options
        options = options.sort(() => Math.random() - 0.5);
        
        questions.push({
            letter: randomLetter,
            correctAnswer: randomConcept.term,
            options: options
        });
    }
}

function updateUI() {
    ui.feedbackArea.classList.add('hidden');
    ui.optionsGrid.classList.remove('hidden');
    
    const q = questions[currentQuestionIndex];
    currentCorrectAnswer = q.correctAnswer;
    
    ui.progress.innerText = `Question: ${currentQuestionIndex + 1} / ${TOTAL_QUESTIONS}`;
    ui.score.innerText = `Score: ${score}`;
    
    // NOTE: For the final SVG build, this is where you change the innerHTML to your <svg> tags based on q.letter and q.correctAnswer
    ui.letterPlaceholder.innerText = q.letter; 
    
    ui.optionBtns.forEach((btn, index) => {
        btn.querySelector('.opt-text').innerText = q.options[index];
        btn.disabled = false;
        btn.style.background = "white"; // Reset colors
        btn.onclick = () => handleAnswer(q.options[index], btn);
    });
}

function handleAnswer(selectedAnswer, btnElement) {
    // Disable buttons
    ui.optionBtns.forEach(btn => btn.disabled = true);
    
    if (selectedAnswer === currentCorrectAnswer) {
        score += POINTS_PER_QUESTION;
        btnElement.style.background = "#FFC627"; // ASU Gold
        ui.feedbackText.innerHTML = `<strong>Correct!</strong> That is the ${currentCorrectAnswer}.`;
    } else {
        btnElement.style.background = "#ffcccc"; // Red for incorrect
        ui.feedbackText.innerHTML = `<strong>Incorrect.</strong> The correct answer was <strong>${currentCorrectAnswer}</strong>.`;
    }
    
    ui.score.innerText = `Score: ${score}`;
    ui.feedbackArea.classList.remove('hidden');
    ui.nextBtn.focus();
}

ui.nextBtn.addEventListener('click', () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < TOTAL_QUESTIONS) {
        updateUI();
    } else {
        endGame();
    }
});

// --- End Game & Screenshot Tracker ---
function endGame() {
    switchScreen('end');
    document.getElementById('final-score').innerText = score;
    
    // Track attempts in localStorage
    let attemptCount = localStorage.getItem('typeAnatomyAttempts');
    attemptCount = attemptCount ? parseInt(attemptCount) + 1 : 1;
    localStorage.setItem('typeAnatomyAttempts', attemptCount);
    
    const attemptEl = document.getElementById('attempt-tracker');
    if (attemptCount === 1) {
        attemptEl.innerText = "Attempt: 1 (Official Submission)";
        attemptEl.style.color = "green";
    } else {
        attemptEl.innerText = `Attempt: ${attemptCount} (Practice Mode)`;
        attemptEl.style.color = "#d92121";
    }
    
    // Timestamp for Canvas verification
    const now = new Date();
    document.getElementById('timestamp').innerText = `Completed on: ${now.toLocaleString()}`;
}

// --- Keyboard Accessibility (1-4 and Enter) ---
document.addEventListener('keydown', (e) => {
    if (screens.game.classList.contains('active')) {
        // If feedback is hidden, we are answering a question
        if (ui.feedbackArea.classList.contains('hidden')) {
            if (['1', '2', '3', '4'].includes(e.key)) {
                const index = parseInt(e.key) - 1;
                ui.optionBtns[index].click();
            }
        } else {
            // If feedback is showing, Enter advances to next question
            if (e.key === 'Enter') {
                ui.nextBtn.click();
            }
        }
    }
});
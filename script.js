// Bank of Anatomy Terms and valid letters (Extracted from Design Doc)
// Upgraded Anatomy Bank with Arrow Coordinates
const anatomyBank = [
    { 
        term: "Ascender", 
        examples: [
            { letter: "b", css: { top: "10%", left: "15%", rotate: "0deg" } },
            { letter: "d", css: { top: "10%", left: "80%", rotate: "180deg" } },
            { letter: "f", css: { top: "10%", left: "50%", rotate: "90deg" } },
            { letter: "h", css: { top: "10%", left: "15%", rotate: "0deg" } },
            { letter: "k", css: { top: "10%", left: "15%", rotate: "0deg" } },
            { letter: "l", css: { top: "10%", left: "50%", rotate: "90deg" } }
        ] 
    },
    { 
        term: "Descender", 
        examples: [
            { letter: "g", css: { top: "90%", left: "50%", rotate: "-90deg" } },
            { letter: "j", css: { top: "90%", left: "30%", rotate: "-90deg" } },
            { letter: "p", css: { top: "90%", left: "15%", rotate: "0deg" } },
            { letter: "q", css: { top: "90%", left: "80%", rotate: "180deg" } },
            { letter: "y", css: { top: "90%", left: "50%", rotate: "-90deg" } }
        ] 
    },
    { 
        term: "Bowl", 
        examples: [
            { letter: "B", css: { top: "25%", left: "75%", rotate: "180deg" } },
            { letter: "D", css: { top: "50%", left: "80%", rotate: "180deg" } },
            { letter: "O", css: { top: "50%", left: "85%", rotate: "180deg" } },
            { letter: "P", css: { top: "25%", left: "75%", rotate: "180deg" } },
            { letter: "R", css: { top: "25%", left: "75%", rotate: "180deg" } },
            { letter: "a", css: { top: "60%", left: "15%", rotate: "0deg" } },
            { letter: "b", css: { top: "60%", left: "75%", rotate: "180deg" } },
            { letter: "d", css: { top: "60%", left: "15%", rotate: "0deg" } },
            { letter: "g", css: { top: "25%", left: "50%", rotate: "90deg" } },
            { letter: "p", css: { top: "25%", left: "75%", rotate: "180deg" } },
            { letter: "q", css: { top: "25%", left: "15%", rotate: "0deg" } }
        ] 
    },
    { 
        term: "Counter", 
        examples: [
            { letter: "A", css: { top: "30%", left: "50%", rotate: "90deg" } },
            { letter: "B", css: { top: "75%", left: "50%", rotate: "90deg" } },
            { letter: "D", css: { top: "50%", left: "50%", rotate: "90deg" } },
            { letter: "O", css: { top: "50%", left: "50%", rotate: "90deg" } },
            { letter: "P", css: { top: "25%", left: "50%", rotate: "90deg" } },
            { letter: "R", css: { top: "25%", left: "50%", rotate: "90deg" } },
            { letter: "a", css: { top: "60%", left: "50%", rotate: "90deg" } },
            { letter: "b", css: { top: "60%", left: "50%", rotate: "90deg" } },
            { letter: "d", css: { top: "60%", left: "50%", rotate: "90deg" } },
            { letter: "e", css: { top: "25%", left: "50%", rotate: "90deg" } },
            { letter: "g", css: { top: "25%", left: "50%", rotate: "90deg" } },
            { letter: "o", css: { top: "50%", left: "50%", rotate: "90deg" } },
            { letter: "p", css: { top: "25%", left: "50%", rotate: "90deg" } },
            { letter: "q", css: { top: "25%", left: "50%", rotate: "90deg" } }
        ] 
    },
    { 
        term: "Crossbar", 
        examples: [
            { letter: "A", css: { top: "60%", left: "50%", rotate: "90deg" } },
            { letter: "H", css: { top: "50%", left: "50%", rotate: "90deg" } },
            { letter: "e", css: { top: "50%", left: "50%", rotate: "90deg" } },
            { letter: "f", css: { top: "40%", left: "50%", rotate: "90deg" } },
            { letter: "t", css: { top: "30%", left: "50%", rotate: "90deg" } }
        ] 
    },
    { 
        term: "Shoulder", 
        examples: [
            { letter: "h", css: { top: "40%", left: "60%", rotate: "90deg" } },
            { letter: "m", css: { top: "40%", left: "40%", rotate: "90deg" } },
            { letter: "n", css: { top: "40%", left: "60%", rotate: "90deg" } }
        ] 
    },
    { 
        term: "Tail", 
        examples: [
            { letter: "Q", css: { top: "85%", left: "75%", rotate: "180deg" } },
            { letter: "R", css: { top: "85%", left: "80%", rotate: "180deg" } },
            { letter: "j", css: { top: "90%", left: "15%", rotate: "0deg" } }
        ] 
    },
    { 
        term: "Tittle", 
        examples: [
            { letter: "i", css: { top: "5%", left: "50%", rotate: "90deg" } },
            { letter: "j", css: { top: "5%", left: "50%", rotate: "90deg" } }
        ] 
    },
    { 
        term: "Apex", 
        examples: [
            { letter: "A", css: { top: "5%", left: "50%", rotate: "90deg" } },
            { letter: "M", css: { top: "5%", left: "15%", rotate: "90deg" } },
            { letter: "N", css: { top: "5%", left: "15%", rotate: "90deg" } }
        ] 
    },
    { 
        term: "Crotch", 
        examples: [
            { letter: "K", css: { top: "50%", left: "40%", rotate: "0deg" } },
            { letter: "M", css: { top: "40%", left: "50%", rotate: "-90deg" } },
            { letter: "N", css: { top: "85%", left: "80%", rotate: "-90deg" } },
            { letter: "V", css: { top: "80%", left: "50%", rotate: "-90deg" } },
            { letter: "W", css: { top: "80%", left: "25%", rotate: "-90deg" } }
        ] 
    }
];

const arrowPointer = document.getElementById('arrow-pointer');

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
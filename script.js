// --- TYPE ANATOMY GAME LOGIC ---

const anatomyBank = [
    { term: "Ascender", explain: "An ascender is the portion of a lowercase letter that rises above the x-height.", examples: [ { letter: "b", css: { top: "18%", left: "20%", rotate: "0deg" } }, { letter: "d", css: { top: "18%", left: "82%", rotate: "180deg" } }, { letter: "f", css: { top: "12%", left: "55%", rotate: "90deg" } }, { letter: "h", css: { top: "18%", left: "20%", rotate: "0deg" } }, { letter: "k", css: { top: "18%", left: "20%", rotate: "0deg" } }, { letter: "l", css: { top: "12%", left: "50%", rotate: "90deg" } } ] },
    { term: "Descender", explain: "A descender extends below the baseline of a letterform.", examples: [ { letter: "g", css: { top: "82%", left: "50%", rotate: "-90deg" } }, { letter: "j", css: { top: "88%", left: "32%", rotate: "-90deg" } }, { letter: "p", css: { top: "82%", left: "22%", rotate: "0deg" } }, { letter: "q", css: { top: "82%", left: "78%", rotate: "180deg" } }, { letter: "y", css: { top: "85%", left: "50%", rotate: "-90deg" } } ] },
    { term: "Bowl", explain: "A bowl is a curved stroke that encloses or partially encloses a space.", examples: [ { letter: "B", css: { top: "28%", left: "75%", rotate: "180deg" } }, { letter: "D", css: { top: "50%", left: "82%", rotate: "180deg" } }, { letter: "O", css: { top: "50%", left: "88%", rotate: "180deg" } }, { letter: "P", css: { top: "28%", left: "75%", rotate: "180deg" } }, { letter: "R", css: { top: "28%", left: "75%", rotate: "180deg" } }, { letter: "a", css: { top: "62%", left: "78%", rotate: "180deg" } }, { letter: "b", css: { top: "62%", left: "78%", rotate: "180deg" } }, { letter: "d", css: { top: "62%", left: "22%", rotate: "0deg" } }, { letter: "p", css: { top: "35%", left: "78%", rotate: "180deg" } }, { letter: "q", css: { top: "35%", left: "22%", rotate: "0deg" } } ] },
    { term: "Counter", explain: "A counter is the enclosed or partially enclosed negative space inside a character.", examples: [ { letter: "A", css: { top: "35%", left: "50%", rotate: "90deg" } }, { letter: "B", css: { top: "72%", left: "52%", rotate: "90deg" } }, { letter: "D", css: { top: "50%", left: "50%", rotate: "90deg" } }, { letter: "O", css: { top: "50%", left: "50%", rotate: "90deg" } }, { letter: "P", css: { top: "28%", left: "52%", rotate: "90deg" } }, { letter: "R", css: { top: "28%", left: "52%", rotate: "90deg" } }, { letter: "a", css: { top: "62%", left: "50%", rotate: "90deg" } }, { letter: "e", css: { top: "30%", left: "52%", rotate: "90deg" } }, { letter: "o", css: { top: "50%", left: "50%", rotate: "90deg" } } ] },
    { term: "Aperture", explain: "An aperture is the open space of a partially enclosed counter.", examples: [ { letter: "C", css: { top: "50%", left: "80%", rotate: "180deg" } }, { letter: "G", css: { top: "35%", left: "78%", rotate: "180deg" } }, { letter: "c", css: { top: "50%", left: "78%", rotate: "180deg" } }, { letter: "e", css: { top: "62%", left: "68%", rotate: "180deg" } } ] },
    { term: "Stem", explain: "The stem is the principal vertical stroke of a letterform.", examples: [ { letter: "E", css: { top: "50%", left: "20%", rotate: "0deg" } }, { letter: "F", css: { top: "50%", left: "20%", rotate: "0deg" } }, { letter: "H", css: { top: "50%", left: "20%", rotate: "0deg" } }, { letter: "I", css: { top: "50%", left: "50%", rotate: "90deg" } }, { letter: "L", css: { top: "50%", left: "20%", rotate: "0deg" } }, { letter: "T", css: { top: "55%", left: "50%", rotate: "90deg" } } ] },
    { term: "Crossbar", explain: "A crossbar is a horizontal stroke connecting two stems or crossing a stem.", examples: [ { letter: "A", css: { top: "58%", left: "50%", rotate: "90deg" } }, { letter: "H", css: { top: "50%", left: "50%", rotate: "90deg" } }, { letter: "f", css: { top: "32%", left: "50%", rotate: "90deg" } }, { letter: "t", css: { top: "30%", left: "50%", rotate: "90deg" } } ] },
    { term: "Arm", explain: "An arm is a horizontal stroke attached at one end and free at the other.", examples: [ { letter: "E", css: { top: "12%", left: "60%", rotate: "90deg" } }, { letter: "F", css: { top: "12%", left: "60%", rotate: "90deg" } }, { letter: "K", css: { top: "25%", left: "65%", rotate: "180deg" } }, { letter: "T", css: { top: "12%", left: "75%", rotate: "180deg" } } ] },
    { term: "Leg", explain: "A leg is a downward-sloping stroke, commonly seen in K and R.", examples: [ { letter: "K", css: { top: "72%", left: "75%", rotate: "180deg" } }, { letter: "R", css: { top: "72%", left: "75%", rotate: "180deg" } } ] },
    { term: "Shoulder", explain: "The shoulder is the curved stroke projecting from a stem, as in h, m, and n.", examples: [ { letter: "h", css: { top: "38%", left: "62%", rotate: "90deg" } }, { letter: "m", css: { top: "38%", left: "42%", rotate: "90deg" } }, { letter: "n", css: { top: "38%", left: "62%", rotate: "90deg" } } ] },
    { term: "Spine", explain: "The spine is the main curved stroke of an uppercase or lowercase S.", examples: [ { letter: "S", css: { top: "50%", left: "50%", rotate: "90deg" } }, { letter: "s", css: { top: "50%", left: "50%", rotate: "90deg" } } ] },
    { term: "Tail", explain: "A tail is a descending, decorative, or trailing stroke.", examples: [ { letter: "Q", css: { top: "82%", left: "75%", rotate: "180deg" } }, { letter: "j", css: { top: "88%", left: "25%", rotate: "0deg" } } ] },
    { term: "Ear", explain: "The ear is a small stroke projecting from the upper-right bowl of a double-story g.", examples: [ { letter: "g", css: { top: "18%", left: "75%", rotate: "180deg" } } ] },
    { term: "Link", explain: "The link is the connecting stroke between the upper bowl and lower loop of a double-story g.", examples: [ { letter: "g", css: { top: "50%", left: "50%", rotate: "90deg" } } ] },
    { term: "Loop", explain: "The loop is the lower enclosed counter of a double-story g.", examples: [ { letter: "g", css: { top: "75%", left: "50%", rotate: "-90deg" } } ] },
    { term: "Terminal", explain: "A terminal is the curved end of a stroke that does not finish with a serif.", examples: [ { letter: "a", css: { top: "25%", left: "65%", rotate: "90deg" } }, { letter: "c", css: { top: "18%", left: "68%", rotate: "90deg" } }, { letter: "f", css: { top: "10%", left: "70%", rotate: "180deg" } }, { letter: "r", css: { top: "28%", left: "72%", rotate: "180deg" } } ] },
    { term: "Finial", explain: "A finial is a tapered or ornamental end stroke of a letterform.", examples: [ { letter: "a", css: { top: "78%", left: "80%", rotate: "180deg" } }, { letter: "e", css: { top: "72%", left: "72%", rotate: "180deg" } } ] },
    { term: "Spur", explain: "A spur is a small projection off a main stroke, like on a capital G.", examples: [ { letter: "G", css: { top: "65%", left: "75%", rotate: "180deg" } } ] },
    { term: "Serif", explain: "A serif is a small stroke attached to the end of a main vertical or horizontal stroke.", examples: [ { letter: "I", css: { top: "8%", left: "75%", rotate: "180deg" } }, { letter: "H", css: { top: "90%", left: "20%", rotate: "0deg" } }, { letter: "L", css: { top: "10%", left: "20%", rotate: "0deg" } } ] },
    { term: "Bracket", explain: "A bracket is the curved transition connecting a serif to its stem.", examples: [ { letter: "I", css: { top: "16%", left: "62%", rotate: "180deg" } }, { letter: "H", css: { top: "82%", left: "30%", rotate: "180deg" } } ] },
    { term: "Vertex", explain: "A vertex is the bottom angle where two diagonal strokes meet.", examples: [ { letter: "V", css: { top: "90%", left: "50%", rotate: "-90deg" } }, { letter: "W", css: { top: "90%", left: "32%", rotate: "-90deg" } } ] },
    { term: "Apex", explain: "An apex is the top peak where two diagonal strokes meet, as in A, M, or N.", examples: [ { letter: "A", css: { top: "8%", left: "50%", rotate: "90deg" } }, { letter: "M", css: { top: "8%", left: "18%", rotate: "90deg" } }, { letter: "N", css: { top: "8%", left: "18%", rotate: "90deg" } } ] },
    { term: "Crotch", explain: "A crotch is the inner angle where two strokes meet.", examples: [ { letter: "K", css: { top: "50%", left: "42%", rotate: "0deg" } }, { letter: "M", css: { top: "45%", left: "50%", rotate: "-90deg" } }, { letter: "V", css: { top: "80%", left: "50%", rotate: "-90deg" } } ] },
    { term: "Tittle", explain: "The tittle is the dot above a lowercase i or j.", examples: [ { letter: "i", css: { top: "8%", left: "50%", rotate: "90deg" } }, { letter: "j", css: { top: "8%", left: "50%", rotate: "90deg" } } ] },
    { term: "Eye", explain: "The eye is the enclosed counter space of a lowercase e.", examples: [ { letter: "e", css: { top: "32%", left: "52%", rotate: "90deg" } } ] },
    { term: "Beak", explain: "A beak is a sharp, spur-like terminal at the end of a stroke.", examples: [ { letter: "E", css: { top: "15%", left: "80%", rotate: "180deg" } }, { letter: "Z", css: { top: "12%", left: "80%", rotate: "180deg" } } ] },
    { term: "Baseline", explain: "The baseline is the invisible guide line on which letterforms rest.", isLine: true, linePos: "75%", examples: [ { letter: "x" }, { letter: "H" }, { letter: "a" } ] },
    { term: "X-height", explain: "X-height is the height of the main body of lowercase letters.", isLine: true, linePos: "40%", examples: [ { letter: "x" }, { letter: "n" }, { letter: "e" } ] },
    { term: "Cap height", explain: "Cap height is the height of capital letters above the baseline.", isLine: true, linePos: "12%", examples: [ { letter: "H" }, { letter: "E" }, { letter: "T" } ] },
    { term: "Descender line", explain: "The descender line marks the lowest extent of descending letterforms.", isLine: true, linePos: "90%", examples: [ { letter: "p" }, { letter: "q" }, { letter: "y" } ] }
];

const distractorGroups = {
    "Ascender": ["Descender", "Stem", "Cap height"],
    "Descender": ["Ascender", "Tail", "Baseline"],
    "Bowl": ["Counter", "Shoulder", "Loop"],
    "Counter": ["Bowl", "Aperture", "Eye"],
    "Aperture": ["Counter", "Terminal", "Bowl"],
    "Stem": ["Arm", "Leg", "Spine"],
    "Crossbar": ["Arm", "Stem", "Serif"],
    "Arm": ["Crossbar", "Leg", "Stem"],
    "Leg": ["Arm", "Tail", "Stem"],
    "Shoulder": ["Bowl", "Arm", "Spine"],
    "Spine": ["Stem", "Shoulder", "Tail"],
    "Tail": ["Descender", "Leg", "Terminal"],
    "Ear": ["Finial", "Terminal", "Spur"],
    "Link": ["Stem", "Crossbar", "Shoulder"],
    "Loop": ["Bowl", "Counter", "Descender"],
    "Terminal": ["Finial", "Serif", "Beak"],
    "Finial": ["Terminal", "Beak", "Serif"],
    "Spur": ["Serif", "Beak", "Terminal"],
    "Serif": ["Bracket", "Terminal", "Beak"],
    "Bracket": ["Serif", "Spur", "Stem"],
    "Vertex": ["Apex", "Crotch", "Terminal"],
    "Apex": ["Vertex", "Crotch", "Finial"],
    "Crotch": ["Vertex", "Apex", "Counter"],
    "Tittle": ["Finial", "Terminal", "Spur"],
    "Eye": ["Counter", "Aperture", "Bowl"],
    "Beak": ["Finial", "Serif", "Terminal"],
    "Baseline": ["X-height", "Cap height", "Descender line"],
    "X-height": ["Baseline", "Cap height", "Ascender"],
    "Cap height": ["X-height", "Baseline", "Ascender"],
    "Descender line": ["Baseline", "X-height", "Descender"]
};

const TOTAL_QUESTIONS = 15;
let currentQuestionIndex = 0;
let score = 0;
let attempts = 0;
let studentName = "";
let questions = [];
let masteredTerms = new Set();
let missedTerms = new Set();

// DOM Elements
const screens = {
    start: document.getElementById('start-screen'),
    game: document.getElementById('game-screen'),
    end: document.getElementById('end-screen')
};

const ui = {
    studentNameInput: document.getElementById('student-name'),
    nameError: document.getElementById('name-error'),
    studentDisplay: document.getElementById('student-display'),
    progress: document.getElementById('progress'),
    score: document.getElementById('score'),
    letterPlaceholder: document.getElementById('letter-placeholder'),
    targetDot: document.getElementById('target-dot'),
    arrowPointer: document.getElementById('arrow-pointer'),
    guideLine: document.getElementById('guide-line'),
    optionsGrid: document.getElementById('options-grid'),
    optionBtns: document.querySelectorAll('.option-btn'),
    feedbackArea: document.getElementById('feedback-area'),
    feedbackText: document.getElementById('feedback-text'),
    nextBtn: document.getElementById('next-btn'),
    finalStudentName: document.getElementById('final-student-name'),
    finalScore: document.getElementById('final-score'),
    finalPercent: document.getElementById('final-percent'),
    attemptTracker: document.getElementById('attempt-tracker'),
    timestamp: document.getElementById('timestamp'),
    performanceSummary: document.getElementById('performance-summary')
};

// Auto-fill student name from localStorage if available
document.addEventListener('DOMContentLoaded', () => {
    const savedName = localStorage.getItem('typeAnatomyStudentName');
    if (savedName) {
        ui.studentNameInput.value = savedName;
    }
});

// Event Listeners
document.getElementById('start-btn').addEventListener('click', handleStartClick);
document.getElementById('restart-btn').addEventListener('click', startGame);

ui.studentNameInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        handleStartClick();
    }
});

function handleStartClick() {
    const nameVal = ui.studentNameInput.value.trim();
    if (!nameVal) {
        ui.nameError.classList.remove('hidden');
        ui.studentNameInput.focus();
        return;
    }
    ui.nameError.classList.add('hidden');
    studentName = nameVal;
    localStorage.setItem('typeAnatomyStudentName', studentName);
    startGame();
}

function switchScreen(screenName) {
    Object.values(screens).forEach(s => s.classList.remove('active'));
    screens[screenName].classList.add('active');
}

function startGame() {
    currentQuestionIndex = 0;
    score = 0;
    masteredTerms.clear();
    missedTerms.clear();
    
    ui.studentDisplay.innerText = `Student: ${studentName}`;
    
    generateQuestions();
    renderQuestion();
    switchScreen('game');
}

// --- Question Generator (No Letter Repeats) ---
function generateQuestions() {
    questions = [];
    const usedLetters = new Set();
    
    // Shuffle concept bank
    const shuffledBank = [...anatomyBank].sort(() => Math.random() - 0.5);
    
    for (const concept of shuffledBank) {
        if (questions.length >= TOTAL_QUESTIONS) break;
        
        // Find example letters not yet used in this round
        const availableExamples = concept.examples.filter(ex => {
            const letter = ex.letter;
            const baseChar = letter.toLowerCase();
            return !usedLetters.has(letter) && !usedLetters.has(baseChar);
        });
        
        if (availableExamples.length > 0) {
            const example = availableExamples[Math.floor(Math.random() * availableExamples.length)];
            
            // Mark letter as used so it never repeats in this game
            usedLetters.add(example.letter);
            usedLetters.add(example.letter.toLowerCase());
            
            // Generate smart distractors
            const dList = distractorGroups[concept.term] || [];
            let options = [concept.term];
            
            for (const d of dList) {
                if (options.length < 4 && !options.includes(d)) {
                    options.push(d);
                }
            }
            
            // Fill remaining options if needed
            const allTerms = anatomyBank.map(b => b.term).filter(t => !options.includes(t));
            allTerms.sort(() => Math.random() - 0.5);
            while (options.length < 4 && allTerms.length > 0) {
                options.push(allTerms.pop());
            }
            
            options.sort(() => Math.random() - 0.5);
            
            questions.push({
                letter: example.letter,
                correctAnswer: concept.term,
                options: options,
                explanation: concept.explain,
                highlightCSS: example.css || null,
                isLine: concept.isLine || false,
                linePos: concept.linePos || null
            });
        }
    }
}

// --- Render Question ---
function renderQuestion() {
    attempts = 0;
    const q = questions[currentQuestionIndex];
    
    ui.progress.innerText = `Question: ${currentQuestionIndex + 1} / ${TOTAL_QUESTIONS}`;
    ui.score.innerText = `Score: ${score}`;
    
    ui.letterPlaceholder.innerText = q.letter;
    ui.feedbackArea.classList.add('hidden');
    ui.nextBtn.classList.add('hidden');
    
    // EVERY question shows arrow pointer and target dot
    ui.arrowPointer.classList.remove('hidden');
    ui.targetDot.classList.remove('hidden');

    if (q.isLine) {
        ui.guideLine.classList.remove('hidden');
        ui.guideLine.style.top = q.linePos;
        
        // Position arrow and target dot directly pointing to the line at left 20%
        ui.targetDot.style.top = q.linePos;
        ui.targetDot.style.left = "20%";
        
        ui.arrowPointer.style.top = q.linePos;
        ui.arrowPointer.style.left = "20%";
        ui.arrowPointer.style.transform = `translate(-91.667%, -50%) rotate(0deg)`;
    } else {
        ui.guideLine.classList.add('hidden');
        
        // Position target dot center at feature point
        ui.targetDot.style.top = q.highlightCSS.top;
        ui.targetDot.style.left = q.highlightCSS.left;
        
        // Position arrow tip pin-point at feature point
        ui.arrowPointer.style.top = q.highlightCSS.top;
        ui.arrowPointer.style.left = q.highlightCSS.left;
        ui.arrowPointer.style.transform = `translate(-91.667%, -50%) rotate(${q.highlightCSS.rotate})`;
    }
    
    // Enable and update option buttons
    ui.optionBtns.forEach((btn, index) => {
        btn.querySelector('.opt-text').innerText = q.options[index];
        btn.disabled = false;
        btn.style.background = "white";
        btn.onclick = () => handleAnswer(q.options[index], btn);
    });
}

// --- Handle Answer ---
function handleAnswer(selectedAnswer, btnElement) {
    if (btnElement.disabled) return;
    
    attempts++;
    const q = questions[currentQuestionIndex];
    const isCorrect = selectedAnswer === q.correctAnswer;
    
    if (isCorrect) {
        const pts = attempts === 1 ? 10 : 5;
        score += pts;
        masteredTerms.add(q.correctAnswer);
        
        btnElement.style.background = "#FFC627"; // ASU Gold
        revealFeedback(true, `Correct (+${pts} pts)`, q.explanation);
    } else {
        btnElement.style.background = "#f4d6d2"; // Light red
        btnElement.disabled = true;
        
        if (attempts < 2) {
            showFeedback(`<strong>Not quite.</strong> Look closely at the highlighted feature and try one more time!`);
        } else {
            missedTerms.add(q.correctAnswer);
            revealFeedback(false, `Answer: ${q.correctAnswer}`, q.explanation);
        }
    }
}

function showFeedback(htmlContent) {
    ui.feedbackArea.innerHTML = htmlContent;
    ui.feedbackArea.classList.remove('hidden');
}

function revealFeedback(isCorrect, title, explanation) {
    ui.optionBtns.forEach(btn => {
        btn.disabled = true;
        if (btn.querySelector('.opt-text').innerText === questions[currentQuestionIndex].correctAnswer) {
            btn.style.background = "#FFC627"; // Highlight correct answer
        }
    });
    
    ui.score.innerText = `Score: ${score}`;
    showFeedback(`<strong>${title}</strong><p style="margin: 0.5rem 0 0;">${explanation}</p>`);
    ui.feedbackArea.appendChild(ui.nextBtn);
    ui.nextBtn.classList.remove('hidden');
    ui.nextBtn.focus();
}

ui.nextBtn.addEventListener('click', () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < TOTAL_QUESTIONS) {
        renderQuestion();
    } else {
        endGame();
    }
});

// --- End Game & Canvas Screenshot Box ---
function endGame() {
    switchScreen('end');
    
    const maxScore = TOTAL_QUESTIONS * 10;
    const percentage = Math.round((score / maxScore) * 100);
    
    ui.finalStudentName.innerText = `Student: ${studentName}`;
    ui.finalScore.innerText = score;
    ui.finalPercent.innerText = percentage;
    
    // Attempt tracking
    let attemptCount = localStorage.getItem('typeAnatomyAttempts');
    attemptCount = attemptCount ? parseInt(attemptCount) + 1 : 1;
    localStorage.setItem('typeAnatomyAttempts', attemptCount);
    
    if (attemptCount === 1) {
        ui.attemptTracker.innerText = "Attempt: 1 (Official Canvas Submission)";
        ui.attemptTracker.style.color = "#0f6b45";
    } else {
        ui.attemptTracker.innerText = `Attempt: ${attemptCount} (Practice Mode)`;
        ui.attemptTracker.style.color = "#d92121";
    }
    
    // Timestamp
    const now = new Date();
    ui.timestamp.innerText = `Completed: ${now.toLocaleDateString()} at ${now.toLocaleTimeString()}`;
    
    // Performance Summary
    let summaryHTML = "";
    if (masteredTerms.size > 0) {
        summaryHTML += `<p><strong>✅ Mastered Terms:</strong> ${Array.from(masteredTerms).join(" · ")}</p>`;
    }
    if (missedTerms.size > 0) {
        summaryHTML += `<p><strong>🔍 Terms to Review:</strong> ${Array.from(missedTerms).join(" · ")}</p>`;
    }
    if (missedTerms.size === 0) {
        summaryHTML += `<p><strong>🎉 Perfect Score!</strong> You mastered all typography anatomy terms in this round.</p>`;
    }
    ui.performanceSummary.innerHTML = summaryHTML;
}

// --- Keyboard Accessibility (1-4 and Enter) ---
document.addEventListener('keydown', (e) => {
    if (screens.game.classList.contains('active')) {
        if (ui.nextBtn.classList.contains('hidden')) {
            if (['1', '2', '3', '4'].includes(e.key)) {
                const index = parseInt(e.key) - 1;
                if (ui.optionBtns[index] && !ui.optionBtns[index].disabled) {
                    ui.optionBtns[index].click();
                }
            }
        } else {
            if (e.key === 'Enter') {
                ui.nextBtn.click();
            }
        }
    }
});
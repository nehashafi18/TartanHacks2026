// Games Logic
let currentGame = null;
let gameScores = {
    breathing: { level: 1, best: 0 },
    focus: { level: 1, score: 0 },
    hospital: { level: 1, items: 0 },
    courage: { level: 1, points: 0 }
};

// Load saved game progress
document.addEventListener('DOMContentLoaded', function() {
    loadGameProgress();
    updateGameStats();
});

function loadGameProgress() {
    const saved = localStorage.getItem('gameProgress');
    if (saved) {
        gameScores = JSON.parse(saved);
    }
}

function saveGameProgress() {
    localStorage.setItem('gameProgress', JSON.stringify(gameScores));
    updateGameStats();
}

function updateGameStats() {
    document.getElementById('breathingLevel').textContent = gameScores.breathing.level;
    document.getElementById('breathingBest').textContent = gameScores.breathing.best;
    document.getElementById('focusLevel').textContent = gameScores.focus.level;
    document.getElementById('focusScore').textContent = gameScores.focus.score;
    document.getElementById('hospitalLevel').textContent = gameScores.hospital.level;
    document.getElementById('itemsLearned').textContent = gameScores.hospital.items;
    document.getElementById('courageLevel').textContent = gameScores.courage.level;
    document.getElementById('couragePoints').textContent = gameScores.courage.points;
}

function startGame(gameType) {
    currentGame = gameType;
    const modal = document.getElementById('gameModal');
    modal.classList.add('active');

    const container = document.getElementById('gameContainer');

    switch(gameType) {
        case 'breathing':
            loadBreathingGame(container);
            break;
        case 'focus':
            loadFocusGame(container);
            break;
        case 'hospital':
            loadHospitalGame(container);
            break;
        case 'courage':
            loadCourageGame(container);
            break;
    }
}

function closeGame() {
    const modal = document.getElementById('gameModal');
    modal.classList.remove('active');
    currentGame = null;
}

// Breathing Game
function loadBreathingGame(container) {
    container.innerHTML = `
        <div class="game-content" style="text-align: center; padding: 40px;">
            <h2>🧘 Calm Breathing Quest</h2>
            <p style="margin: 20px 0;">Follow the circle to practice deep breathing. This helps you stay calm!</p>

            <div id="breathingCircle" style="width: 200px; height: 200px; margin: 40px auto; border-radius: 50%; background: linear-gradient(135deg, #667eea, #764ba2); display: flex; align-items: center; justify-content: center; transition: transform 4s ease-in-out;">
                <span id="breathingText" style="color: white; font-size: 1.5rem; font-weight: bold;">Ready</span>
            </div>

            <div style="margin: 30px 0;">
                <div style="font-size: 3rem;" id="breathingScore">0</div>
                <p>Completed Breaths</p>
            </div>

            <button class="btn btn-primary" id="startBreathing">Start Breathing Exercise</button>
            <button class="btn btn-secondary" onclick="closeGame()">Close</button>
        </div>
    `;

    let breathCount = 0;
    let isBreathing = false;

    document.getElementById('startBreathing').addEventListener('click', function() {
        if (isBreathing) return;
        isBreathing = true;
        breathCount = 0;
        this.style.display = 'none';
        startBreathingCycle();
    });

    function startBreathingCycle() {
        const circle = document.getElementById('breathingCircle');
        const text = document.getElementById('breathingText');
        const scoreEl = document.getElementById('breathingScore');

        function breathe() {
            if (!isBreathing) return;

            // Breathe in
            text.textContent = 'Breathe In...';
            circle.style.transform = 'scale(1.5)';

            setTimeout(() => {
                // Hold
                text.textContent = 'Hold...';

                setTimeout(() => {
                    // Breathe out
                    text.textContent = 'Breathe Out...';
                    circle.style.transform = 'scale(1)';

                    setTimeout(() => {
                        breathCount++;
                        scoreEl.textContent = breathCount;

                        if (breathCount < 5) {
                            breathe();
                        } else {
                            // Complete
                            text.textContent = 'Great Job! 🌟';
                            isBreathing = false;

                            gameScores.breathing.best = Math.max(gameScores.breathing.best, breathCount);
                            gameScores.breathing.level = Math.floor(gameScores.breathing.best / 5) + 1;
                            saveGameProgress();

                            setTimeout(() => {
                                document.getElementById('startBreathing').style.display = 'inline-block';
                            }, 2000);
                        }
                    }, 4000);
                }, 2000);
            }, 4000);
        }

        breathe();
    }
}

// Focus Game - Memory Card Match
function loadFocusGame(container) {
    const items = ['🏥', '💉', '🩺', '💊', '🔬', '🧪', '🩹', '🌡️'];
    const cards = [...items, ...items].sort(() => Math.random() - 0.5);

    let flippedCards = [];
    let matchedPairs = 0;
    let moves = 0;

    container.innerHTML = `
        <div class="game-content" style="padding: 30px;">
            <h2>🎯 Focus Finder - Memory Match</h2>
            <p>Match the medical items to train your focus!</p>

            <div style="display: flex; justify-content: space-between; margin: 20px 0;">
                <div>Moves: <span id="moves">0</span></div>
                <div>Pairs: <span id="pairs">0</span>/8</div>
            </div>

            <div id="cardGrid" style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; max-width: 400px; margin: 0 auto;">
            </div>

            <button class="btn btn-secondary" onclick="closeGame()" style="margin-top: 20px;">Close</button>
        </div>
    `;

    const grid = document.getElementById('cardGrid');

    cards.forEach((item, index) => {
        const card = document.createElement('div');
        card.className = 'memory-card';
        card.style.cssText = 'aspect-ratio: 1; background: #667eea; border-radius: 10px; display: flex; align-items: center; justify-content: center; font-size: 2rem; cursor: pointer; transition: transform 0.3s;';
        card.dataset.item = item;
        card.dataset.index = index;
        card.textContent = '?';

        card.addEventListener('click', function() {
            if (flippedCards.length >= 2 || this.classList.contains('matched')) return;

            this.textContent = item;
            this.style.background = '#764ba2';
            flippedCards.push(this);

            if (flippedCards.length === 2) {
                moves++;
                document.getElementById('moves').textContent = moves;

                if (flippedCards[0].dataset.item === flippedCards[1].dataset.item) {
                    // Match!
                    matchedPairs++;
                    document.getElementById('pairs').textContent = matchedPairs;
                    flippedCards.forEach(c => c.classList.add('matched'));
                    flippedCards = [];

                    if (matchedPairs === 8) {
                        setTimeout(() => {
                            alert(`🎉 You won! Completed in ${moves} moves!`);
                            gameScores.focus.score = Math.max(gameScores.focus.score, 1000 - (moves * 10));
                            gameScores.focus.level = Math.floor(gameScores.focus.score / 500) + 1;
                            saveGameProgress();
                        }, 500);
                    }
                } else {
                    // No match
                    setTimeout(() => {
                        flippedCards.forEach(c => {
                            c.textContent = '?';
                            c.style.background = '#667eea';
                        });
                        flippedCards = [];
                    }, 1000);
                }
            }
        });

        grid.appendChild(card);
    });
}

// Hospital Helper Game - Learn about medical items
function loadHospitalGame(container) {
    const hospitalItems = [
        { emoji: '🩺', name: 'Stethoscope', description: 'The doctor uses this to listen to your heart and lungs. It doesn\'t hurt at all!' },
        { emoji: '🌡️', name: 'Thermometer', description: 'Checks your temperature to make sure you don\'t have a fever.' },
        { emoji: '💉', name: 'IV (Intravenous)', description: 'A tiny tube that gives you medicine and fluids. It pinches for just a second when it goes in!' },
        { emoji: '😷', name: 'Surgical Mask', description: 'Doctors wear these to keep everything clean and safe.' },
        { emoji: '💊', name: 'Medicine', description: 'Helps you feel better and heal faster.' },
        { emoji: '🩹', name: 'Bandage', description: 'Covers and protects small cuts or IV sites.' },
        { emoji: '🏥', name: 'Hospital Bed', description: 'A special bed that can move up and down to keep you comfortable.' },
        { emoji: '📋', name: 'Medical Chart', description: 'Where doctors write down important information about you.' },
        { emoji: '🔬', name: 'Medical Equipment', description: 'Special tools that help doctors take care of you.' },
        { emoji: '🧪', name: 'Lab Equipment', description: 'Used to test and make sure everything is working right.' }
    ];

    let currentItemIndex = 0;

    container.innerHTML = `
        <div class="game-content" style="padding: 40px; text-align: center;">
            <h2>🏥 Hospital Helper</h2>
            <p>Learn about the tools and items you'll see at the hospital!</p>

            <div style="margin: 40px 0;">
                <div style="font-size: 5rem;" id="itemEmoji">${hospitalItems[0].emoji}</div>
                <h3 style="color: var(--primary-color); margin: 20px 0;" id="itemName">${hospitalItems[0].name}</h3>
                <p style="font-size: 1.1rem; max-width: 400px; margin: 0 auto;" id="itemDescription">${hospitalItems[0].description}</p>
            </div>

            <div style="margin: 30px 0;">
                <p>Item <span id="itemNumber">1</span> of ${hospitalItems.length}</p>
                <div class="progress-bar" style="margin: 10px auto; max-width: 300px;">
                    <div class="progress-fill" id="learnProgress" style="width: 10%;"></div>
                </div>
            </div>

            <div style="display: flex; gap: 15px; justify-content: center; flex-wrap: wrap;">
                <button class="btn btn-secondary" id="prevItem">← Previous</button>
                <button class="btn btn-primary" id="nextItem">Next →</button>
            </div>

            <button class="btn btn-secondary" onclick="closeGame()" style="margin-top: 20px;">Close</button>
        </div>
    `;

    function updateItem() {
        const item = hospitalItems[currentItemIndex];
        document.getElementById('itemEmoji').textContent = item.emoji;
        document.getElementById('itemName').textContent = item.name;
        document.getElementById('itemDescription').textContent = item.description;
        document.getElementById('itemNumber').textContent = currentItemIndex + 1;

        const progress = ((currentItemIndex + 1) / hospitalItems.length) * 100;
        document.getElementById('learnProgress').style.width = progress + '%';

        document.getElementById('prevItem').disabled = currentItemIndex === 0;
        document.getElementById('nextItem').textContent = currentItemIndex === hospitalItems.length - 1 ? 'Finish! 🎉' : 'Next →';

        gameScores.hospital.items = Math.max(gameScores.hospital.items, currentItemIndex + 1);
        saveGameProgress();
    }

    document.getElementById('prevItem').addEventListener('click', () => {
        if (currentItemIndex > 0) {
            currentItemIndex--;
            updateItem();
        }
    });

    document.getElementById('nextItem').addEventListener('click', () => {
        if (currentItemIndex < hospitalItems.length - 1) {
            currentItemIndex++;
            updateItem();
        } else {
            alert('🎉 Great job! You learned about all the hospital items!');
            gameScores.hospital.level = 2;
            saveGameProgress();
        }
    });
}

// Courage Builder Game
function loadCourageGame(container) {
    let couragePoints = 0;
    const challenges = [
        { text: 'I can be brave even when I\'m scared', points: 10 },
        { text: 'I trust my doctors and nurses to help me', points: 10 },
        { text: 'I can ask questions when I don\'t understand', points: 10 },
        { text: 'I know my family loves me and supports me', points: 10 },
        { text: 'I am stronger than I think', points: 10 }
    ];

    container.innerHTML = `
        <div class="game-content" style="padding: 40px; text-align: center;">
            <h2>💪 Courage Builder</h2>
            <p>Collect bravery points by completing courage challenges!</p>

            <div style="margin: 30px 0;">
                <div style="font-size: 4rem;">💎</div>
                <div style="font-size: 3rem; font-weight: bold; color: var(--primary-color);" id="couragePointsDisplay">0</div>
                <p>Courage Points</p>
            </div>

            <div id="challengesList" style="max-width: 500px; margin: 30px auto; text-align: left;">
            </div>

            <button class="btn btn-secondary" onclick="closeGame()">Close</button>
        </div>
    `;

    const list = document.getElementById('challengesList');
    challenges.forEach((challenge, index) => {
        const div = document.createElement('div');
        div.style.cssText = 'background: var(--bg-primary); padding: 20px; border-radius: 10px; margin: 15px 0; cursor: pointer; transition: all 0.3s;';
        div.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: center;">
                <span style="flex: 1;">${challenge.text}</span>
                <button class="btn btn-primary" style="padding: 8px 16px;">+${challenge.points} 💎</button>
            </div>
        `;

        const btn = div.querySelector('button');
        btn.addEventListener('click', function() {
            if (!this.disabled) {
                couragePoints += challenge.points;
                document.getElementById('couragePointsDisplay').textContent = couragePoints;
                this.disabled = true;
                this.textContent = '✓ Completed!';
                this.style.background = '#4CAF50';
                div.style.opacity = '0.6';

                gameScores.courage.points += challenge.points;
                gameScores.courage.level = Math.floor(gameScores.courage.points / 50) + 1;
                saveGameProgress();
            }
        });

        list.appendChild(div);
    });
}

// Main Application Logic
let currentStep = 1;
let userData = {
    name: '',
    age: '',
    surgeryType: '',
    theme: '',
    initialMood: '',
    startDate: new Date().toISOString()
};

// Initialize local storage
function initStorage() {
    if (!localStorage.getItem('surgeryHeroData')) {
        localStorage.setItem('surgeryHeroData', JSON.stringify({
            users: [],
            currentUser: null,
            moodHistory: [],
            gameProgress: {},
            storyProgress: {}
        }));
    }
}

// Save user data
function saveUserData(data) {
    const storage = JSON.parse(localStorage.getItem('surgeryHeroData'));
    storage.currentUser = data;
    storage.users.push(data);
    localStorage.setItem('surgeryHeroData', JSON.stringify(storage));
}

// Get current user
function getCurrentUser() {
    const storage = JSON.parse(localStorage.getItem('surgeryHeroData'));
    return storage.currentUser;
}

// Onboarding Form Logic
function nextStep() {
    const steps = document.querySelectorAll('.form-step');
    const dots = document.querySelectorAll('.dot');

    // Validate current step
    if (!validateStep(currentStep)) {
        return;
    }

    // Hide current step
    steps[currentStep - 1].classList.remove('active');
    dots[currentStep - 1].classList.remove('active');

    // Show next step
    currentStep++;
    steps[currentStep - 1].classList.add('active');
    dots[currentStep - 1].classList.add('active');
}

function prevStep() {
    const steps = document.querySelectorAll('.form-step');
    const dots = document.querySelectorAll('.dot');

    steps[currentStep - 1].classList.remove('active');
    dots[currentStep - 1].classList.remove('active');

    currentStep--;
    steps[currentStep - 1].classList.add('active');
    dots[currentStep - 1].classList.add('active');
}

function validateStep(step) {
    switch(step) {
        case 1:
            const name = document.getElementById('childName').value;
            if (!name) {
                alert('Please enter your name!');
                return false;
            }
            userData.name = name;
            return true;

        case 2:
            const age = document.getElementById('childAge').value;
            if (!age) {
                alert('Please select your age!');
                return false;
            }
            userData.age = age;
            return true;

        case 3:
            const surgery = document.getElementById('surgeryType').value;
            if (!surgery) {
                alert('Please choose your quest!');
                return false;
            }
            userData.surgeryType = surgery;
            return true;

        case 4:
            const theme = document.getElementById('theme').value;
            if (!theme) {
                alert('Please pick your adventure theme!');
                return false;
            }
            userData.theme = theme;
            return true;

        default:
            return true;
    }
}

// Age button selection
document.addEventListener('DOMContentLoaded', function() {
    initStorage();

    // Age selection
    const ageBtns = document.querySelectorAll('.age-btn');
    ageBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            ageBtns.forEach(b => b.classList.remove('selected'));
            this.classList.add('selected');
            document.getElementById('childAge').value = this.dataset.age;
            setTimeout(nextStep, 500);
        });
    });

    // Theme selection
    const themeCards = document.querySelectorAll('.theme-card');
    themeCards.forEach(card => {
        card.addEventListener('click', function() {
            themeCards.forEach(c => c.classList.remove('selected'));
            this.classList.add('selected');
            document.getElementById('theme').value = this.dataset.theme;
            setTimeout(nextStep, 500);
        });
    });

    // Mood selection
    const moodBtns = document.querySelectorAll('.mood-btn');
    moodBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            moodBtns.forEach(b => b.classList.remove('selected'));
            this.classList.add('selected');
            document.getElementById('initialMood').value = this.dataset.mood;
        });
    });

    // Form submission
    const form = document.getElementById('onboardingForm');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            userData.initialMood = document.getElementById('initialMood').value;

            if (!userData.initialMood) {
                alert('Please tell us how you\'re feeling!');
                return;
            }

            saveUserData(userData);

            // Redirect to feelings check-in BEFORE adventure
            window.location.href = 'pre-game-feelings.html';
        });
    }
});

// Utility Functions
function getThemeEmoji(theme) {
    const emojis = {
        space: '🚀',
        ocean: '🌊',
        superhero: '🦸',
        safari: '🦁',
        fantasy: '🏰',
        dinosaur: '🦕'
    };
    return emojis[theme] || '🌟';
}

function getSurgeryName(type) {
    const names = {
        tonsil: 'Tonsil/Adenoid Quest',
        appendix: 'Appendix Mission',
        dental: 'Dental Adventure',
        orthopedic: 'Bone Repair Journey',
        ear: 'Ear Tube Exploration',
        other: 'Medical Quest'
    };
    return names[type] || 'Medical Adventure';
}

// Track mood
function trackMood(mood, intensity, worries = []) {
    const storage = JSON.parse(localStorage.getItem('surgeryHeroData'));
    storage.moodHistory.push({
        mood: mood,
        intensity: intensity,
        worries: worries,
        timestamp: new Date().toISOString()
    });
    localStorage.setItem('surgeryHeroData', JSON.stringify(storage));
}

// Get mood history
function getMoodHistory() {
    const storage = JSON.parse(localStorage.getItem('surgeryHeroData'));
    return storage.moodHistory || [];
}

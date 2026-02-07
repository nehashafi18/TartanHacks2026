// Feelings Tracker Logic
let selectedMood = null;
let moodIntensity = 5;
let selectedWorries = [];

document.addEventListener('DOMContentLoaded', function() {
    loadMoodHistory();
    drawMoodChart();

    // Intensity slider
    const slider = document.getElementById('intensitySlider');
    if (slider) {
        slider.addEventListener('input', function() {
            moodIntensity = this.value;
        });
    }

    // Worry checkboxes
    const checkboxes = document.querySelectorAll('.worry-options input[type="checkbox"]');
    checkboxes.forEach(cb => {
        cb.addEventListener('change', function() {
            if (this.checked) {
                selectedWorries.push(this.value);
            } else {
                selectedWorries = selectedWorries.filter(w => w !== this.value);
            }
        });
    });
});

function selectMood(mood) {
    selectedMood = mood;

    // Highlight selected
    document.querySelectorAll('.mood-option').forEach(opt => {
        opt.classList.remove('selected');
    });

    event.currentTarget.classList.add('selected');

    // Show follow-up section
    const followUp = document.getElementById('followUpSection');
    followUp.style.display = 'block';

    // Customize follow-up based on mood
    const questions = {
        happy: 'That\'s wonderful! What made you feel happy today?',
        calm: 'Great! Feeling calm is a superpower. What helps you stay calm?',
        curious: 'Curiosity is awesome! What would you like to know more about?',
        nervous: 'It\'s okay to feel nervous. Many kids do. What makes you feel nervous?',
        worried: 'Thank you for sharing. It\'s brave to talk about worries. What\'s on your mind?',
        scared: 'You\'re very brave for telling us. Everyone feels scared sometimes. Let\'s talk about what scares you.'
    };

    document.getElementById('followUpQuestion').textContent = questions[mood] || 'Tell me more...';

    // Show worry areas for negative emotions
    const worryAreas = document.getElementById('worryAreas');
    if (['nervous', 'worried', 'scared'].includes(mood)) {
        worryAreas.style.display = 'block';
    } else {
        worryAreas.style.display = 'none';
    }

    // Scroll to follow-up
    followUp.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

async function saveMood() {
    if (!selectedMood) {
        alert('Please select how you\'re feeling first!');
        return;
    }

    // Save mood data
    trackMood(selectedMood, moodIntensity, selectedWorries);

    // Get AI-powered response if available
    if (CONFIG && CONFIG.USE_AI_RESPONSES && typeof openAIService !== 'undefined') {
        try {
            const moodData = {
                mood: selectedMood,
                intensity: moodIntensity,
                worries: selectedWorries
            };

            const aiResponse = await openAIService.analyzeMood(moodData);
            if (aiResponse) {
                alert(`💙 AI Counselor says:\n\n${aiResponse}\n\nYour feelings have been recorded.`);
            } else {
                alert('Thank you for sharing your feelings! 💙');
            }
        } catch (error) {
            console.error('AI mood analysis failed:', error);
            alert('Thank you for sharing your feelings! 💙');
        }
    } else {
        alert('Thank you for sharing your feelings! 💙');
    }

    // Check if intervention needed
    if (moodIntensity > 7 && ['nervous', 'worried', 'scared'].includes(selectedMood)) {
        showSupportOptions();
    }

    // Reset and update chart
    setTimeout(() => {
        document.getElementById('followUpSection').style.display = 'none';
        document.querySelectorAll('.mood-option').forEach(opt => opt.classList.remove('selected'));
        selectedMood = null;
        selectedWorries = [];
        document.querySelectorAll('.worry-options input[type="checkbox"]').forEach(cb => cb.checked = false);
        document.getElementById('intensitySlider').value = 5;

        drawMoodChart();
    }, 1000);
}

function showSupportOptions() {
    const message = `
        We noticed you're feeling quite anxious. Here are some things that might help:

        🧘 Try the Calm Breathing exercise in the Games section
        💬 Talk to a parent or trusted adult
        📖 Read more of your adventure story
        🎮 Play a relaxing game

        Would you like to try a calming activity now?
    `;

    if (confirm(message)) {
        window.location.href = 'games.html';
    }
}

function loadMoodHistory() {
    const history = getMoodHistory();

    if (history.length > 0) {
        const latest = history[history.length - 1];
        const insights = generateInsights(history);
        document.getElementById('chartInsight').textContent = insights;
    }
}

function generateInsights(history) {
    if (history.length < 2) {
        return 'Keep tracking your feelings to see patterns and progress!';
    }

    const recentMoods = history.slice(-7);
    const negativeCount = recentMoods.filter(m => ['nervous', 'worried', 'scared'].includes(m.mood)).length;
    const positiveCount = recentMoods.filter(m => ['happy', 'calm', 'curious'].includes(m.mood)).length;

    if (positiveCount > negativeCount * 2) {
        return '🌟 Great progress! You\'re feeling more positive over time!';
    } else if (negativeCount > positiveCount) {
        return '💙 We notice you\'ve been feeling worried. Remember, talking helps! Consider speaking with a parent or doctor.';
    } else {
        return '📊 Your feelings are changing day by day, which is completely normal!';
    }
}

function drawMoodChart() {
    const canvas = document.getElementById('moodChart');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const history = getMoodHistory();

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (history.length === 0) {
        ctx.font = '16px Arial';
        ctx.fillStyle = '#999';
        ctx.textAlign = 'center';
        ctx.fillText('Start tracking your feelings to see your progress!', canvas.width / 2, canvas.height / 2);
        return;
    }

    // Draw chart
    const padding = 40;
    const chartWidth = canvas.width - padding * 2;
    const chartHeight = canvas.height - padding * 2;

    // Convert moods to scores
    const moodScores = {
        scared: 1,
        worried: 2,
        nervous: 3,
        curious: 4,
        calm: 5,
        happy: 6
    };

    const data = history.slice(-7).map(h => ({
        score: moodScores[h.mood] || 3,
        intensity: h.intensity || 5
    }));

    // Draw axes
    ctx.strokeStyle = '#ccc';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(padding, padding);
    ctx.lineTo(padding, canvas.height - padding);
    ctx.lineTo(canvas.width - padding, canvas.height - padding);
    ctx.stroke();

    // Draw line chart
    if (data.length > 1) {
        ctx.strokeStyle = '#667eea';
        ctx.lineWidth = 3;
        ctx.beginPath();

        data.forEach((point, index) => {
            const x = padding + (chartWidth / (data.length - 1)) * index;
            const y = canvas.height - padding - (point.score / 6) * chartHeight;

            if (index === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
        });

        ctx.stroke();

        // Draw points
        data.forEach((point, index) => {
            const x = padding + (chartWidth / (data.length - 1)) * index;
            const y = canvas.height - padding - (point.score / 6) * chartHeight;

            ctx.fillStyle = '#667eea';
            ctx.beginPath();
            ctx.arc(x, y, 6, 0, Math.PI * 2);
            ctx.fill();
        });
    }

    // Draw labels
    ctx.fillStyle = '#666';
    ctx.font = '12px Arial';
    ctx.textAlign = 'center';

    const labels = ['😨', '😟', '😰', '🤔', '😌', '😊'];
    labels.forEach((label, index) => {
        const y = canvas.height - padding - (index / 5) * chartHeight;
        ctx.fillText(label, padding - 20, y + 5);
    });

    // Day labels
    data.forEach((point, index) => {
        const x = padding + (chartWidth / (data.length - 1)) * index;
        ctx.fillText(`Day ${index + 1}`, x, canvas.height - padding + 20);
    });
}

function practiceStrategy(strategy) {
    switch(strategy) {
        case 'breathing':
            window.location.href = 'games.html';
            break;

        case 'visualization':
            showVisualizationExercise();
            break;

        case 'affirmation':
            showAffirmations();
            break;

        case 'distraction':
            window.location.href = 'games.html';
            break;
    }
}

function showVisualizationExercise() {
    alert(`🌈 Close your eyes and imagine your favorite place...

Maybe it's:
🏖️ A sunny beach with gentle waves
🏔️ A mountain with fresh air
🏡 Your cozy room with your favorite toys
🌳 A beautiful park with birds singing

Take a deep breath and picture every detail.
What do you see? What do you hear?
Stay there for a moment and feel peaceful. ✨`);
}

function showAffirmations() {
    const affirmations = [
        '💪 I am brave and strong!',
        '🌟 I can handle this!',
        '❤️ I am loved and supported!',
        '🦸 I am my own superhero!',
        '🌈 I choose to be positive!',
        '✨ I am ready for my adventure!'
    ];

    const randomAffirmation = affirmations[Math.floor(Math.random() * affirmations.length)];

    alert(`Repeat this power phrase out loud:

${randomAffirmation}

Say it three times with confidence!
You've got this! 🎉`);
}

function alertParent() {
    const user = getCurrentUser();
    const name = user ? user.name : 'Your child';

    alert(`📧 Alert Sent!

A notification has been sent to your parent/guardian letting them know you'd like to talk.

${name}, remember:
• Your feelings are important
• It's brave to ask for help
• Adults are here to support you
• You're not alone

Someone will come talk with you soon. 💙`);

    // In a real app, this would send an actual notification
    console.log('Parent alert triggered for:', name);
}

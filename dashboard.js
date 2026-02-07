// Parent & Doctor Dashboard Logic
let currentPatient = null;

document.addEventListener('DOMContentLoaded', async function() {
    loadPatientData();
    initializeCharts();

    // Generate AI insights if available
    if (typeof CONFIG !== 'undefined' && CONFIG.USE_AI_INSIGHTS && typeof openAIService !== 'undefined') {
        await generateAIInsights();
    }
});

async function generateAIInsights() {
    try {
        const storage = JSON.parse(localStorage.getItem('surgeryHeroData'));
        const patientData = {
            age: currentPatient?.age || '8',
            surgeryType: currentPatient?.surgeryType || 'tonsil',
            moodHistory: storage?.moodHistory || [],
            engagement: 90,
            daysUntilSurgery: 5
        };

        const insights = await openAIService.generateDashboardInsights(patientData);

        if (insights && insights.length > 0) {
            updateAIInsightsDisplay(insights);
        }
    } catch (error) {
        console.error('Failed to generate AI insights:', error);
    }
}

function updateAIInsightsDisplay(insights) {
    const insightsList = document.querySelector('.insights-list');
    if (!insightsList) return;

    // Add AI-generated insights
    const aiInsights = insights.map((insight, index) => `
        <div class="insight-item">
            <span class="insight-icon">🤖</span>
            <p><strong>AI Insight:</strong> ${insight.trim()}</p>
        </div>
    `).join('');

    insightsList.innerHTML = aiInsights + insightsList.innerHTML;
}

function loadPatientData() {
    const storage = JSON.parse(localStorage.getItem('surgeryHeroData'));
    currentPatient = storage?.currentUser || createDemoPatient();

    updateDashboard();
}

function createDemoPatient() {
    return {
        name: 'Alex',
        age: '8',
        surgeryType: 'tonsil',
        theme: 'space',
        startDate: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString()
    };
}

function updateDashboard() {
    // Calculate readiness score
    const readiness = calculateReadinessScore();
    updateReadinessDisplay(readiness);

    // Update activity stats
    updateActivityStats();

    // Update concerns
    analyzeConcerns();
}

function calculateReadinessScore() {
    const storage = JSON.parse(localStorage.getItem('surgeryHeroData'));
    const moodHistory = storage?.moodHistory || [];
    const gameProgress = storage?.gameProgress || {};
    const storyProgress = storage?.storyProgress || {};

    // Knowledge score (based on story completion)
    let knowledgeScore = 80; // Default demo value

    // Emotional score (based on mood trends)
    let emotionalScore = 65;
    if (moodHistory.length > 0) {
        const recentMoods = moodHistory.slice(-7);
        const positiveCount = recentMoods.filter(m =>
            ['happy', 'calm', 'curious'].includes(m.mood)
        ).length;
        emotionalScore = Math.min(100, (positiveCount / recentMoods.length) * 100);
    }

    // Engagement score (based on activity)
    let engagementScore = 90; // Default demo value

    // Overall readiness
    const overall = Math.round(
        (knowledgeScore * 0.4) + (emotionalScore * 0.4) + (engagementScore * 0.2)
    );

    return {
        overall,
        knowledge: knowledgeScore,
        emotional: emotionalScore,
        engagement: engagementScore
    };
}

function updateReadinessDisplay(scores) {
    // Update overall score
    document.getElementById('readinessScore').textContent = scores.overall;

    // Update circle progress
    const circle = document.getElementById('readinessCircle');
    const circumference = 2 * Math.PI * 80;
    const offset = circumference - (scores.overall / 100) * circumference;
    circle.style.strokeDashoffset = offset;

    // Update color based on score
    let color = '#4CAF50'; // Green
    if (scores.overall < 50) color = '#F44336'; // Red
    else if (scores.overall < 70) color = '#FFC107'; // Yellow

    circle.style.stroke = color;
    document.querySelector('.meter-score').style.color = color;

    // Update breakdown
    const breakdownItems = document.querySelectorAll('.breakdown-item');
    breakdownItems[0].querySelector('.mini-bar-fill').style.width = scores.knowledge + '%';
    breakdownItems[0].querySelector('span:last-child').textContent = scores.knowledge + '%';

    breakdownItems[1].querySelector('.mini-bar-fill').style.width = scores.emotional + '%';
    breakdownItems[1].querySelector('span:last-child').textContent = scores.emotional + '%';

    breakdownItems[2].querySelector('.mini-bar-fill').style.width = scores.engagement + '%';
    breakdownItems[2].querySelector('span:last-child').textContent = scores.engagement + '%';
}

function updateActivityStats() {
    const storage = JSON.parse(localStorage.getItem('surgeryHeroData'));

    // Default demo values
    const stats = {
        chaptersCompleted: storage?.storyProgress?.currentChapter || 12,
        gamesPlayed: storage?.gameProgress?.totalGames || 24,
        moodCheckins: storage?.moodHistory?.length || 18,
        totalHours: 3.5
    };

    // Update UI
    document.querySelectorAll('.stat-value')[0].textContent = stats.chaptersCompleted;
    document.querySelectorAll('.stat-value')[1].textContent = stats.gamesPlayed;
    document.querySelectorAll('.stat-value')[2].textContent = stats.moodCheckins;
    document.querySelectorAll('.stat-value')[3].textContent = stats.totalHours;
}

function analyzeConcerns() {
    const storage = JSON.parse(localStorage.getItem('surgeryHeroData'));
    const moodHistory = storage?.moodHistory || [];

    // Analyze worries from mood tracking
    const allWorries = moodHistory.flatMap(m => m.worries || []);
    const worryCount = {};

    allWorries.forEach(worry => {
        worryCount[worry] = (worryCount[worry] || 0) + 1;
    });

    // Find top concerns
    const topConcerns = Object.entries(worryCount)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 3);

    console.log('Top concerns:', topConcerns);
}

function initializeCharts() {
    drawAnxietyChart();
}

function drawAnxietyChart() {
    const canvas = document.getElementById('anxietyChart');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');

    // Sample data for demo
    const days = ['Day 1', 'Day 2', 'Day 3', 'Day 4', 'Day 5', 'Day 6', 'Day 7'];
    const anxietyLevels = [7, 6.5, 6, 5.5, 6.5, 5, 4.5]; // Scale of 1-10

    const padding = 40;
    const chartWidth = canvas.width - padding * 2;
    const chartHeight = canvas.height - padding * 2;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw axes
    ctx.strokeStyle = '#ccc';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(padding, padding);
    ctx.lineTo(padding, canvas.height - padding);
    ctx.lineTo(canvas.width - padding, canvas.height - padding);
    ctx.stroke();

    // Draw grid lines
    ctx.strokeStyle = '#f0f0f0';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 10; i++) {
        const y = canvas.height - padding - (i / 10) * chartHeight;
        ctx.beginPath();
        ctx.moveTo(padding, y);
        ctx.lineTo(canvas.width - padding, y);
        ctx.stroke();
    }

    // Draw line
    ctx.strokeStyle = '#FF6B9D';
    ctx.lineWidth = 3;
    ctx.beginPath();

    anxietyLevels.forEach((level, index) => {
        const x = padding + (chartWidth / (anxietyLevels.length - 1)) * index;
        const y = canvas.height - padding - (level / 10) * chartHeight;

        if (index === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    });

    ctx.stroke();

    // Draw points
    anxietyLevels.forEach((level, index) => {
        const x = padding + (chartWidth / (anxietyLevels.length - 1)) * index;
        const y = canvas.height - padding - (level / 10) * chartHeight;

        ctx.fillStyle = '#FF6B9D';
        ctx.beginPath();
        ctx.arc(x, y, 5, 0, Math.PI * 2);
        ctx.fill();

        // Draw point border
        ctx.strokeStyle = 'white';
        ctx.lineWidth = 2;
        ctx.stroke();
    });

    // Draw labels
    ctx.fillStyle = '#666';
    ctx.font = '12px Arial';
    ctx.textAlign = 'center';

    // Y-axis labels
    ctx.textAlign = 'right';
    for (let i = 0; i <= 10; i += 2) {
        const y = canvas.height - padding - (i / 10) * chartHeight;
        ctx.fillText(i.toString(), padding - 10, y + 4);
    }

    // X-axis labels
    ctx.textAlign = 'center';
    days.forEach((day, index) => {
        const x = padding + (chartWidth / (days.length - 1)) * index;
        ctx.fillText(day, x, canvas.height - padding + 25);
    });

    // Y-axis title
    ctx.save();
    ctx.translate(15, canvas.height / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.textAlign = 'center';
    ctx.fillText('Anxiety Level', 0, 0);
    ctx.restore();
}

function showRecommendation(concernType) {
    const recommendations = {
        needles: `
🎯 Recommendations for Needle Anxiety:

1. Practice the IV Placement game in the Hospital Helper section
2. Use numbing cream before IV insertion (discuss with medical team)
3. Bring a comfort item to hold during the procedure
4. Practice deep breathing exercises beforehand
5. Consider having child life specialist present during IV placement

📚 Resources:
• "Understanding IVs" video tutorial
• Guided breathing exercise for needle procedures
• Parent guide: Supporting your child with needle fears
        `,
        separation: `
🎯 Recommendations for Separation Concern:

1. Explain the pre-op and post-op process clearly
2. Provide a comfort item (stuffed animal, blanket)
3. Establish a reunion plan and communicate it
4. Practice short separations at home
5. Consider allowing parents to stay until anesthesia induction

📚 Resources:
• "You're Not Alone" story module
• Parent presence policy information
• Post-op reunion preparation guide
        `
    };

    alert(recommendations[concernType] || 'Recommendation details coming soon!');
}

function generateReport() {
    alert(`📊 Generating Detailed Report...

This report would include:
• Comprehensive readiness assessment
• Detailed anxiety trends analysis
• Knowledge gaps requiring attention
• Recommended interventions
• Timeline and progress tracking
• Comparative benchmarks

In a full implementation, this would generate a downloadable PDF report for the medical team.`);
}

function exportReport(type) {
    switch(type) {
        case 'pdf':
            alert('📄 Generating PDF report...\n\nThis would create a comprehensive PDF with all patient data, charts, and recommendations.');
            break;

        case 'share':
            alert('📧 Email feature\n\nIn a full implementation, this would allow you to securely share the patient\'s preparation data with the medical team.');
            break;

        case 'print':
            alert('🖨️ Print feature\n\nThis would format the dashboard for printing.');
            window.print();
            break;
    }
}

// Make functions globally available
window.showRecommendation = showRecommendation;
window.generateReport = generateReport;
window.exportReport = exportReport;
window.loadPatientData = loadPatientData;

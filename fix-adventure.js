// QUICK FIX - Replace entire adventure initialization

document.addEventListener('DOMContentLoaded', function() {
    console.log('ADVENTURE STARTING');
    
    const user = getCurrentUser();
    
    if (!user) {
        alert('Please do onboarding first!');
        window.location.href = 'onboarding.html';
        return;
    }
    
    // Set user info
    document.getElementById('avatarName').textContent = user.name;
    document.querySelector('.avatar-image').textContent = getThemeEmoji(user.theme);
    
    // Load and display story
    loadStory(user.theme, user.surgeryType);
    
    if (storyData && storyData.length > 0) {
        displayChapter(0);
    } else {
        storyData = generateGenericStory('tonsil');
        displayChapter(0);
    }
    
    // Navigation
    document.getElementById('nextChapter').addEventListener('click', nextChapter);
    document.getElementById('prevChapter').addEventListener('click', prevChapter);
});

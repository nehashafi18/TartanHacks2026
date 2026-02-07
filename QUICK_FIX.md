# QUICK FIX FOR STORY LOADING

## Problem
Story not loading after onboarding.

## Solution

Add this to the VERY TOP of adventure.js (line 1):

```javascript
console.log('Adventure.js loaded!');
```

Then replace the DOMContentLoaded section with:

```javascript
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM Ready - Starting adventure');

    const user = getCurrentUser();
    console.log('User data:', user);

    if (!user) {
        alert('Please complete onboarding first!');
        window.location.href = 'onboarding.html';
        return;
    }

    // Set avatar
    document.getElementById('avatarName').textContent = user.name;
    document.querySelector('.avatar-image').textContent = getThemeEmoji(user.theme);

    // Load story (sync function)
    loadStory(user.theme, user.surgeryType);
    console.log('Story loaded:', storyData ? 'YES' : 'NO');

    // Display first chapter
    if (storyData && storyData.length > 0) {
        console.log('Displaying chapter 0');
        displayChapter(0);
    } else {
        console.error('NO STORY! Using generic');
        storyData = generateGenericStory('tonsil');
        displayChapter(0);
    }

    // Set up navigation buttons
    document.getElementById('nextChapter').addEventListener('click', nextChapter);
    document.getElementById('prevChapter').addEventListener('click', prevChapter);

    // Emoji trackers
    document.querySelectorAll('.emoji-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            trackMood(this.dataset.feeling, 5, []);
            this.style.transform = 'scale(1.3)';
            setTimeout(() => this.style.transform = 'scale(1)', 300);
        });
    });
});
```

## Test
1. Open browser console (F12)
2. Go through onboarding
3. Look for console messages
4. Story should load IMMEDIATELY

## If still broken
Check:
1. Is getCurrentUser() function defined in app.js?
2. Is app.js loaded before adventure.js?
3. Does localStorage have data?
   - Open console
   - Type: `localStorage.getItem('surgeryHeroData')`
   - Should show JSON data

// Adventure Story Logic
let currentChapter = 0;
let storyData = null;
let unlockedSkills = [];

// Story templates by theme and surgery type
const storyTemplates = {
    space: {
        tonsil: [
            {
                title: "Mission Briefing: Space Station Health",
                text: "Welcome, Space Explorer! You've been chosen for a special mission to the Medical Bay of the Intergalactic Space Station. Your tonsils need a quick upgrade to make you even stronger for future space adventures!",
                image: "🚀",
                learning: "Understanding what tonsils do"
            },
            {
                title: "Meeting Your Crew",
                text: "Every great space mission needs a crew! You'll meet Dr. Nova (your surgeon - the mission commander), Nurse Stella (your care specialist), and Anesthesiologist Cosmo (who helps you sleep peacefully during the mission). They're all experts in space medical procedures!",
                image: "👨‍⚕️👩‍⚕️",
                learning: "Who will help you",
                skill: "bravery"
            },
            {
                title: "Pre-Flight Preparations",
                text: "Before any space mission, astronauts prepare carefully. You'll put on a special space suit (hospital gown), get a tracking device (IV) that sends healing energy, and practice your breathing exercises. The night before, you won't eat or drink - just like astronauts before launch!",
                image: "🧑‍🚀",
                learning: "What happens before surgery",
                choices: [
                    "I want to know more about the 'tracking device'",
                    "Tell me about the breathing exercises"
                ]
            },
            {
                title: "Launch Sequence: The Sleepy Gas",
                text: "When it's time for your mission, you'll breathe special air through a mask - it smells a bit funny, like space fuel! This 'sleepy gas' helps you drift off into a peaceful space dream. You might count down from 10, but you usually don't make it past 5! When you wake up, the mission will be complete!",
                image: "😴",
                learning: "How anesthesia works",
                skill: "calm"
            },
            {
                title: "Recovery Bay: Your Space Station Room",
                text: "After your mission, you'll wake up in the Recovery Bay. Your throat might feel like you swallowed a tiny asteroid (a bit scratchy and sore), but your crew will give you special ice pops and cold drinks to help. You'll be a real space hero!",
                image: "🏥",
                learning: "What recovery is like",
                skill: "healing"
            }
        ],
        default: [
            {
                title: "Welcome, Space Explorer!",
                text: "Greetings, brave astronaut! You're about to embark on an important mission to the Medical Bay Space Station. This adventure will make you stronger and ready for even greater journeys ahead!",
                image: "🚀",
                learning: "Your medical journey begins"
            }
        ]
    },
    superhero: {
        tonsil: [
            {
                title: "Hero Training: Power Upgrade Mission",
                text: "Attention, Superhero! It's time for a power upgrade at the Hero Medical Center. Your tonsils are getting a special enhancement that will make you even more powerful. Every hero goes through upgrades - even Superman and Wonder Woman!",
                image: "🦸",
                learning: "Understanding your surgery"
            },
            {
                title: "Meeting Your Support Team",
                text: "Every superhero has a team! Meet Dr. Hero (your lead surgeon), Nurse Power (your sidekick), and the Sleep Master (anesthesiologist). They have super-skills to help heroes like you get stronger!",
                image: "👨‍⚕️",
                learning: "Your medical team",
                skill: "bravery"
            },
            {
                title: "Power-Up Preparation Protocol",
                text: "Before your upgrade, you'll change into your hero suit (hospital gown) and get your power lines connected (IV). You'll also learn special breathing powers that all heroes use to stay calm and focused!",
                image: "💪",
                learning: "Surgery preparation",
                skill: "calm"
            },
            {
                title: "The Sleep Chamber",
                text: "You'll enter the Sleep Chamber and breathe special power-nap air through a mask. It works super fast - faster than The Flash! You'll fall into a peaceful hero sleep, and when you wake up, your upgrade will be complete!",
                image: "😴",
                learning: "Anesthesia process"
            },
            {
                title: "Recovery Headquarters",
                text: "After your power-up, you'll rest at Recovery Headquarters. Your throat might feel sore (that means the upgrade is working!), but you'll get special healing treats like popsicles and your favorite drinks. You're officially a stronger hero now!",
                image: "🏆",
                learning: "Recovery process",
                skill: "healing"
            }
        ]
    },
    ocean: {
        tonsil: [
            {
                title: "Dive Into Your Ocean Adventure",
                text: "Ahoy, Ocean Explorer! You're going on an underwater expedition to the Coral Reef Medical Center. Your tonsils need a little repair, just like fixing a submarine before a deep-sea dive. This will help you explore even deeper oceans in the future!",
                image: "🌊",
                learning: "What surgery means"
            },
            {
                title: "Your Diving Crew",
                text: "Meet your diving team: Captain Doctor (your surgeon), Dolphin Nurse (your helper), and the Dream Fish (anesthesiologist who helps you sleep). They're experts in underwater medical missions!",
                image: "🐬",
                learning: "Medical team roles",
                skill: "bravery"
            },
            {
                title: "Preparing Your Submarine",
                text: "Before diving, you'll put on your diving suit (hospital gown) and connect your oxygen lines (IV). You'll also practice special bubble breathing - slow and steady, just like underwater explorers!",
                image: "🤿",
                learning: "Pre-surgery steps",
                skill: "calm"
            },
            {
                title: "The Deep Sleep Dive",
                text: "You'll breathe special sleepy bubbles through a mask. They smell a bit funny, like sea kelp, but they help you drift into a peaceful ocean dream. When you wake up, you'll be in the recovery lagoon!",
                image: "💤",
                learning: "How anesthesia works"
            },
            {
                title: "The Recovery Lagoon",
                text: "After your dive, you'll rest in a calm lagoon (recovery room). Your throat might feel like you swallowed some seawater (a bit scratchy), but you'll get ocean-cool popsicles and drinks to help you heal like a true ocean hero!",
                image: "🏖️",
                learning: "Recovery experience",
                skill: "healing"
            }
        ]
    }
};

// Initialize adventure
document.addEventListener('DOMContentLoaded', function() {
    const user = getCurrentUser();

    if (!user) {
        window.location.href = 'onboarding.html';
        return;
    }

    // Set avatar
    document.getElementById('avatarName').textContent = user.name;
    document.querySelector('.avatar-image').textContent = getThemeEmoji(user.theme);

    // Load story data (sync now)
    loadStory(user.theme, user.surgeryType);

    // Display first chapter
    if (storyData) {
        displayChapter(0);
    } else {
        alert('Story failed to load. Please refresh.');
    }

    // Set up navigation
    document.getElementById('nextChapter').addEventListener('click', nextChapter);
    document.getElementById('prevChapter').addEventListener('click', prevChapter);

    // Emoji feeling tracker
    const emojiBtns = document.querySelectorAll('.emoji-btn');
    emojiBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const feeling = this.dataset.feeling;
            trackMood(feeling, 5, []);

            // Visual feedback
            this.style.transform = 'scale(1.3)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 300);
        });
    });
});

function loadStory(theme, surgeryType) {
    console.log('Loading story:', theme, surgeryType);

    // Use templates (AI disabled)
    if (storyTemplates[theme] && storyTemplates[theme][surgeryType]) {
        storyData = storyTemplates[theme][surgeryType];
    } else if (storyTemplates[theme] && storyTemplates[theme].default) {
        storyData = storyTemplates[theme].default;
    } else {
        storyData = generateGenericStory(surgeryType);
    }

    console.log('Story loaded:', storyData ? storyData.length + ' chapters' : 'FAILED');
    return storyData;
}

async function generateAIStory(userData) {
    const chapters = [];

    // Generate 5 chapters
    for (let i = 0; i < 5; i++) {
        try {
            const chapter = await openAIService.generateStory(userData, i);
            if (chapter) {
                chapters.push(chapter);
            } else {
                // If one chapter fails, return null to use templates
                return null;
            }
        } catch (error) {
            console.error(`Failed to generate chapter ${i}:`, error);
            return null;
        }
    }

    return chapters;
}

function showLoadingState() {
    const storyText = document.getElementById('storyText');
    if (storyText) {
        storyText.innerHTML = `
            <div style="text-align: center; padding: 40px;">
                <div style="font-size: 3rem; animation: spin 2s linear infinite;">🌟</div>
                <p style="margin-top: 20px;">Creating your personalized AI-powered adventure...</p>
                <p style="font-size: 0.9rem; color: #666;">This may take a moment...</p>
            </div>
        `;
    }
}

function hideLoadingState() {
    // Loading will be replaced by actual story content
}

function generateGenericStory(surgeryType) {
    return [
        {
            title: "Your Medical Journey Begins",
            text: `Welcome, brave explorer! You're about to go on an important journey to help your body feel better. This is a ${getSurgeryName(surgeryType)}, and you'll have a great team helping you every step of the way.`,
            image: "🌟",
            learning: "Understanding your procedure"
        },
        {
            title: "Meeting Your Care Team",
            text: "You'll meet wonderful people who are experts at helping kids: your doctor (who leads the team), nurses (who take care of you), and an anesthesiologist (who helps you sleep peacefully during the procedure).",
            image: "👨‍⚕️👩‍⚕️",
            learning: "Your medical team",
            skill: "bravery"
        },
        {
            title: "Getting Ready",
            text: "Before your procedure, you'll change into a comfortable gown, and the nurses will make sure you're ready. They might put a small tube (IV) in your arm to give you medicine and fluids. It might pinch for just a second, but it helps you stay healthy!",
            image: "🏥",
            learning: "Pre-procedure preparation",
            skill: "calm"
        },
        {
            title: "Sleep Time",
            text: "When it's time, you'll breathe special air through a mask that helps you fall asleep quickly and peacefully. You might count backwards from 10, but you usually fall asleep before you get to 5! While you're asleep, you won't feel anything.",
            image: "😴",
            learning: "Anesthesia",
            skill: "calm"
        },
        {
            title: "Waking Up & Going Home",
            text: "When you wake up, the procedure will be all done! You might feel a bit sleepy or sore, but your family will be there, and the nurses will help you feel better. Soon you'll go home to rest and heal like a champion!",
            image: "🏠",
            learning: "Recovery",
            skill: "healing"
        }
    ];
}

function displayChapter(index) {
    if (!storyData || index < 0 || index >= storyData.length) return;

    const chapter = storyData[index];
    currentChapter = index;

    // Update UI
    document.getElementById('chapterTitle').textContent = chapter.title;
    document.getElementById('storyText').textContent = chapter.text;
    document.getElementById('storyImage').textContent = chapter.image;
    document.getElementById('adventureProgress').textContent = `Chapter ${index + 1}/${storyData.length}`;

    // Update progress bar
    const progress = ((index + 1) / storyData.length) * 100;
    document.getElementById('questProgress').style.width = progress + '%';

    let progressText = '';
    if (progress < 25) progressText = 'Just starting!';
    else if (progress < 50) progressText = 'Making progress!';
    else if (progress < 75) progressText = 'More than halfway!';
    else if (progress < 100) progressText = 'Almost there!';
    else progressText = 'Adventure complete! 🎉';

    document.getElementById('progressText').textContent = progressText;

    // Add learning point
    if (chapter.learning) {
        const learningList = document.getElementById('learningList');
        const newItem = document.createElement('li');
        newItem.textContent = '✓ ' + chapter.learning;
        learningList.appendChild(newItem);
    }

    // Unlock skill
    if (chapter.skill && !unlockedSkills.includes(chapter.skill)) {
        unlockSkill(chapter.skill);
        unlockedSkills.push(chapter.skill);
    }

    // Handle choices
    const choicesDiv = document.getElementById('storyChoices');
    choicesDiv.innerHTML = '';

    if (chapter.choices) {
        chapter.choices.forEach((choice, i) => {
            const btn = document.createElement('button');
            btn.className = 'choice-btn';
            btn.textContent = choice;
            btn.onclick = () => handleChoice(i);
            choicesDiv.appendChild(btn);
        });
    }

    // Update navigation
    document.getElementById('prevChapter').style.display = index > 0 ? 'inline-block' : 'none';
    document.getElementById('nextChapter').textContent = index < storyData.length - 1 ? 'Continue →' : '🎉 Complete Adventure!';
}

function unlockSkill(skill) {
    const skillsMap = {
        'bravery': '💪 Bravery Power',
        'calm': '🧘 Calm Breathing',
        'focus': '🎯 Focus Mode',
        'healing': '❤️ Healing Energy'
    };

    const skillsList = document.getElementById('skillsList');
    const badges = skillsList.querySelectorAll('.skill-badge');

    badges.forEach(badge => {
        if (badge.textContent === skillsMap[skill]) {
            badge.classList.remove('locked');

            // Animate
            badge.style.animation = 'none';
            setTimeout(() => {
                badge.style.animation = 'fadeIn 0.5s';
            }, 10);
        }
    });
}

function nextChapter() {
    if (currentChapter < storyData.length - 1) {
        displayChapter(currentChapter + 1);
    } else {
        // Adventure complete!
        completeAdventure();
    }
}

function prevChapter() {
    if (currentChapter > 0) {
        displayChapter(currentChapter - 1);
    }
}

function handleChoice(choiceIndex) {
    // Handle interactive choice
    // For now, just continue to next chapter
    setTimeout(() => {
        nextChapter();
    }, 500);
}

function completeAdventure() {
    document.getElementById('storyText').innerHTML = `
        <div style="text-align: center; padding: 40px;">
            <h2 style="font-size: 2.5rem; color: var(--success-color);">🎉 Adventure Complete! 🎉</h2>
            <p style="font-size: 1.3rem; margin: 20px 0;">
                You've learned everything you need to know about your medical journey!
                You're ready and prepared like a true hero!
            </p>
            <div style="margin: 30px 0;">
                <div style="font-size: 3rem;">⭐⭐⭐⭐⭐</div>
                <p style="font-weight: 600; color: var(--primary-color); font-size: 1.2rem;">
                    You've unlocked all skills and knowledge!
                </p>
            </div>
            <p style="font-size: 1.1rem; color: #7F8C8D; margin-top: 20px;">
                Taking you to share how you feel...
            </p>
        </div>
    `;

    document.getElementById('nextChapter').style.display = 'none';

    // Redirect to post-game feelings after 2 seconds
    setTimeout(() => {
        window.location.href = 'post-game-feelings.html';
    }, 2000);
}

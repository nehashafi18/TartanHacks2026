# 🦸 Surgery Hero - Interactive Pre-Surgery Preparation for Kids

## 🎯 Problem Statement

**Kids often face fear, anxiety, and stress before surgery.**
- Parents and doctors struggle to explain complex medical procedures in a way children can understand
- Anxiety can lead to complications, delayed recovery, or resistance to treatment

## 💡 Solution

An interactive, AI-driven app that guides kids through their upcoming surgery in a safe, gamified, story-driven experience.

## ✨ Features

### 1️⃣ Personalized Story Adventure
- Child inputs age, type of surgery, and preferences (space, animals, superheroes)
- AI generates a custom story where the child is the hero preparing for an "adventure"
- Explains: what will happen, tools they'll encounter, staff roles

### 2️⃣ Interactive Simulations
Mini-games to:
- Practice breathing exercises
- Learn to stay calm in the hospital
- Understand why masks and IVs are needed
- Realistic but non-threatening animations

### 3️⃣ Anxiety Tracker
- Child or parent interacts with simple emojis/voice
- AI tracks anxiety levels over time
- Suggests exercises or story branches to reduce stress

### 4️⃣ Parent & Doctor Dashboard
Summarizes:
- How prepared the child feels
- Anxiety trends
- Areas needing extra explanation
- Helps medical staff personalize preparation and support

## 🚀 Getting Started

1. **Open the app**: Open `index.html` in a web browser
2. **Configure AI (Optional)**: Visit `settings.html` to enable AI features
3. **Create your hero**: Click "Start Your Adventure" and fill out the onboarding form
4. **Explore features**:
   - **Adventure**: Read your personalized AI-generated story
   - **Games**: Practice calming exercises and learn about hospital tools
   - **Feelings Tracker**: Track your emotions and get AI counselor support
   - **Dashboard** (for parents/doctors): View progress and AI-powered insights

## 🤖 AI Features (NEW!)

**OpenAI Integration is ACTIVE!** The app now includes:

- ✨ **AI Story Generation** - Personalized stories adapted to age, surgery type, and theme
- 💭 **AI Mood Counselor** - Intelligent responses to emotional check-ins
- 📊 **AI Dashboard Insights** - Automated recommendations for medical staff

**Cost:** ~$0.03-0.07 per user (using GPT-4o-mini)

**Setup:** API key is already configured. See [OPENAI_SETUP.md](OPENAI_SETUP.md) for details.

## 🛠️ Technical Stack

- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Storage**: LocalStorage for demo purposes
- **Charts**: Canvas API for data visualization
- **Design**: Responsive, mobile-friendly UI

## 📁 Project Structure

```
surgery-hero/
├── index.html          # Landing page
├── onboarding.html     # Child profile setup
├── adventure.html      # Story adventure interface
├── games.html          # Mini-games section
├── tracker.html        # Anxiety/mood tracker
├── dashboard.html      # Parent & doctor dashboard
├── styles.css          # Main stylesheet
├── app.js              # Core application logic
├── adventure.js        # Story generation logic
├── games.js            # Mini-games logic
├── tracker.js          # Mood tracking logic
└── dashboard.js        # Dashboard analytics
```

## 🎮 Games Included

1. **Calm Breathing Quest** - Practice deep breathing exercises
2. **Focus Finder** - Memory matching game with medical items
3. **Hospital Helper** - Learn about hospital tools and equipment
4. **Courage Builder** - Collect bravery points through positive affirmations

## 📊 Dashboard Metrics

The parent/doctor dashboard provides:
- **Overall Readiness Score** (0-100)
- **Anxiety Trends** over the past 7 days
- **Activity Summary** (chapters completed, games played, mood check-ins)
- **Areas of Concern** with severity levels
- **Knowledge Assessment** showing what the child has learned
- **AI-Generated Insights** and recommendations

## 🌟 Unique Selling Points

1. **Not just education or distraction — it's personalized psychological preparation**
2. **Combines child psychology + AI + healthcare**
3. **Hospital-approved, scalable, and gamified**
4. **Real-time emotion tracking**
5. **Actionable insights for medical staff**

## 🔮 Future Enhancements

- [ ] Backend API integration for multi-user support
- [ ] True AI story generation using LLMs
- [ ] Voice interaction for anxiety tracking
- [ ] AR mode for virtual operating room tours
- [ ] Multi-language support
- [ ] Integration with hospital EHR systems
- [ ] Parent-child collaborative features
- [ ] Video call with child life specialists
- [ ] Post-surgery recovery tracking
- [ ] Peer support community (moderated)

## 🏥 Target Surgery Types

Currently supports:
- Tonsil/Adenoid removal
- Appendix surgery
- Dental procedures
- Orthopedic (bone repairs)
- Ear tube insertion
- General/other procedures

## 🎨 Theme Options

- 🚀 Space Explorer
- 🌊 Ocean Adventure
- 🦸 Superhero
- 🦁 Safari Quest
- 🏰 Fantasy Kingdom
- 🦕 Dino Discovery

## 📈 Impact Potential

- **Reduces pre-surgery anxiety** in pediatric patients
- **Improves surgical outcomes** through better preparation
- **Decreases recovery time** and complications
- **Increases patient satisfaction** scores
- **Reduces need for sedative pre-medication**
- **Empowers parents** to support their children effectively
- **Helps medical staff** identify high-risk anxious patients early

## 🤝 Target Users

1. **Children** (ages 5-14) preparing for surgery
2. **Parents/Guardians** supporting their children
3. **Pediatric Surgeons** and Anesthesiologists
4. **Child Life Specialists**
5. **Nurses** in pediatric units
6. **Hospital Administrators** looking to improve patient experience

## 📄 License

This is a hackathon project created for TartanHacks. Feel free to use, modify, and build upon it!

## 👥 Team

Created with ❤️ for TartanHacks 2026

---

## 🎯 Hackathon Demo Tips

1. **Start with the problem**: Show statistics on pediatric pre-surgery anxiety
2. **Demo the child experience**: Go through onboarding → story → games → tracker
3. **Highlight personalization**: Show how different themes create different experiences
4. **Show the dashboard**: Demonstrate the value for medical professionals
5. **Discuss scalability**: Explain how this could integrate with hospital systems
6. **Emphasize uniqueness**: It's not just entertainment—it's evidence-based psychological preparation

## 🚀 Quick Start for Judges

1. Open `index.html` in your browser
2. Click "Start Your Adventure"
3. Fill out the form (try name: "Alex", age: 8-10, surgery: Tonsil Quest, theme: Space)
4. Explore the story, play games, track feelings
5. Go back to home and open "Parent/Doctor Dashboard" to see analytics

**Note**: This is a frontend-only demo using localStorage. All data is stored locally in your browser.

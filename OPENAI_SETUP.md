# 🤖 OpenAI Integration - Setup Guide

## ✅ Your API Key is Configured!

The app is ready to use AI features with your OpenAI API key.

---

## 🎯 3 AI-Powered Features

### 1. **Dynamic Story Generation**
Generates personalized 5-chapter stories based on:
- Child's age, surgery type, theme, and mood
- Adapts language complexity automatically
- Maintains theme consistency throughout

### 2. **Intelligent Mood Analysis**
- Provides supportive, counselor-style responses
- Analyzes worry patterns
- Suggests age-appropriate coping strategies

### 3. **Smart Dashboard Insights**
- Generates actionable recommendations for medical staff
- Identifies intervention opportunities
- Predicts readiness based on engagement data

---

## 🚀 Quick Test

1. Open `index.html` in browser
2. Start onboarding (name: Alex, age: 8-10, surgery: Tonsil, theme: Space)
3. Watch AI generate personalized story (takes 10-15 seconds)
4. Go to Feelings Tracker → report "Scared" (intensity 8) → get AI response
5. Go to Dashboard → see AI-generated insights

---

## 💰 Costs

**Model:** GPT-4o-mini
**Cost per user:** ~$0.03-0.07
**$10 credit =** ~150-300 complete user sessions

---

## ⚙️ Toggle AI Features

Edit `config.js`:
```javascript
USE_AI_STORIES: true,    // AI story generation
USE_AI_INSIGHTS: true,   // Dashboard AI
USE_AI_RESPONSES: true,  // Mood analysis
```

Or use `settings.html` to configure via UI.

---

## 🛡️ Security Note

**For production:** Move API key to backend proxy!

Never expose API keys in client-side code for production deployments.

---

## 🐛 Troubleshooting

- **Stories not generating?** Check browser console for errors
- **API limit reached?** Reload page (limit: 50 calls/session)
- **Slow generation?** Normal - AI takes 5-15 seconds for stories
- **Errors?** App automatically falls back to template stories

---

## 📚 Resources

- [OpenAI Dashboard](https://platform.openai.com/usage) - View usage
- [API Docs](https://platform.openai.com/docs)
- [Get API Key](https://platform.openai.com/api-keys)

---

**You're all set! Open `index.html` and start testing! 🚀**

// OpenAI API Service
class OpenAIService {
    constructor() {
        this.apiKey = getApiKey();
        this.baseUrl = CONFIG.API_BASE_URL;
        this.model = CONFIG.MODEL;
        this.callCount = 0;
        this.maxCalls = CONFIG.MAX_API_CALLS_PER_SESSION;
    }

    async callOpenAI(messages, options = {}) {
        // Check rate limit
        if (this.callCount >= this.maxCalls) {
            console.warn('API call limit reached for this session');
            throw new Error('API_LIMIT_REACHED');
        }

        // Check if API key is set
        if (!this.apiKey || this.apiKey === 'YOUR_OPENAI_API_KEY_HERE') {
            console.warn('OpenAI API key not configured');
            throw new Error('API_KEY_NOT_CONFIGURED');
        }

        try {
            const response = await fetch(`${this.baseUrl}/chat/completions`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${this.apiKey}`
                },
                body: JSON.stringify({
                    model: this.model,
                    messages: messages,
                    temperature: options.temperature || 0.7,
                    max_tokens: options.max_tokens || 1000,
                    ...options
                })
            });

            if (!response.ok) {
                const error = await response.json();
                throw new Error(`API Error: ${error.error?.message || 'Unknown error'}`);
            }

            this.callCount++;
            const data = await response.json();
            return data.choices[0].message.content;

        } catch (error) {
            console.error('OpenAI API Error:', error);
            throw error;
        }
    }

    async generateStory(userData, chapterNumber) {
        const prompt = this.buildStoryPrompt(userData, chapterNumber);

        try {
            const response = await this.callOpenAI([
                {
                    role: 'system',
                    content: 'You are a pediatric child life specialist creating engaging, age-appropriate stories to help children prepare for surgery. Your stories should be warm, reassuring, and educational while addressing common fears.'
                },
                {
                    role: 'user',
                    content: prompt
                }
            ], {
                temperature: 0.8,
                max_tokens: 800
            });

            return this.parseStoryResponse(response);

        } catch (error) {
            console.error('Story generation error:', error);
            if (CONFIG.FALLBACK_TO_TEMPLATES) {
                return null; // Will fallback to templates
            }
            throw error;
        }
    }

    buildStoryPrompt(userData, chapterNumber) {
        const chapterTopics = [
            'Introduction to the medical journey and what surgery means',
            'Meeting the medical team (doctor, nurse, anesthetist) and their roles',
            'Pre-surgery preparation (fasting, hospital gown, IV placement)',
            'The anesthesia process and what happens during surgery',
            'Recovery and going home - what to expect'
        ];

        return `Create an engaging story chapter for ${userData.name}, a ${this.getAgeText(userData.age)} child preparing for ${this.getSurgeryText(userData.surgeryType)}.

THEME: ${this.getThemeDescription(userData.theme)}
CHAPTER ${chapterNumber + 1} TOPIC: ${chapterTopics[chapterNumber] || 'Continuing the journey'}
CURRENT MOOD: ${userData.initialMood || 'curious'}

REQUIREMENTS:
- Write in second person ("You are...")
- Use the ${userData.theme} theme consistently (e.g., medical staff as space crew, hospital as space station)
- Age-appropriate vocabulary for ${this.getAgeText(userData.age)} children
- Address common fears: pain, separation from parents, the unknown
- Be reassuring and empowering
- Include specific details about ${this.getSurgeryText(userData.surgeryType)}
- Length: 150-200 words

FORMAT YOUR RESPONSE AS JSON:
{
    "title": "Chapter title",
    "text": "The story text",
    "image": "Single emoji that represents this chapter",
    "learning": "One-sentence summary of what the child learned",
    "skill": "One of: bravery, calm, focus, healing (or null)"
}`;
    }

    getAgeText(age) {
        if (age <= 7) return '5-7 year old';
        if (age <= 10) return '8-10 year old';
        if (age <= 13) return '11-13 year old';
        return '14+ year old';
    }

    getSurgeryText(type) {
        const surgeries = {
            tonsil: 'tonsil and adenoid removal',
            appendix: 'appendix surgery',
            dental: 'dental procedure',
            orthopedic: 'bone repair surgery',
            ear: 'ear tube insertion',
            other: 'medical procedure'
        };
        return surgeries[type] || 'surgery';
    }

    getThemeDescription(theme) {
        const themes = {
            space: 'Space exploration - hospital is a space station, doctors are astronauts/commanders',
            ocean: 'Ocean adventure - hospital is underwater base, doctors are marine explorers',
            superhero: 'Superhero training - hospital is hero HQ, surgery is a power upgrade',
            safari: 'Safari expedition - hospital is wildlife research station',
            fantasy: 'Fantasy kingdom - hospital is magical healing castle',
            dinosaur: 'Dinosaur discovery - hospital is prehistoric research center'
        };
        return themes[theme] || theme;
    }

    parseStoryResponse(response) {
        try {
            // Try to extract JSON from the response
            const jsonMatch = response.match(/\{[\s\S]*\}/);
            if (jsonMatch) {
                return JSON.parse(jsonMatch[0]);
            }

            // If no JSON found, create structured response from text
            return {
                title: "Your Adventure Continues",
                text: response,
                image: "🌟",
                learning: "Understanding your medical journey",
                skill: null
            };
        } catch (error) {
            console.error('Error parsing story response:', error);
            return null;
        }
    }

    async analyzeMood(moodData) {
        try {
            const response = await this.callOpenAI([
                {
                    role: 'system',
                    content: 'You are a compassionate pediatric psychologist analyzing a child\'s emotional state before surgery. Provide supportive, age-appropriate insights and recommendations.'
                },
                {
                    role: 'user',
                    content: `A child preparing for surgery reported:
Mood: ${moodData.mood}
Intensity: ${moodData.intensity}/10
Specific worries: ${moodData.worries.join(', ') || 'None specified'}

Provide:
1. A brief, supportive message for the child (2-3 sentences)
2. One specific recommendation for parents/doctors
3. Suggested activities from the app (games, story chapters)

Keep response warm, encouraging, and under 150 words.`
                }
            ], {
                temperature: 0.7,
                max_tokens: 300
            });

            return response;

        } catch (error) {
            console.error('Mood analysis error:', error);
            return null;
        }
    }

    async generateDashboardInsights(patientData) {
        try {
            const response = await this.callOpenAI([
                {
                    role: 'system',
                    content: 'You are a pediatric healthcare data analyst. Provide actionable insights for medical staff based on a child\'s surgery preparation data.'
                },
                {
                    role: 'user',
                    content: `Patient Data:
Age: ${patientData.age}
Surgery: ${patientData.surgeryType}
Days until surgery: ${patientData.daysUntilSurgery || 'Unknown'}
Mood history: ${JSON.stringify(patientData.moodHistory?.slice(-5) || [])}
Engagement: ${patientData.engagement || 'Unknown'}

Provide 3-4 specific, actionable insights for the medical team. Focus on:
- Areas of concern
- Recommended interventions
- Optimal preparation strategies
- Predicted readiness

Keep each insight to 1-2 sentences. Format as a simple list.`
                }
            ], {
                temperature: 0.6,
                max_tokens: 400
            });

            return response.split('\n').filter(line => line.trim());

        } catch (error) {
            console.error('Insights generation error:', error);
            return null;
        }
    }

    async generatePersonalizedResponse(context, question) {
        try {
            const response = await this.callOpenAI([
                {
                    role: 'system',
                    content: 'You are a friendly, knowledgeable pediatric nurse speaking to a child about their upcoming surgery. Be warm, honest, and age-appropriate.'
                },
                {
                    role: 'user',
                    content: `Child's context: ${JSON.stringify(context)}

Child's question or concern: ${question}

Provide a warm, honest, age-appropriate response that addresses their concern while being reassuring. Keep it under 100 words.`
                }
            ], {
                temperature: 0.7,
                max_tokens: 200
            });

            return response;

        } catch (error) {
            console.error('Response generation error:', error);
            return null;
        }
    }
}

// Create singleton instance
const openAIService = new OpenAIService();

// Make available globally
if (typeof window !== 'undefined') {
    window.openAIService = openAIService;
}

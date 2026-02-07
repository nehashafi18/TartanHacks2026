// OpenAI API Configuration
const CONFIG = {
    // For development: Store your OpenAI API key here (NEVER commit to public repos!)
    // For production: Use environment variables and a backend proxy
    OPENAI_API_KEY: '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',

    // API endpoints
    API_BASE_URL: 'https://api.openai.com/v1',

    // Model configuration
    MODEL: 'gpt-4o-mini', // Cost-effective model for hackathon demo

    // Feature flags
    USE_AI_STORIES: false,  // Disabled for speed - use templates
    USE_AI_INSIGHTS: false,  // Disabled for speed
    USE_AI_RESPONSES: false, // Disabled for speed

    // Fallback to templates if API fails
    FALLBACK_TO_TEMPLATES: true,

    // Rate limiting
    MAX_API_CALLS_PER_SESSION: 50
};

// Check if running locally or with proxy
function getApiKey() {
    // Check for environment variable (if using Node.js backend)
    if (typeof process !== 'undefined' && process.env && process.env.OPENAI_API_KEY) {
        return process.env.OPENAI_API_KEY;
    }

    // Check localStorage for development
    const storedKey = localStorage.getItem('openai_api_key');
    if (storedKey) {
        return storedKey;
    }

    // Return config key
    return CONFIG.OPENAI_API_KEY;
}

// Save API key to localStorage (for development only)
function setApiKey(key) {
    localStorage.setItem('openai_api_key', key);
    CONFIG.OPENAI_API_KEY = key;
}

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { CONFIG, getApiKey, setApiKey };
}

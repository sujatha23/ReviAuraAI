/* ==========================================================================
   AURA Configuration & Defaults
   ========================================================================== */

export const CONFIG = {
  APP_NAME: 'ReviAura AI',
  FULL_NAME: 'Adaptive Universal Recovery Assistant',
  VERSION: '1.0.0-H2S',
  CHALLENGE: 'Google Prompt Wars Challenge',

  // LocalStorage Keys
  KEYS: {
    SOBRIETY_START: 'aura_sobriety_start',
    ACTIVE_PERSONA: 'aura_active_persona', // 'individual' | 'caregiver'
    GEMINI_API_KEY: 'aura_gemini_api_key',
    SAVED_PROMPTS: 'aura_saved_prompts',
    JOURNAL_ENTRIES: 'aura_journal_entries',
    CRAVING_LOGS: 'aura_craving_logs',
    CAREGIVER_CONTACTS: 'aura_caregiver_contacts',
    HIGH_CONTRAST: 'aura_high_contrast',
    VOICE_SETTINGS: 'aura_voice_settings'
  },

  // Gemini API Defaults
  // Enter your Gemini API Key via the AI Prompt Engine tab in the app UI
  GEMINI: {
    API_KEY: '',
    DEFAULT_MODEL: 'gemini-1.5-flash',
    FALLBACK_MODEL: 'gemini-1.5-pro',
    API_URL: 'https://generativelanguage.googleapis.com/v1beta/models'
  },

  // Emergency Hotlines
  HOTLINES: [
    { name: '988 Suicide & Crisis Lifeline', number: '988', text: 'Text 988', desc: 'Free, confidential 24/7 support for anyone in suicidal crisis or emotional distress.' },
    { name: 'SAMHSA National Helpline', number: '1-800-662-4357', desc: 'Treatment referral & information service for individuals & families facing mental/substance use disorders.' },
    { name: 'Crisis Text Line', number: 'HOME to 741741', desc: 'Free 24/7 crisis support via text message.' },
    { name: 'Poison Control Hotline', number: '1-800-222-1222', desc: 'Immediate medical direction for accidental exposure or drug overdose.' }
  ]
};

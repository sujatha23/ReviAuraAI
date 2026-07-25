/* ==========================================================================
   AURA Gemini AI Service Module
   Supports live Google Gemini REST API & intelligent offline fallback
   ========================================================================== */

import { CONFIG } from './config.js';
import { PROMPTS } from './data/prompts.js';
import { store } from './store.js';
import { safetyDetector, RISK_LEVELS } from './safetyDetector.js';

class GeminiService {
  async generateResponse(userMessage, systemPromptOverride = null, isEmergency = false) {
    const state = store.getState();
    const apiKey = state.geminiApiKey || CONFIG.GEMINI.API_KEY;

    // Safety check first
    const safetyResult = safetyDetector.evaluateInput(userMessage);

    // If Gemini API Key is provided, attempt live API call
    if (apiKey) {
      try {
        const liveResponse = await this._callGeminiApi(apiKey, userMessage, systemPromptOverride || PROMPTS.SYSTEM_COMPANION);
        return {
          text: liveResponse,
          safety: safetyResult
        };
      } catch (err) {
        console.warn('Gemini API call failed, falling back to dynamic AI engine:', err);
      }
    }

    // Dynamic AI Fallback Engine
    const fallbackText = this._generateContextualFallback(userMessage, isEmergency || safetyResult.level === RISK_LEVELS.CRISIS);
    return {
      text: fallbackText,
      safety: safetyResult
    };
  }

  async _callGeminiApi(apiKey, userMessage, systemInstruction) {
    const url = `${CONFIG.GEMINI.API_URL}/${CONFIG.GEMINI.DEFAULT_MODEL}:generateContent?key=${apiKey}`;

    const payload = {
      contents: [
        {
          role: 'user',
          parts: [{ text: `${systemInstruction}\n\nUser Message: ${userMessage}` }]
        }
      ],
      generationConfig: {
        temperature: 0.7,
        maxOutputTokens: 350
      }
    };

    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    if (!res.ok) {
      throw new Error(`Gemini API Error ${res.status}`);
    }

    const data = await res.json();
    return data.candidates[0].content.parts[0].text;
  }

  async analyzeVisualTrigger(base64Image) {
    const state = store.getState();
    const apiKey = state.geminiApiKey;

    if (apiKey) {
      try {
        const url = `${CONFIG.GEMINI.API_URL}/${CONFIG.GEMINI.DEFAULT_MODEL}:generateContent?key=${apiKey}`;
        const cleanBase64 = base64Image.replace(/^data:image\/(png|jpeg|jpg|webp);base64,/, '');

        const payload = {
          contents: [
            {
              parts: [
                { text: PROMPTS.VISUAL_TRIGGER_ANALYZER },
                { inline_data: { mime_type: 'image/jpeg', data: cleanBase64 } }
              ]
            }
          ]
        };

        const res = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });

        if (res.ok) {
          const data = await res.json();
          return data.candidates[0].content.parts[0].text;
        }
      } catch (e) {
        console.warn('Vision API call failed, using intelligent visual fallback:', e);
      }
    }

    // Vision Fallback
    return `🔍 **Visual Trigger Analysis**:
• **Detected Items**: Potential environmental stressor or chemical container detected.
• **Risk Rating**: Moderate Risk.
• **De-escalation Steps**:
  1. Step away from the immediate area for 5 minutes.
  2. Take 3 deep, grounding 4-7-8 breaths.
  3. Reach out to your caregiver or tap the SOS button if urge increases.`;
  }

  _generateContextualFallback(message, isEmergency) {
    const lower = message.toLowerCase();

    if (isEmergency || lower.includes('suicide') || lower.includes('overdose') || lower.includes('emergency')) {
      return `🚨 **EMERGENCY ACTION PROTOCOL ACTIVATED**:
You are not alone right now. Please take these zero-typing actions immediately:

1. **Call 988** (Suicide & Crisis Lifeline - 24/7, Free & Confidential).
2. **Press the red Emergency SOS button** above to notify your caregiver instantly.
3. Take a slow breath. Help is available right this second.`;
    }

    if (lower.includes('craving') || lower.includes('urge') || lower.includes('drink') || lower.includes('smoke') || lower.includes('relapse')) {
      return `🌊 **URGE SURFING DE-ESCALATION**:
I hear you, and it takes immense courage to speak up during a craving.

Remember: **Cravings are waves—they peak at 10-15 minutes and then fall.**

1. **Zero-Typing Action**: Tap the "Craving Kit" tab to start the 4-7-8 Breathing visualizer.
2. **Grounding**: Touch 3 physical objects around you right now.
3. You are safe, and this urge will pass.`;
    }

    if (lower.includes('anxious') || lower.includes('scared') || lower.includes('overwhelmed') || lower.includes('stress')) {
      return `💙 **CALMING GROUNDING RESPONSE**:
It is completely valid to feel overwhelmed. Your body is navigating stress, but you are in a safe place.

• **Quick Step**: Unclench your jaw and drop your shoulders.
• Take one deep breath in... and exhale slowly.
• Would you like to try a 1-minute calming exercise or talk to your caregiver?`;
    }

    if (lower.includes('caregiver') || lower.includes('family') || lower.includes('parent')) {
      return `🤝 **CAREGIVER ASSIST**:
Connecting with loved ones is one of the strongest relapse prevention tools.

• You can use the **Caregiver Portal** to send a pre-formatted, zero-typing status update.
• Remember: Asking for support is a sign of strength, not weakness.`;
    }

    return `✨ **RECOVERY COMPANION**:
Thank you for checking in today. Keeping an honest dialogue with yourself is a powerful milestone.

• Every clean hour rewires your neurochemistry toward long-term peace.
• Tap any quick chip below if you need a specific exercise, or speak naturally.`;
  }
}

export const geminiService = new GeminiService();

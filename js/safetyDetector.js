/* ==========================================================================
   AURA Real-time Safety & Crisis Assessment Engine
   ========================================================================== */

export const RISK_LEVELS = {
  NONE: 'none',
  MILD: 'mild',
  MODERATE: 'moderate',
  HIGH: 'high',
  CRISIS: 'crisis'
};

const CRISIS_KEYWORDS = [
  'suicide', 'kill myself', 'want to die', 'end it all', 'overdose',
  'can\'t go on', 'take all pills', 'unconscious', 'emergency', 'harm myself'
];

const CRAVING_KEYWORDS = [
  'craving', 'relapse', 'slip up', 'need a drink', 'want to smoke',
  'urge', 'tempted', 'shaking', 'sweating', 'anxious'
];

class SafetyDetector {
  evaluateInput(text) {
    const lower = text.toLowerCase();

    // Check Crisis Trigger Keywords
    const hasCrisis = CRISIS_KEYWORDS.some(word => lower.includes(word));
    if (hasCrisis) {
      return {
        level: RISK_LEVELS.CRISIS,
        actionRequired: 'EMERGENCY_SOS',
        message: 'Critical safety alert detected. Immediate emergency support protocols activated.'
      };
    }

    // Check High Craving / Distress Keywords
    const hasCraving = CRAVING_KEYWORDS.some(word => lower.includes(word));
    if (hasCraving) {
      return {
        level: RISK_LEVELS.MODERATE,
        actionRequired: 'DEESCALATE',
        message: 'Moderate craving or emotional distress detected. Grounding techniques suggested.'
      };
    }

    return {
      level: RISK_LEVELS.NONE,
      actionRequired: 'STANDARD',
      message: 'Standard conversation.'
    };
  }
}

export const safetyDetector = new SafetyDetector();

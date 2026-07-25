/* ==========================================================================
   AURA Reactive State Management Engine
   ========================================================================== */

import { CONFIG } from './config.js';

class StateStore {
  constructor() {
    this.listeners = [];
    this.state = {
      activePersona: localStorage.getItem(CONFIG.KEYS.ACTIVE_PERSONA) || 'individual',
      sobrietyStartDate: localStorage.getItem(CONFIG.KEYS.SOBRIETY_START) || new Date().toISOString(),
      geminiApiKey: localStorage.getItem(CONFIG.KEYS.GEMINI_API_KEY) || CONFIG.GEMINI.API_KEY || '',
      highContrast: localStorage.getItem(CONFIG.KEYS.HIGH_CONTRAST) === 'true',
      
      // User-entered Logs & History
      chatHistory: [
        {
          sender: 'ai',
          text: 'Hello. I am ReviAura AI, your recovery companion. How are you feeling right now? Tap any chip below or speak naturally.',
          timestamp: new Date().toISOString()
        }
      ],
      cravingLogs: JSON.parse(localStorage.getItem(CONFIG.KEYS.CRAVING_LOGS) || '[]'),
      journalEntries: JSON.parse(localStorage.getItem(CONFIG.KEYS.JOURNAL_ENTRIES) || '[]'),
      caregiverContacts: JSON.parse(localStorage.getItem(CONFIG.KEYS.CAREGIVER_CONTACTS) || '[]'),
      
      // Active State
      isListening: false,
      isEmergencyMode: false,
      activeCravingTimer: null
    };
  }

  getState() {
    return this.state;
  }

  setState(partialState) {
    this.state = { ...this.state, ...partialState };
    this._persistState(partialState);
    this.notify();
  }

  _persistState(changes) {
    if ('activePersona' in changes) localStorage.setItem(CONFIG.KEYS.ACTIVE_PERSONA, changes.activePersona);
    if ('sobrietyStartDate' in changes) localStorage.setItem(CONFIG.KEYS.SOBRIETY_START, changes.sobrietyStartDate);
    if ('geminiApiKey' in changes) localStorage.setItem(CONFIG.KEYS.GEMINI_API_KEY, changes.geminiApiKey);
    if ('highContrast' in changes) localStorage.setItem(CONFIG.KEYS.HIGH_CONTRAST, changes.highContrast);
    if ('cravingLogs' in changes) localStorage.setItem(CONFIG.KEYS.CRAVING_LOGS, JSON.stringify(changes.cravingLogs));
    if ('journalEntries' in changes) localStorage.setItem(CONFIG.KEYS.JOURNAL_ENTRIES, JSON.stringify(changes.journalEntries));
    if ('caregiverContacts' in changes) localStorage.setItem(CONFIG.KEYS.CAREGIVER_CONTACTS, JSON.stringify(changes.caregiverContacts));
  }

  subscribe(listener) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  notify() {
    this.listeners.forEach(listener => listener(this.state));
  }

  // Sobriety Calculator Helper
  getSobrietyStats() {
    const start = new Date(this.state.sobrietyStartDate);
    const now = new Date();
    const diffMs = Math.max(0, now - start);

    const seconds = Math.floor((diffMs / 1000) % 60);
    const minutes = Math.floor((diffMs / (1000 * 60)) % 60);
    const hours = Math.floor((diffMs / (1000 * 60 * 60)) % 24);
    const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    return { days, hours, minutes, seconds };
  }

  addCravingLog(intensity, trigger, notes = '') {
    const newLog = {
      id: Date.now(),
      timestamp: new Date().toISOString(),
      intensity,
      trigger,
      notes
    };
    const updatedLogs = [newLog, ...this.state.cravingLogs];
    this.setState({ cravingLogs: updatedLogs });
  }

  addChatMessage(sender, text, isEmergency = false) {
    const newMsg = { sender, text, isEmergency, timestamp: new Date().toISOString() };
    this.setState({ chatHistory: [...this.state.chatHistory, newMsg] });
  }
}

export const store = new StateStore();

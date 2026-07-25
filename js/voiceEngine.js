/* ==========================================================================
   AURA Voice & Speech Engine (Web Speech API + Synthesis)
   ========================================================================== */

import { store } from './store.js';

class VoiceEngine {
  constructor() {
    this.recognition = null;
    this.synthesis = window.speechSynthesis || null;
    this.isListening = false;
    this.onResultCallback = null;
    this.onStatusCallback = null;
    this.audioContext = null;

    this._initSpeechRecognition();
  }

  _initSpeechRecognition() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      this.recognition = new SpeechRecognition();
      this.recognition.continuous = false;
      this.recognition.interimResults = true;
      this.recognition.lang = 'en-US';

      this.recognition.onstart = () => {
        this.isListening = true;
        store.setState({ isListening: true });
        if (this.onStatusCallback) this.onStatusCallback('listening');
      };

      this.recognition.onresult = (event) => {
        let transcript = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          transcript += event.results[i][0].transcript;
        }
        if (this.onResultCallback) {
          this.onResultCallback(transcript, event.results[0].isFinal);
        }
      };

      this.recognition.onerror = (err) => {
        console.warn('Speech recognition error/warning:', err);
        this.stopListening();
      };

      this.recognition.onend = () => {
        this.isListening = false;
        store.setState({ isListening: false });
        if (this.onStatusCallback) this.onStatusCallback('stopped');
      };
    } else {
      console.warn('Web Speech Recognition not natively supported; fallback simulator enabled.');
    }
  }

  toggleListening(onResult, onStatus) {
    this.onResultCallback = onResult;
    this.onStatusCallback = onStatus;

    if (this.isListening) {
      this.stopListening();
    } else {
      this.startListening();
    }
  }

  startListening() {
    if (this.recognition) {
      try {
        this.recognition.start();
      } catch (e) {
        console.error('Error starting recognition:', e);
      }
    } else {
      // Simulation mode if browser SpeechRecognition is blocked/unsupported
      this.isListening = true;
      store.setState({ isListening: true });
      if (this.onStatusCallback) this.onStatusCallback('listening');

      // Simulate a voice capture after 2.5 seconds
      setTimeout(() => {
        if (this.isListening && this.onResultCallback) {
          this.onResultCallback('I am having a strong craving right now and feel overwhelmed', true);
          this.stopListening();
        }
      }, 2500);
    }
  }

  stopListening() {
    if (this.recognition && this.isListening) {
      try {
        this.recognition.stop();
      } catch (e) {
        console.warn(e);
      }
    }
    this.isListening = false;
    store.setState({ isListening: false });
    if (this.onStatusCallback) this.onStatusCallback('stopped');
  }

  // Text-To-Speech Synthesis
  speak(text, onEnd) {
    if (!this.synthesis) {
      if (onEnd) onEnd();
      return;
    }

    // Cancel any ongoing speech
    this.synthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.95; // Slightly slower, calm cadence
    utterance.pitch = 1.0;

    // Pick warm English voice if available
    const voices = this.synthesis.getVoices();
    const preferredVoice = voices.find(v => v.lang.includes('en') && (v.name.includes('Natural') || v.name.includes('Google') || v.name.includes('Samantha')));
    if (preferredVoice) utterance.voice = preferredVoice;

    if (onEnd) {
      utterance.onend = onEnd;
      utterance.onerror = onEnd;
    }

    this.synthesis.speak(utterance);
  }

  stopSpeaking() {
    if (this.synthesis) {
      this.synthesis.cancel();
    }
  }
}

export const voiceEngine = new VoiceEngine();

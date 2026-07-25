/* ==========================================================================
   ReviAura AI - Companion View Component (Living AI Orb & Voice AI)
   ========================================================================== */

import { store } from '../store.js';
import { voiceEngine } from '../voiceEngine.js';
import { geminiService } from '../geminiService.js';

export function renderCompanionView(container) {
  const state = store.getState();

  container.innerHTML = `
    <div class="glass-card highlight">
      <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 1rem;">
        <div>
          <span class="badge badge-primary">Zero-Typing Mode</span>
          <h2 style="font-size: 1.8rem; margin-top: 0.35rem; background: var(--gradient-aurora); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">
            AI Recovery Companion
          </h2>
        </div>
        <button id="btn-toggle-speech" class="btn btn-secondary" style="font-size: 0.88rem;">
          🔊 Voice Synthesis: ON
        </button>
      </div>
      <p style="font-size: 1.05rem;">Speak naturally to the Living AI Orb, or tap any zero-typing intervention chip below.</p>
      
      <!-- Living AI Orb Microphone -->
      <div class="ai-orb-wrapper">
        <div class="ai-orb-container">
          <div class="ai-orb-ring"></div>
          <div class="ai-orb-ring ai-orb-ring-outer"></div>
          <button id="mic-trigger-btn" class="ai-orb-core ${state.isListening ? 'listening' : ''}" aria-label="Start Voice Conversation">
            ${state.isListening ? '🎙️' : '✨'}
          </button>
        </div>
        <div id="mic-status-text" class="ai-orb-status-text">
          ${state.isListening ? 'Listening... Speak naturally' : 'Tap Living AI Orb to Speak Hands-Free'}
        </div>
      </div>

      <!-- Quick Action Zero-Typing Chips -->
      <div class="quick-chips-grid">
        <button class="chip-btn chip-urgent" data-action="having_craving">🚨 Having a Craving</button>
        <button class="chip-btn" data-action="feeling_anxious">😰 Feeling Anxious</button>
        <button class="chip-btn" data-action="daily_checkin">☀️ Daily Check-in</button>
        <button class="chip-btn" data-action="need_motivation">🔥 Need Motivation</button>
        <button class="chip-btn" data-action="caregiver_help">🤝 Contact Caregiver</button>
      </div>

      <!-- Response Stream -->
      <div class="chat-stream" id="companion-chat-stream">
        ${state.chatHistory.map(msg => `
          <div class="message-bubble ${msg.sender} ${msg.isEmergency ? 'emergency-ai' : ''}">
            ${msg.text.replace(/\n/g, '<br>')}
          </div>
        `).join('')}
      </div>

      <!-- Manual Input Option -->
      <div style="display: flex; gap: 0.75rem; margin-top: 1.25rem;">
        <input type="text" id="companion-input" class="form-input" placeholder="Type a message (or tap chips / speak above)..." />
        <button id="companion-send-btn" class="btn btn-primary">Send</button>
      </div>
    </div>
  `;

  // Bind Events
  const micBtn = container.querySelector('#mic-trigger-btn');
  const micStatus = container.querySelector('#mic-status-text');
  const inputEl = container.querySelector('#companion-input');
  const sendBtn = container.querySelector('#companion-send-btn');
  const chatStream = container.querySelector('#companion-chat-stream');

  let ttsEnabled = true;
  const toggleSpeechBtn = container.querySelector('#btn-toggle-speech');
  toggleSpeechBtn?.addEventListener('click', () => {
    ttsEnabled = !ttsEnabled;
    toggleSpeechBtn.innerText = ttsEnabled ? '🔊 Voice Synthesis: ON' : '🔇 Voice Synthesis: OFF';
  });

  const handleUserSubmission = async (text) => {
    if (!text.trim()) return;

    store.addChatMessage('user', text);
    chatStream.scrollTop = chatStream.scrollHeight;

    // Call Gemini Service
    const aiResult = await geminiService.generateResponse(text);
    store.addChatMessage('ai', aiResult.text, aiResult.safety.level === 'crisis');

    // Trigger Speech Synthesis if enabled
    if (ttsEnabled) {
      voiceEngine.speak(aiResult.text.replace(/[*_#•]/g, ''));
    }

    if (aiResult.safety.level === 'crisis') {
      window.dispatchEvent(new CustomEvent('trigger-emergency-sos'));
    }
  };

  // Mic Button Listener
  micBtn?.addEventListener('click', () => {
    voiceEngine.toggleListening(
      (transcript, isFinal) => {
        if (inputEl) inputEl.value = transcript;
        if (isFinal) {
          handleUserSubmission(transcript);
          if (inputEl) inputEl.value = '';
        }
      },
      (status) => {
        if (status === 'listening') {
          micBtn.classList.add('listening');
          micStatus.innerText = 'Listening... Speak naturally';
        } else {
          micBtn.classList.remove('listening');
          micStatus.innerText = 'Tap Living AI Orb to Speak Hands-Free';
        }
      }
    );
  });

  // Chip Listeners
  container.querySelectorAll('.chip-btn').forEach(chip => {
    chip.addEventListener('click', () => {
      const action = chip.dataset.action;
      let promptText = '';

      switch(action) {
        case 'having_craving': promptText = 'I am having a strong craving right now and need immediate help de-escalating.'; break;
        case 'feeling_anxious': promptText = 'I am feeling very anxious and overwhelmed.'; break;
        case 'daily_checkin': promptText = 'I want to log my daily check-in and clean day progress.'; break;
        case 'need_motivation': promptText = 'Give me a strong motivational recovery reminder for today.'; break;
        case 'caregiver_help': promptText = 'How can I reach out to my caregiver right now for support?'; break;
      }

      if (promptText) handleUserSubmission(promptText);
    });
  });

  // Send Button Listener
  sendBtn?.addEventListener('click', () => {
    if (inputEl && inputEl.value) {
      handleUserSubmission(inputEl.value);
      inputEl.value = '';
    }
  });

  inputEl?.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && inputEl.value) {
      handleUserSubmission(inputEl.value);
      inputEl.value = '';
    }
  });
}

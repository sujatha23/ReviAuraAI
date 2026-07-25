/* ==========================================================================
   AURA AI Prompt Engine & Hackathon Showcase Lab
   ========================================================================== */

import { PROMPTS } from '../data/prompts.js';
import { geminiService } from '../geminiService.js';
import { store } from '../store.js';

export function renderPromptEngineView(container) {
  const state = store.getState();

  container.innerHTML = `
    <div class="glass-card highlight">
      <span class="badge badge-primary">Google Prompt Wars Showcase</span>
      <h2 style="font-size: 1.6rem; margin-top: 0.25rem;">AI Prompt Engine & Lab</h2>
      <p>Inspect the system prompts, safety guardrails, and contextual memory architecture powering ReviAura AI. Hackathon judges can test live Gemini API keys or test pre-configured prompts.</p>
    </div>

    <!-- API Key Configuration -->
    <div class="glass-card">
      <h3>🔑 Gemini API Key Configuration (Optional)</h3>
      <p>By default, ReviAura AI runs on an intelligent offline recovery model. Enter your Google Gemini API key to activate live Gemini Flash 1.5 calls.</p>
      
      <div style="display: flex; gap: 0.75rem; margin-top: 1rem;">
        <input type="password" id="gemini-key-input" class="form-input" placeholder="AIzaSy..." value="${state.geminiApiKey}" />
        <button id="btn-save-key" class="btn btn-primary">Save Key</button>
      </div>
      <div id="key-save-status" style="margin-top: 0.5rem; font-size: 0.85rem; color: var(--secondary);"></div>
    </div>

    <!-- Interactive Prompt Library -->
    <div class="glass-card">
      <h3>📚 Curated Prompt Engineering Library</h3>
      <p>Select any prompt template below to inspect system architecture and run live test scenarios in ReviAura AI.</p>

      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1rem; margin-top: 1rem;">
        ${PROMPTS.PROMPT_LIBRARY.map((item, idx) => `
          <div style="background: rgba(255,255,255,0.03); border: 1px solid var(--border-glass); padding: 1.25rem; border-radius: var(--radius-md);">
            <span class="badge badge-secondary" style="font-size: 0.7rem;">${item.category}</span>
            <h4 style="font-size: 1.1rem; margin: 0.5rem 0;">${item.title}</h4>
            <p style="font-size: 0.85rem; margin-bottom: 1rem;">${item.description}</p>
            <button class="btn btn-secondary run-prompt-btn" style="width: 100%; font-size: 0.85rem;" data-index="${idx}">
              ⚡ Run Prompt Test
            </button>
          </div>
        `).join('')}
      </div>
    </div>

    <!-- Live Execution Output Card -->
    <div id="prompt-output-card" class="glass-card" style="display: none;">
      <h3 id="prompt-output-title">Prompt Execution Results</h3>
      <div style="margin: 1rem 0;">
        <label class="form-label">System Instruction:</label>
        <pre id="prompt-system-display" style="background: rgba(0,0,0,0.5); padding: 1rem; border-radius: var(--radius-md); font-family: var(--font-mono); font-size: 0.85rem; color: var(--primary); white-space: pre-wrap;"></pre>
      </div>

      <div style="margin: 1rem 0;">
        <label class="form-label">Generated GenAI Output:</label>
        <div id="prompt-response-display" style="background: rgba(255,255,255,0.05); padding: 1.25rem; border-radius: var(--radius-md); border-left: 4px solid var(--secondary); line-height: 1.6;"></div>
      </div>
    </div>
  `;

  // API Key Saver
  const keyInput = container.querySelector('#gemini-key-input');
  const saveKeyBtn = container.querySelector('#btn-save-key');
  const statusEl = container.querySelector('#key-save-status');

  saveKeyBtn?.addEventListener('click', () => {
    if (keyInput) {
      store.setState({ geminiApiKey: keyInput.value.trim() });
      if (statusEl) statusEl.innerText = '✅ API Key saved successfully to localStorage!';
    }
  });

  // Prompt Runner
  const outputCard = container.querySelector('#prompt-output-card');
  const outputTitle = container.querySelector('#prompt-output-title');
  const systemDisplay = container.querySelector('#prompt-system-display');
  const responseDisplay = container.querySelector('#prompt-response-display');

  container.querySelectorAll('.run-prompt-btn').forEach(btn => {
    btn.addEventListener('click', async () => {
      const idx = parseInt(btn.dataset.index, 10);
      const promptObj = PROMPTS.PROMPT_LIBRARY[idx];

      if (promptObj) {
        outputCard.style.display = 'block';
        outputTitle.innerText = `Testing: ${promptObj.title}`;
        systemDisplay.innerText = promptObj.systemPrompt;
        responseDisplay.innerHTML = '<em>Executing GenAI prompt pipeline...</em>';

        const result = await geminiService.generateResponse('Simulate a high-stress test case for this prompt engine', promptObj.systemPrompt);
        responseDisplay.innerHTML = result.text.replace(/\n/g, '<br>');
      }
    });
  });
}

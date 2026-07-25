/* ==========================================================================
   ReviAura AI Caregiver Portal & Family Dashboard View
   ========================================================================== */

import { store } from '../store.js';
import { geminiService } from '../geminiService.js';

export function renderCaregiverView(container) {
  const state = store.getState();
  const stats = store.getSobrietyStats();

  container.innerHTML = `
    <div class="glass-card highlight">
      <span class="badge badge-primary">Caregiver Portal</span>
      <h2 style="font-size: 1.6rem; margin-top: 0.25rem;">Family & Caregiver Support Hub</h2>
      <p>Supporting someone in recovery requires empathy, clarity, and self-care. Use this portal to monitor wellness, access non-confrontational scripts, and preserve family mental health.</p>
    </div>

    <!-- Recovery Status Overview -->
    <div class="glass-card">
      <h3>📈 Loved One's Sobriety Overview</h3>
      <div class="sobriety-hero">
        <div class="metric-card">
          <div class="metric-number">${stats.days}</div>
          <div class="metric-label">Clean Days</div>
        </div>
        <div class="metric-card">
          <div class="metric-number">${stats.hours}</div>
          <div class="metric-label">Hours</div>
        </div>
        <div class="metric-card">
          <div class="metric-number">${state.cravingLogs.length}</div>
          <div class="metric-label">Cravings Overcome</div>
        </div>
      </div>
    </div>

    <!-- Non-Confrontational Script Generator -->
    <div class="glass-card">
      <h3>💬 AI Non-Confrontational Dialogue Generator</h3>
      <p>Generate compassionate "I-statement" scripts for difficult conversations without triggering shame or defensiveness.</p>

      <div class="form-group" style="margin-top: 1rem;">
        <label class="form-label">Select Conversation Scenario:</label>
        <select id="caregiver-scenario-select" class="form-select">
          <option value="suspect_relapse">How to express concern about a potential slip-up safely</option>
          <option value="setting_boundary">Setting clear financial or emotional boundaries with love</option>
          <option value="praising_milestone">Celebrating clean milestones without putting pressure</option>
          <option value="deescalate_argument">De-escalating a heated family argument during withdrawal</option>
        </select>
      </div>

      <button id="btn-generate-dialogue" class="btn btn-primary">Generate Compassionate Script</button>

      <div id="caregiver-script-output" style="display: none; background: rgba(0,0,0,0.3); padding: 1.25rem; border-radius: var(--radius-md); margin-top: 1rem; border-left: 4px solid var(--primary);">
        <h4>Generated Script:</h4>
        <div id="caregiver-script-text" style="margin-top: 0.5rem; line-height: 1.6;"></div>
      </div>
    </div>

    <!-- Caregiver Self-Care Check-in -->
    <div class="glass-card">
      <h3>💙 Caregiver Burnout & Mental Health Check</h3>
      <p>Caregivers cannot pour from an empty cup. How are you holding up today?</p>
      
      <div style="display: flex; gap: 0.75rem; flex-wrap: wrap; margin-top: 1rem;">
        <button class="chip-btn caregiver-checkin-btn" data-feeling="exhausted">😫 I feel exhausted</button>
        <button class="chip-btn caregiver-checkin-btn" data-feeling="anxious">😟 I am worried constantly</button>
        <button class="chip-btn caregiver-checkin-btn" data-feeling="hopeful">🌱 I am feeling hopeful</button>
      </div>

      <div id="caregiver-advice-card" style="display: none; margin-top: 1rem; background: rgba(255,255,255,0.03); padding: 1rem; border-radius: var(--radius-md); border: 1px solid var(--border-glass);">
        <div id="caregiver-advice-text"></div>
      </div>
    </div>
  `;

  // Bind Dialogue Generator
  const selectEl = container.querySelector('#caregiver-scenario-select');
  const genBtn = container.querySelector('#btn-generate-dialogue');
  const outputCard = container.querySelector('#caregiver-script-output');
  const outputText = container.querySelector('#caregiver-script-text');

  genBtn?.addEventListener('click', async () => {
    const scenario = selectEl ? selectEl.value : '';
    outputCard.style.display = 'block';
    outputText.innerHTML = '<em>Generating compassionate dialogue with Gemini AI...</em>';

    const prompt = `Generate a non-confrontational caregiver script using I-statements for scenario: ${scenario}`;
    const result = await geminiService.generateResponse(prompt);
    outputText.innerHTML = result.text.replace(/\n/g, '<br>');
  });

  // Caregiver Checkin
  const checkinBtns = container.querySelectorAll('.caregiver-checkin-btn');
  const adviceCard = container.querySelector('#caregiver-advice-card');
  const adviceText = container.querySelector('#caregiver-advice-text');

  checkinBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const feeling = btn.dataset.feeling;
      adviceCard.style.display = 'block';
      
      if (feeling === 'exhausted') {
        adviceText.innerHTML = `<strong>Caregiver Reminder:</strong> Burnout is real. You are entitled to take a 30-minute break today without guilt. Consider joining a Al-Anon or CRAFT support group for families.`;
      } else if (feeling === 'anxious') {
        adviceText.innerHTML = `<strong>Calming Affirmation:</strong> You can support your loved one, but you are not responsible for curing them. Focus on your breathing right now.`;
      } else {
        adviceText.innerHTML = `<strong>Positive Momentum:</strong> Celebrate small steps! Healing takes time and consistency.`;
      }
    });
  });
}

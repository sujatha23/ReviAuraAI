/* ==========================================================================
   AURA Educational Hub Component
   ========================================================================== */

import { EDUCATIONAL_DATA } from '../data/educationalData.js';

export function renderEduView(container) {
  container.innerHTML = `
    <div class="glass-card highlight">
      <span class="badge badge-primary">Evidence-Based Science</span>
      <h2 style="font-size: 1.6rem; margin-top: 0.25rem;">Educational Hub & Addiction Science</h2>
      <p>Demystifying addiction removes shame and equips families with science-backed healing strategies.</p>
    </div>

    <!-- Dopamine Neurobiology -->
    <div class="glass-card">
      <h3>🧠 ${EDUCATIONAL_DATA.BRAIN_CHEMISTRY.title}</h3>
      <p style="margin-bottom: 1rem;">${EDUCATIONAL_DATA.BRAIN_CHEMISTRY.description}</p>

      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1rem; margin-top: 1rem;">
        ${EDUCATIONAL_DATA.BRAIN_CHEMISTRY.concepts.map(concept => `
          <div style="background: rgba(255,255,255,0.03); border: 1px solid var(--border-glass); padding: 1.25rem; border-radius: var(--radius-md);">
            <h4 style="color: var(--primary); font-size: 1.1rem;">${concept.topic}</h4>
            <p style="font-size: 0.9rem; margin: 0.5rem 0;">${concept.summary}</p>
            <div style="background: rgba(56,189,248,0.1); border-left: 3px solid var(--primary); padding: 0.5rem 0.75rem; border-radius: 4px; font-size: 0.85rem; color: #e0f2fe; margin-top: 0.5rem;">
              <strong>Takeaway:</strong> ${concept.takeaway}
            </div>
          </div>
        `).join('')}
      </div>
    </div>

    <!-- Withdrawal Timelines -->
    <div class="glass-card">
      <h3>⏳ Substance Withdrawal Timelines</h3>
      <p>Select a substance to view expected physical & psychological recovery milestones.</p>

      <div style="display: flex; gap: 0.75rem; flex-wrap: wrap; margin: 1rem 0;">
        ${EDUCATIONAL_DATA.WITHDRAWAL_TIMELINES.map((item, idx) => `
          <button class="btn ${idx === 0 ? 'btn-primary' : 'btn-secondary'} sub-tab-btn" data-index="${idx}">
            ${item.icon} ${item.substance}
          </button>
        `).join('')}
      </div>

      <div id="withdrawal-timeline-content" style="background: rgba(0,0,0,0.3); padding: 1.5rem; border-radius: var(--radius-md); border: 1px solid var(--border-glass);">
        <!-- Rendered dynamically -->
      </div>
    </div>

    <!-- Myth Busters -->
    <div class="glass-card">
      <h3>💡 Addiction Myths vs Facts</h3>
      <div style="display: flex; flex-direction: column; gap: 1rem; margin-top: 1rem;">
        ${EDUCATIONAL_DATA.MYTHS_AND_FACTS.map(mf => `
          <div style="background: rgba(255,255,255,0.02); border: 1px solid var(--border-glass); padding: 1rem 1.25rem; border-radius: var(--radius-md);">
            <p style="color: #fca5a5; font-weight: 700; margin-bottom: 0.25rem;">❌ Myth: ${mf.myth}</p>
            <p style="color: #6ee7b7; font-weight: 600;">✅ Fact: ${mf.fact}</p>
          </div>
        `).join('')}
      </div>
    </div>
  `;

  const renderTimeline = (index) => {
    const item = EDUCATIONAL_DATA.WITHDRAWAL_TIMELINES[index];
    const timelineEl = container.querySelector('#withdrawal-timeline-content');
    if (!timelineEl || !item) return;

    timelineEl.innerHTML = `
      <h4 style="color: var(--secondary); font-size: 1.2rem; margin-bottom: 1rem;">
        ${item.icon} ${item.substance} Recovery Timeline
      </h4>
      <div style="display: flex; flex-direction: column; gap: 0.75rem;">
        ${item.stages.map(s => `
          <div style="display: flex; gap: 1rem; align-items: flex-start; border-left: 2px solid var(--secondary); padding-left: 1rem;">
            <div style="font-weight: 800; color: var(--primary); min-width: 120px;">${s.time}</div>
            <div style="color: var(--text-main); font-size: 0.95rem;">${s.symptoms}</div>
          </div>
        `).join('')}
      </div>
    `;
  };

  renderTimeline(0);

  container.querySelectorAll('.sub-tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      container.querySelectorAll('.sub-tab-btn').forEach(b => {
        b.className = 'btn btn-secondary sub-tab-btn';
      });
      btn.className = 'btn btn-primary sub-tab-btn';
      const idx = parseInt(btn.dataset.index, 10);
      renderTimeline(idx);
    });
  });
}

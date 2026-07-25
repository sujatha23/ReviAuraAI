/* ==========================================================================
   ReviAura AI Personalized Recovery Journey Component
   ========================================================================== */

import { store } from '../store.js';

export function renderJourneyView(container) {
  const state = store.getState();
  const stats = store.getSobrietyStats();

  container.innerHTML = `
    <div class="glass-card highlight">
      <span class="badge badge-primary">Milestones & Growth</span>
      <h2 style="font-size: 1.6rem; margin-top: 0.25rem;">Personalized Recovery Journey</h2>
      <p>Every clean day rewires your neurochemistry. Track clean time, celebrate badges, and log reflections.</p>
    </div>

    <!-- Live Sobriety Counter -->
    <div class="glass-card">
      <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 1rem;">
        <h3>⏱️ Live Sobriety Counter</h3>
        <div style="display: flex; gap: 0.5rem; align-items: center;">
          <input type="datetime-local" id="sobriety-picker" class="form-input" style="padding: 0.4rem 0.6rem; font-size: 0.85rem;" value="${new Date(state.sobrietyStartDate).toISOString().slice(0, 16)}" />
          <button id="btn-set-sobriety-date" class="btn btn-secondary" style="font-size: 0.8rem;">
            Set Clean Date
          </button>
        </div>
      </div>

      <div class="sobriety-hero">
        <div class="metric-card">
          <div class="metric-number">${stats.days}</div>
          <div class="metric-label">Days</div>
        </div>
        <div class="metric-card">
          <div class="metric-number">${stats.hours}</div>
          <div class="metric-label">Hours</div>
        </div>
        <div class="metric-card">
          <div class="metric-number">${stats.minutes}</div>
          <div class="metric-label">Minutes</div>
        </div>
        <div class="metric-card">
          <div class="metric-number">${stats.seconds}</div>
          <div class="metric-label">Seconds</div>
        </div>
      </div>
    </div>

    <!-- Badges & Milestones -->
    <div class="glass-card">
      <h3>🏆 Earned Recovery Badges</h3>
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 1rem; margin-top: 1rem; text-align: center;">
        <div style="background: rgba(255,255,255,0.03); border: 1px solid ${stats.days >= 1 ? 'var(--border-glass-glow)' : 'var(--border-glass)'}; padding: 1rem; border-radius: var(--radius-md); opacity: ${stats.days >= 1 ? '1' : '0.5'};">
          <div style="font-size: 2.2rem;">🌱</div>
          <div style="font-weight: 700; font-size: 0.9rem; margin-top: 0.3rem;">24 Hours Clean</div>
          <span class="badge ${stats.days >= 1 ? 'badge-primary' : 'badge-secondary'}" style="font-size: 0.65rem; margin-top: 0.3rem;">
            ${stats.days >= 1 ? 'Unlocked' : 'In Progress'}
          </span>
        </div>

        <div style="background: rgba(255,255,255,0.03); border: 1px solid ${stats.days >= 7 ? 'var(--border-glass-glow)' : 'var(--border-glass)'}; padding: 1rem; border-radius: var(--radius-md); opacity: ${stats.days >= 7 ? '1' : '0.5'};">
          <div style="font-size: 2.2rem;">🌟</div>
          <div style="font-weight: 700; font-size: 0.9rem; margin-top: 0.3rem;">7 Days Clean</div>
          <span class="badge ${stats.days >= 7 ? 'badge-primary' : 'badge-secondary'}" style="font-size: 0.65rem; margin-top: 0.3rem;">
            ${stats.days >= 7 ? 'Unlocked' : 'In Progress'}
          </span>
        </div>

        <div style="background: rgba(255,255,255,0.03); border: 1px solid ${stats.days >= 30 ? 'var(--border-glass-glow)' : 'var(--border-glass)'}; padding: 1rem; border-radius: var(--radius-md); opacity: ${stats.days >= 30 ? '1' : '0.5'};">
          <div style="font-size: 2.2rem;">🔥</div>
          <div style="font-weight: 700; font-size: 0.9rem; margin-top: 0.3rem;">30 Days Milestone</div>
          <span class="badge ${stats.days >= 30 ? 'badge-primary' : 'badge-secondary'}" style="font-size: 0.65rem; margin-top: 0.3rem;">
            ${stats.days >= 30 ? 'Unlocked' : 'Locked'}
          </span>
        </div>
      </div>
    </div>

    <!-- Daily Reflection Journal -->
    <div class="glass-card">
      <h3>✍️ Voice/Text Reflection Journal</h3>
      <p>Log a daily win, gratitude note, or reflection.</p>
      
      <div style="margin: 1rem 0;">
        <textarea id="journal-input" class="form-textarea" rows="3" placeholder="What was one positive choice you made today?"></textarea>
      </div>
      <button id="btn-save-journal" class="btn btn-primary">Save Journal Entry</button>

      <div id="journal-list" style="margin-top: 1.5rem; display: flex; flex-direction: column; gap: 0.75rem;">
        ${state.journalEntries.length === 0 ? '<p style="color: var(--text-dim);"><em>No journal entries saved yet. Enter a note above to start your journal.</em></p>' : ''}
        ${state.journalEntries.map(j => `
          <div style="background: rgba(0,0,0,0.3); border: 1px solid var(--border-glass); padding: 1rem; border-radius: var(--radius-md);">
            <div style="font-size: 0.75rem; color: var(--primary); font-weight: 700;">${new Date(j.timestamp).toLocaleString()}</div>
            <div style="margin-top: 0.3rem; color: var(--text-main);">${j.text}</div>
          </div>
        `).join('')}
      </div>
    </div>
  `;

  // Set Sobriety Date listener
  const setDateBtn = container.querySelector('#btn-set-sobriety-date');
  const datePicker = container.querySelector('#sobriety-picker');

  setDateBtn?.addEventListener('click', () => {
    if (datePicker && datePicker.value) {
      const selectedIso = new Date(datePicker.value).toISOString();
      store.setState({ sobrietyStartDate: selectedIso });
      renderJourneyView(container);
    }
  });

  // Save Journal Listener
  const journalInput = container.querySelector('#journal-input');
  const saveJournalBtn = container.querySelector('#btn-save-journal');

  saveJournalBtn?.addEventListener('click', () => {
    if (journalInput && journalInput.value.trim()) {
      const newEntry = {
        id: Date.now(),
        timestamp: new Date().toISOString(),
        text: journalInput.value.trim()
      };
      const updated = [newEntry, ...state.journalEntries];
      store.setState({ journalEntries: updated });
      renderJourneyView(container);
    }
  });
}

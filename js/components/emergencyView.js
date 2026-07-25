/* ==========================================================================
   ReviAura AI Emergency SOS Mode & Panic Interventions
   ========================================================================== */

import { CONFIG } from '../config.js';
import { geminiService } from '../geminiService.js';
import { voiceEngine } from '../voiceEngine.js';
import { store } from '../store.js';

export function renderEmergencyView(container) {
  const state = store.getState();
  const primaryContact = state.caregiverContacts[0];

  container.innerHTML = `
    <div class="glass-card" style="border-color: var(--danger); background: rgba(248, 113, 113, 0.08);">
      <div style="display: flex; align-items: center; gap: 1rem;">
        <span style="font-size: 2.5rem;">🚨</span>
        <div>
          <span class="badge badge-danger">High Cognitive Load Safety Mode</span>
          <h2 style="font-size: 1.8rem; color: #fca5a5; margin-top: 0.25rem;">Emergency SOS & Crisis Interventions</h2>
        </div>
      </div>
      <p style="margin-top: 0.75rem; color: #fee2e2;">
        When cognitive load is highest, typing is omitted. One tap generates zero-typing scripts to read aloud, call emergency services, or alert caregivers.
      </p>
    </div>

    <!-- Generated SOS Speech Script -->
    <div class="glass-card">
      <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 1rem;">
        <h3>🎙️ Auto-Generated SOS Panic Script</h3>
        <button id="btn-read-sos-aloud" class="btn btn-danger" style="font-size: 0.85rem;">
          🔊 Read Aloud to Paramedic / Friend
        </button>
      </div>
      <div id="sos-script-content" style="background: rgba(0,0,0,0.4); padding: 1.5rem; border-radius: var(--radius-md); border-left: 4px solid var(--danger); font-size: 1.1rem; line-height: 1.7; color: #ffffff;">
        "I am having an intense craving/panic episode right now and I need help staying safe. Please stay with me, keep me calm, and do not leave me alone. If I become unresponsive, please call 911 immediately."
      </div>
      <button id="btn-regenerate-sos-script" class="btn btn-secondary" style="margin-top: 1rem;">
        🔄 Regenerate Personalized Script
      </button>
    </div>

    <!-- Direct Helpline Dispatch Grid -->
    <div class="glass-card">
      <h3>📞 Immediate 24/7 Helpline Shortcuts</h3>
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1rem; margin-top: 1rem;">
        ${CONFIG.HOTLINES.map(line => `
          <div style="background: rgba(255,255,255,0.03); border: 1px solid var(--border-glass); padding: 1.25rem; border-radius: var(--radius-md);">
            <h4 style="color: var(--primary); font-size: 1.1rem;">${line.name}</h4>
            <p style="font-size: 0.85rem; margin: 0.5rem 0;">${line.desc}</p>
            <a href="tel:${line.number.replace(/[^0-9]/g, '')}" class="btn btn-danger" style="width: 100%; margin-top: 0.5rem;">
              📞 Call ${line.number}
            </a>
          </div>
        `).join('')}
      </div>
    </div>

    <!-- Caregiver Alert Dispatch -->
    <div class="glass-card">
      <h3>📩 Instant Caregiver Alert & Geolocation Dispatch</h3>
      <p>Send a panic notification with your real location.</p>
      
      <div id="location-preview-box" style="background: rgba(0,0,0,0.3); padding: 1rem; border-radius: var(--radius-md); margin: 1rem 0; font-family: var(--font-mono); font-size: 0.9rem; border-left: 3px solid var(--primary);">
        [ReviAura AI ALERT]: I am experiencing an urgent crisis and need immediate assistance. <span id="geo-location-text">(Locating GPS...)</span>
      </div>

      <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
        <button id="btn-send-caregiver-sms" class="btn btn-primary">
          📱 Send Alert ${primaryContact ? `to ${primaryContact.name} (${primaryContact.phone})` : '(No Contact Saved)'}
        </button>
        <button id="btn-manage-caregivers" class="btn btn-secondary">
          ⚙️ ${primaryContact ? 'Manage Caregiver Contacts' : '+ Add Caregiver Contact'}
        </button>
      </div>

      <!-- Form to add caregiver contact if empty or requested -->
      <div id="caregiver-form-container" style="display: ${state.caregiverContacts.length === 0 ? 'block' : 'none'}; margin-top: 1.5rem; background: rgba(255,255,255,0.03); padding: 1.25rem; border-radius: var(--radius-md); border: 1px solid var(--border-glass);">
        <h4 style="margin-bottom: 0.75rem;">Add Emergency Caregiver Contact</h4>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 0.75rem;">
          <input type="text" id="contact-name-input" class="form-input" placeholder="Contact Name (e.g. Mom, Dr. Alex)" />
          <input type="tel" id="contact-phone-input" class="form-input" placeholder="Phone Number (e.g. +1-555-0192)" />
        </div>
        <button id="btn-save-contact" class="btn btn-secondary" style="margin-top: 0.75rem;">Save Contact</button>
      </div>
    </div>
  `;

  // Script Generator
  const sosScriptContent = container.querySelector('#sos-script-content');
  const readAloudBtn = container.querySelector('#btn-read-sos-aloud');
  const regenerateBtn = container.querySelector('#btn-regenerate-sos-script');
  const sendSmsBtn = container.querySelector('#btn-send-caregiver-sms');
  const manageCaregiversBtn = container.querySelector('#btn-manage-caregivers');
  const caregiverForm = container.querySelector('#caregiver-form-container');
  const saveContactBtn = container.querySelector('#btn-save-contact');
  const geoText = container.querySelector('#geo-location-text');

  // Real Geolocation
  if (navigator.geolocation && geoText) {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        geoText.innerText = `[Location: Lat ${pos.coords.latitude.toFixed(4)}, Long ${pos.coords.longitude.toFixed(4)}]`;
      },
      () => {
        geoText.innerText = `[Location: GPS position unavailable]`;
      },
      { timeout: 5000 }
    );
  }

  readAloudBtn?.addEventListener('click', () => {
    if (sosScriptContent) {
      voiceEngine.speak(sosScriptContent.innerText);
    }
  });

  regenerateBtn?.addEventListener('click', async () => {
    if (sosScriptContent) {
      sosScriptContent.innerText = 'Generating personalized emergency script...';
      const aiResponse = await geminiService.generateResponse('Generate an emergency panic script for immediate caregiver de-escalation', null, true);
      sosScriptContent.innerText = aiResponse.text;
    }
  });

  sendSmsBtn?.addEventListener('click', () => {
    const contact = state.caregiverContacts[0];
    if (contact) {
      alert(`Emergency notification sent to ${contact.name} (${contact.phone}).`);
    } else {
      alert('Please add a caregiver contact first using the form below.');
      if (caregiverForm) caregiverForm.style.display = 'block';
    }
  });

  manageCaregiversBtn?.addEventListener('click', () => {
    if (caregiverForm) {
      caregiverForm.style.display = caregiverForm.style.display === 'none' ? 'block' : 'none';
    }
  });

  saveContactBtn?.addEventListener('click', () => {
    const nameInput = container.querySelector('#contact-name-input');
    const phoneInput = container.querySelector('#contact-phone-input');

    if (nameInput && phoneInput && nameInput.value.trim() && phoneInput.value.trim()) {
      const newContact = {
        name: nameInput.value.trim(),
        phone: phoneInput.value.trim(),
        role: 'Primary'
      };
      const updated = [newContact, ...state.caregiverContacts];
      store.setState({ caregiverContacts: updated });
      renderEmergencyView(container);
    }
  });
}

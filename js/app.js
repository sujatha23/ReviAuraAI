/* ==========================================================================
   AURA Main Application Controller & Router
   ========================================================================== */

import { store } from './store.js';
import { renderCompanionView } from './components/companionView.js';
import { renderCravingView } from './components/cravingView.js';
import { renderEmergencyView } from './components/emergencyView.js';
import { renderCaregiverView } from './components/caregiverView.js';
import { renderEduView } from './components/eduView.js';
import { renderPromptEngineView } from './components/promptEngineView.js';
import { renderJourneyView } from './components/journeyView.js';
import { renderFamilyView } from './components/familyView.js';

class AppController {
  constructor() {
    this.activeTab = 'companion';
    this.init();
  }

  init() {
    this.bindNavigation();
    this.bindPersonaSwitcher();
    this.bindAccessibility();
    this.bindEmergencyModal();
    this.renderCurrentTab();

    // Listen for custom safety crisis events
    window.addEventListener('trigger-emergency-sos', () => {
      this.openEmergencyModal();
    });
  }

  bindNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
      item.addEventListener('click', () => {
        const tab = item.dataset.tab;
        if (tab) {
          navItems.forEach(n => n.classList.remove('active'));
          item.classList.add('active');
          this.switchTab(tab);
        }
      });
    });
  }

  switchTab(tabName) {
    this.activeTab = tabName;
    const tabPanels = document.querySelectorAll('.tab-panel');
    tabPanels.forEach(panel => {
      panel.classList.remove('active');
    });

    const targetPanel = document.getElementById(`tab-${tabName}`);
    if (targetPanel) {
      targetPanel.classList.add('active');
      this.renderCurrentTab();
    }
  }

  renderCurrentTab() {
    const targetPanel = document.getElementById(`tab-${this.activeTab}`);
    if (!targetPanel) return;

    switch (this.activeTab) {
      case 'companion':
        renderCompanionView(targetPanel);
        break;
      case 'craving':
        renderCravingView(targetPanel);
        break;
      case 'emergency':
        renderEmergencyView(targetPanel);
        break;
      case 'caregiver':
        renderCaregiverView(targetPanel);
        break;
      case 'edu':
        renderEduView(targetPanel);
        break;
      case 'prompt-engine':
        renderPromptEngineView(targetPanel);
        break;
      case 'journey':
        renderJourneyView(targetPanel);
        break;
      case 'family':
        renderFamilyView(targetPanel);
        break;
    }
  }

  bindPersonaSwitcher() {
    const btnInd = document.getElementById('persona-btn-individual');
    const btnCar = document.getElementById('persona-btn-caregiver');

    btnInd?.addEventListener('click', () => {
      btnInd.classList.add('active');
      btnCar.classList.remove('active');
      store.setState({ activePersona: 'individual' });
      this.switchTab('companion');
    });

    btnCar?.addEventListener('click', () => {
      btnCar.classList.add('active');
      btnInd.classList.remove('active');
      store.setState({ activePersona: 'caregiver' });
      this.switchTab('caregiver');
    });
  }

  bindAccessibility() {
    const contrastBtn = document.getElementById('btn-toggle-contrast');
    const state = store.getState();

    if (state.highContrast) {
      document.body.classList.add('high-contrast');
    }

    contrastBtn?.addEventListener('click', () => {
      const isHc = document.body.classList.toggle('high-contrast');
      store.setState({ highContrast: isHc });
    });
  }

  bindEmergencyModal() {
    const globalSosBtn = document.getElementById('btn-global-sos');
    const modal = document.getElementById('sos-modal-overlay');
    const closeBtn = document.getElementById('sos-modal-close');

    globalSosBtn?.addEventListener('click', () => {
      this.openEmergencyModal();
    });

    closeBtn?.addEventListener('click', () => {
      modal?.classList.remove('active');
    });
  }

  openEmergencyModal() {
    const modal = document.getElementById('sos-modal-overlay');
    modal?.classList.add('active');
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.auraApp = new AppController();
});

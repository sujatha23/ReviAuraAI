/* ==========================================================================
   AURA Craving & Relapse Prevention View Component
   ========================================================================== */

import { cameraEngine } from '../cameraEngine.js';
import { geminiService } from '../geminiService.js';
import { voiceEngine } from '../voiceEngine.js';
import { store } from '../store.js';

export function renderCravingView(container) {
  container.innerHTML = `
    <div class="glass-card highlight">
      <span class="badge badge-secondary">Urge Surfing & Grounding</span>
      <h2 style="font-size: 1.6rem; margin-top: 0.25rem;">Craving & Relapse Prevention Kit</h2>
      <p>Cravings peak within 10-15 minutes and then naturally decline. Use these interactive grounding tools to ride out the wave safely.</p>
    </div>

    <!-- Breathing Visualizer -->
    <div class="glass-card" style="text-align: center;">
      <h3>🧘 4-7-8 Calming Breathing Visualizer</h3>
      <p style="margin-bottom: 1.5rem;">Synchronize your breathing with the animated circle to reduce heart rate and nervous system arousal.</p>
      
      <div class="breathing-container">
        <div class="breathing-circle" id="breathing-circle">
          <div class="breathing-phase-text" id="breathing-phase">Ready</div>
          <div class="breathing-timer-text" id="breathing-counter">4</div>
        </div>
      </div>

      <div style="display: flex; gap: 1rem; justify-content: center; margin-top: 1rem;">
        <button id="btn-start-breathing" class="btn btn-primary">Start Breathing Cycle</button>
        <button id="btn-stop-breathing" class="btn btn-secondary">Pause</button>
      </div>
    </div>

    <!-- Multi-Modal Visual Trigger Scanner -->
    <div class="glass-card">
      <h3>📷 Multi-Modal Visual Trigger & Medication Scanner</h3>
      <p>Point your camera or upload a photo of a triggering environment or medication to get instant AI safety de-escalation steps.</p>

      <div style="display: flex; flex-wrap: wrap; gap: 1rem; margin: 1rem 0;">
        <button id="btn-start-camera" class="btn btn-secondary">📷 Turn On Camera</button>
        <label class="btn btn-secondary" style="cursor: pointer;">
          📁 Upload Image <input type="file" id="file-trigger-input" accept="image/*" style="display: none;" />
        </label>
      </div>

      <div id="camera-preview-container" style="display: none; position: relative; max-width: 450px; margin: 1rem 0;">
        <video id="camera-video" style="width: 100%; border-radius: var(--radius-md);" autoplay playsinline></video>
        <button id="btn-capture-frame" class="btn btn-danger" style="position: absolute; bottom: 1rem; left: 50%; transform: translateX(-50%);">
          Analyze Visual Scene
        </button>
      </div>

      <div id="visual-result-card" style="display: none; background: rgba(0,0,0,0.3); padding: 1.25rem; border-radius: var(--radius-md); border: 1px solid var(--border-glass-glow);">
        <h4>AI Visual Analysis Result:</h4>
        <div id="visual-result-content" style="margin-top: 0.5rem; line-height: 1.6;"></div>
      </div>
    </div>
  `;

  // Breathing Visualizer Logic
  const circle = container.querySelector('#breathing-circle');
  const phaseText = container.querySelector('#breathing-phase');
  const counterText = container.querySelector('#breathing-counter');
  const startBreathingBtn = container.querySelector('#btn-start-breathing');
  const stopBreathingBtn = container.querySelector('#btn-stop-breathing');

  let breathingInterval = null;
  let isBreathingActive = false;

  const runBreathingCycle = () => {
    let phase = 'inhale'; // inhale (4s), hold (7s), exhale (8s)
    let count = 4;
    circle.className = 'breathing-circle inhale';
    phaseText.innerText = 'Breathe In';
    counterText.innerText = count;
    voiceEngine.speak('Breathe in through your nose');

    breathingInterval = setInterval(() => {
      count--;
      counterText.innerText = count;

      if (count <= 0) {
        if (phase === 'inhale') {
          phase = 'hold';
          count = 7;
          circle.className = 'breathing-circle hold';
          phaseText.innerText = 'Hold Breath';
          voiceEngine.speak('Hold your breath');
        } else if (phase === 'hold') {
          phase = 'exhale';
          count = 8;
          circle.className = 'breathing-circle exhale';
          phaseText.innerText = 'Exhale Slowly';
          voiceEngine.speak('Exhale slowly through your mouth');
        } else {
          phase = 'inhale';
          count = 4;
          circle.className = 'breathing-circle inhale';
          phaseText.innerText = 'Breathe In';
          voiceEngine.speak('Breathe in');
        }
      }
    }, 1000);
  };

  startBreathingBtn?.addEventListener('click', () => {
    if (!isBreathingActive) {
      isBreathingActive = true;
      runBreathingCycle();
    }
  });

  stopBreathingBtn?.addEventListener('click', () => {
    isBreathingActive = false;
    clearInterval(breathingInterval);
    circle.className = 'breathing-circle';
    phaseText.innerText = 'Paused';
    counterText.innerText = '4';
    voiceEngine.stopSpeaking();
  });

  // Camera & Image Upload Logic
  const startCamBtn = container.querySelector('#btn-start-camera');
  const cameraContainer = container.querySelector('#camera-preview-container');
  const videoEl = container.querySelector('#camera-video');
  const captureBtn = container.querySelector('#btn-capture-frame');
  const fileInput = container.querySelector('#file-trigger-input');
  const resultCard = container.querySelector('#visual-result-card');
  const resultContent = container.querySelector('#visual-result-content');

  startCamBtn?.addEventListener('click', async () => {
    const success = await cameraEngine.startCamera(videoEl);
    if (success) {
      cameraContainer.style.display = 'block';
    } else {
      alert('Camera access unavailable. You can upload an image file using the Upload button.');
    }
  });

  captureBtn?.addEventListener('click', async () => {
    const frameBase64 = cameraEngine.captureFrame(videoEl);
    if (frameBase64) {
      resultCard.style.display = 'block';
      resultContent.innerHTML = '<em>Analyzing visual environment with Gemini AI...</em>';
      const analysis = await geminiService.analyzeVisualTrigger(frameBase64);
      resultContent.innerHTML = analysis.replace(/\n/g, '<br>');
      cameraEngine.stopCamera(videoEl);
      cameraContainer.style.display = 'none';
    }
  });

  fileInput?.addEventListener('change', async (e) => {
    const file = e.target.files[0];
    if (file) {
      const base64 = await cameraEngine.fileToBase64(file);
      resultCard.style.display = 'block';
      resultContent.innerHTML = '<em>Analyzing uploaded image with Gemini AI...</em>';
      const analysis = await geminiService.analyzeVisualTrigger(base64);
      resultContent.innerHTML = analysis.replace(/\n/g, '<br>');
    }
  });
}

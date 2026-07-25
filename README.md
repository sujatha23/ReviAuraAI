# ReviAura AI sample — Google Prompt Wars H2S

A world-class, multi-modal, GenAI-powered recovery and relapse prevention platform for individuals navigating substance use disorders and their caregivers.

## 🌐 Live Demo

👉 Deployed via GitHub Pages: _see repository Settings → Pages_

## 🚀 Run Locally

```bash
npx serve -l 3000 .
```

Then open: [http://localhost:3000](http://localhost:3000)

## 🧠 Technology Stack

- **Frontend:** HTML5, Vanilla JavaScript (ES Modules), Vanilla CSS (Aurora Design System)
- **AI Engine:** Google Gemini API (gemini-1.5-flash) with intelligent offline fallback
- **Voice:** Web Speech API (SpeechRecognition + SpeechSynthesis)
- **Vision:** getUserMedia camera capture + multimodal Gemini image analysis
- **Storage:** localStorage (persistent sobriety tracker, journals, contacts)

## 📦 Project Structure

```
├── index.html               # Main entry point
├── css/
│   ├── main.css             # Aurora design system & layout
│   ├── components.css       # Glass cards, AI Orb, chips, modals
│   └── animations.css       # Keyframe animations
└── js/
    ├── app.js               # Main controller & router
    ├── config.js            # API configuration
    ├── store.js             # Reactive state store
    ├── geminiService.js     # Gemini AI integration
    ├── voiceEngine.js       # Speech recognition & synthesis
    ├── cameraEngine.js      # Multimodal camera/image engine
    ├── safetyDetector.js    # Real-time crisis assessment
    └── components/          # Modular view components
        ├── companionView.js
        ├── cravingView.js
        ├── emergencyView.js
        ├── caregiverView.js
        ├── eduView.js
        ├── promptEngineView.js
        ├── journeyView.js
        └── familyView.js
```

## 🎯 Core Modules

1. **AI Recovery Companion** — Living AI Orb voice assistant with zero-typing chips
2. **Craving & Relapse Prevention Kit** — Breathing visualizer + visual trigger scanner
3. **Emergency SOS** — 1-click panic mode, real geolocation, 988/SAMHSA hotlines
4. **Caregiver Portal** — Dual persona mode, AI dialogue scripts, burnout check-ins
5. **Educational Hub** — Addiction neuroscience, withdrawal timelines
6. **AI Prompt Engine** — Hackathon judge showcase with live Gemini API runner
7. **Recovery Journey** — Sobriety counter, milestone badges, reflection journal
8. **Family Support Center** — Boundary setting & conflict resolution

## 🏆 Google Prompt Wars Challenge

Built for **H2S (Human + Safety)** category — focused on zero-typing interventions during high cognitive load moments.

---
_Built with ❤️ for recovery, resilience, and hope._

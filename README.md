# ZenFlow 🧘‍♂️✨

ZenFlow is an ultra-premium, accessibility-first, and voice-assisted **Progressive Web App (PWA) timer** engineered specifically for floor-based yoga, therapeutic stretching, and physical recovery routines. 

Standard workout timers require manual interaction, disrupting physical postures and breaking mental concentration. ZenFlow eliminates this friction entirely by providing a seamless **hands-free workflow** powered by continuous voice commands, spoken audio alerts, and generative acoustic synthesizers that function **100% offline**.

---

## 🌟 Key Features

*   **Custom Interval Builder**: Effortlessly stack sequential postures or rest phases. Set custom names, segment types (Active vs. Rest), alert sounds, and duration sliders.
*   **"Tech for Good" Community Presets**: Loaded with ready-to-use, slow-paced routines tailored for specific accessibility profiles:
    *   *Chair Yoga for Seniors*: Gentle flexibility and posture sequences requiring zero floor work.
    *   *Desk-Worker Stretching*: Relieves repetitive computer strain in forearms, neck, shoulders, and chest.
    *   *Post-Injury Neck & Shoulders*: Safe, low-load cervical spine range-of-motion restoration.
*   **Acoustic Healing Resonance (Web Audio API)**: Generates highly authentic, physical acoustic tones programmatically. Because sounds are synthesized in real-time, the app requires zero external MP3 file downloads and functions entirely offline:
    *   *Tibetan Singing Bowl*: Multi-harmonic resonant sine waves combined with low-frequency vibrato LFOs.
    *   *Temple Gong*: A deep sub-frequency strike with metallic detuned harmonics and an organic mallet transient sweep.
    *   *Wind Chimes*: A cascade of crystalline bells dynamically spaced and panned across the stereo field for room-scale immersion.
*   **Vocal Transition Guides (Web Speech Synthesis)**: Spoken voice guidance guides you through your flow. A countdown voice triggers exactly 3 seconds before transitions (e.g., *"Transitioning to Cat-Cow in 3... 2... 1..."*), keeping your eyes off the screen.
*   **Hands-Free Commands (Web Speech Recognition)**: Supports continuous microphone listening, processing commands on-the-fly and providing a soft chirp sound and visual confirmation banner when understood.
*   **Visual Zen Focus Screen**: Enter a full-viewport, distraction-free interface. Featuring giant typography legible from 10–15 feet away and a glowing SVG progress ring that shifts colors (Mint Emerald for Active poses, Soothing Lavender for Rest phases) to indicate flow state at a glance.
*   **PWA Standalone & Offline Caching**: Complete Service Worker implementation pre-caches assets so the app works reliably in a park, studio, or offline plane cabin.

---

## 🔊 Voice Commands Vocabulary

When **Continuous Recognition** is activated in the settings and microphone access is granted, the app listens for the following intuitive trigger phrases:

*   **Pause Timer**: `"pause"`, `"stop timer"`, `"stop flow"`, `"wait"`
*   **Resume Timer**: `"resume"`, `"play"`, `"continue"`, `"go"`, `"start"`
*   **Skip Pose**: `"skip"`, `"next"`, `"forward"`
*   **Previous Pose**: `"back"`, `"previous"`, `"reverse"`

---

## 📁 Project Structure

The project is structured as a high-performance, single-page application requiring zero complex compilation steps:

```text
Custamized Time/
├── index.html         # Semantic structure, dashboard, settings, & Zen mode
├── styles.css         # Glassmorphism visual styles, color variables, & animations
├── app.js             # Core controller (Timer engine, Synthesizers, & Speech APIs)
├── sw.js              # Service Worker managing offline asset caching
├── manifest.json      # PWA application installer configuration
└── icon.svg           # High-DPI scalable PWA vector launcher icon
```

---

## 🚀 Getting Started

### 1. Requirements
*   A modern web browser with support for the **Web Speech API** (Google Chrome, Microsoft Edge, or Apple Safari).
*   A microphone (for hands-free voice commands).
*   An active secure context (`localhost` or `HTTPS`) for the browser to allow microphone access.

### 2. Local Setup
Since browsers require a secure origin for Speech Recognition and Service Workers, run a lightweight local server to host the files:

**Using Python (Recommended & pre-configured):**
1. Open a terminal/command prompt in the project folder.
2. Start Python's built-in HTTP server:
   ```bash
   python -m http.server 8000
   ```
3. Open your browser and navigate to:
   👉 **[http://localhost:8000](http://localhost:8000)**

**Using Node.js (Alternative):**
1. Install a global static server:
   ```bash
   npx http-server -p 8000
   ```
2. Open your browser and navigate to `http://localhost:8000`.

### 3. Native Installation (PWA)
On compatible devices, a button labeled **"Install Offline"** will appear in the top-right header. Click this to install ZenFlow as a native, standalone application on your Desktop, Android, or iOS home screen.

---

## 🎨 Design Guidelines & Customization

The app's styling uses HSL-based CSS custom properties defined in `styles.css` under the `:root` pseudo-class. You can customize the look and feel easily:
*   `--bg-deep`: Deep space midnight background.
*   `--color-active`: Accent color for active intervals (default: Mint Emerald).
*   `--color-rest`: Accent color for rest intervals (default: Lavender Purple).

---

## 📜 License & Intent
Built as a **Tech for Good** open solution to support physical recovery, sensory accessibility, and mental wellness. Available under the MIT License. Feel free to modify and share!

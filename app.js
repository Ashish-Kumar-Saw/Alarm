/**
 * ==========================================================================
 * ZenFlow - Voice-Guided PWA Timer Logic
 * High-Precision Timer, Web Audio Synthesizer, & Web Speech API Integration
 * ==========================================================================
 */

// ==========================================================================
// 1. Core Preset Routine Definitions (Accessible Community Focus)
// ==========================================================================
const PRESETS = [
  {
    id: "senior-chair-yoga",
    name: "Chair Yoga for Seniors",
    description: "A gentle, slow-paced routine tailored for seniors or individuals with limited mobility. Builds posture, flexibility, and breathing support without floor poses.",
    category: "Seniors",
    difficulty: "Gentle",
    intervals: [
      { id: "s1", name: "Mindful Diaphragmatic Breathing", type: "rest", duration: 60, sound: "bowl" },
      { id: "s2", name: "Seated Cat-Cow Flow", type: "active", duration: 45, sound: "chimes" },
      { id: "s3", name: "Seated Spinal Twist (Left Side)", type: "active", duration: 40, sound: "chimes" },
      { id: "s4", name: "Seated Spinal Twist (Right Side)", type: "active", duration: 40, sound: "chimes" },
      { id: "s5", name: "Seated Side Bend (Left)", type: "active", duration: 45, sound: "chimes" },
      { id: "s6", name: "Seated Side Bend (Right)", type: "active", duration: 45, sound: "chimes" },
      { id: "s7", name: "Deep Shoulder & Neck Release", type: "active", duration: 50, sound: "chimes" },
      { id: "s8", name: "Final Meditation & Stillness", type: "rest", duration: 75, sound: "gong" }
    ]
  },
  {
    id: "desk-worker-stretch",
    name: "Desk-Worker Stretching",
    description: "Perfect for midday relief or computer workers. Targets deep strain in forearms, neck, shoulders, and chest to relieve repetitive stress injury.",
    category: "Desk Workers",
    difficulty: "Beginner",
    intervals: [
      { id: "d1", name: "Wrist & Forearm Extension", type: "active", duration: 40, sound: "bowl" },
      { id: "d2", name: "Neck & Upper Trapezius Release", type: "active", duration: 50, sound: "chimes" },
      { id: "d3", name: "Chest Expansion & Thoracic Opener", type: "active", duration: 45, sound: "chimes" },
      { id: "d4", name: "Decompression Break", type: "rest", duration: 30, sound: "none" },
      { id: "d5", name: "Seated Spinal Twist Stretch", type: "active", duration: 50, sound: "chimes" },
      { id: "d6", name: "Hamstring Seated Reach", type: "active", duration: 45, sound: "chimes" },
      { id: "d7", name: "Calming Breath & Reset", type: "rest", duration: 60, sound: "gong" }
    ]
  },
  {
    id: "post-injury-neck",
    name: "Post-Injury Neck & Shoulders",
    description: "An ultra-safe, low-load rehabilitative sequence to restore range of motion, align the cervical spine, and ease muscle tension post-physical therapy approval.",
    category: "Rehab",
    difficulty: "Gentle",
    intervals: [
      { id: "r1", name: "Subtle Chin Tucks (Alignment)", type: "active", duration: 40, sound: "bowl" },
      { id: "r2", name: "Mindful Shoulder Shrugs & Rolls", type: "active", duration: 45, sound: "chimes" },
      { id: "r3", name: "Sub-Occipital Glide", type: "rest", duration: 30, sound: "none" },
      { id: "r4", name: "Levator Scapulae Stretch (Left)", type: "active", duration: 40, sound: "chimes" },
      { id: "r5", name: "Levator Scapulae Stretch (Right)", type: "active", duration: 40, sound: "chimes" },
      { id: "r6", name: "Gentle Lateral Neck Flexion", type: "active", duration: 45, sound: "chimes" },
      { id: "r7", name: "Cervical Decompression Rest", type: "rest", duration: 60, sound: "gong" }
    ]
  }
];

// ==========================================================================
// 2. High-Fidelity Web Audio Physical Sound Synthesizer (100% Offline)
// ==========================================================================
const AmbientSynth = {
  ctx: null,

  init() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume();
    }
  },

  /**
   * Tibetan Singing Bowl Sound
   * Multi-harmonic pure sine waves with low-frequency vibrato LFO
   */
  playBowl() {
    this.init();
    const now = this.ctx.currentTime;
    const duration = 5.0;

    // Master Gain Envelope
    const masterGain = this.ctx.createGain();
    masterGain.gain.setValueAtTime(0, now);
    masterGain.gain.linearRampToValueAtTime(0.4, now + 1.2); // Slow, soothing onset
    masterGain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    masterGain.connect(this.ctx.destination);

    // Warm fundamental + soothing, organic overtones
    const frequencies = [220, 440, 660, 880, 1100];
    const volumes = [0.35, 0.18, 0.08, 0.04, 0.02];

    frequencies.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const oscGain = this.ctx.createGain();

      osc.type = "sine";
      // Slight organic detuning per overtone
      const detune = (Math.random() - 0.5) * 1.5;
      osc.frequency.setValueAtTime(freq + detune, now);

      // Low-frequency LFO to simulate authentic singing bowl friction/wobble (vibrato)
      const lfo = this.ctx.createOscillator();
      const lfoGain = this.ctx.createGain();
      lfo.frequency.setValueAtTime(1.8 + idx * 0.4, now); // Varied speeds per overtone
      lfoGain.gain.setValueAtTime(0.03, now);

      lfo.connect(lfoGain.gain);
      lfoGain.connect(oscGain.gain);

      oscGain.gain.setValueAtTime(volumes[idx], now);
      
      osc.connect(oscGain);
      oscGain.connect(masterGain);

      osc.start(now);
      lfo.start(now);
      
      osc.stop(now + duration);
      lfo.stop(now + duration);
    });
  },

  /**
   * Deep Temple Gong Sound
   * High impact low-frequency strike with metallic detuned harmonics & long rumble
   */
  playGong() {
    this.init();
    const now = this.ctx.currentTime;
    const duration = 7.0;

    const masterGain = this.ctx.createGain();
    masterGain.gain.setValueAtTime(0, now);
    masterGain.gain.linearRampToValueAtTime(0.6, now + 0.03); // Quick swell
    masterGain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    masterGain.connect(this.ctx.destination);

    // Metal plates resonate with detuned, low sub frequencies
    const subFreqs = [98, 147, 196, 294];
    const subVols = [0.4, 0.25, 0.15, 0.07];

    subFreqs.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const oscGain = this.ctx.createGain();

      // Triangle/Sine mix gives a round but metallic timbre
      osc.type = idx % 2 === 0 ? "triangle" : "sine";
      osc.frequency.setValueAtTime(freq + (Math.random() - 0.5) * 2, now);

      // Slow amplitude rumble
      const rumbleLfo = this.ctx.createOscillator();
      const rumbleGain = this.ctx.createGain();
      rumbleLfo.frequency.setValueAtTime(0.8 + idx * 0.2, now);
      rumbleGain.gain.setValueAtTime(0.08, now);

      rumbleLfo.connect(rumbleGain.gain);
      rumbleGain.connect(oscGain.gain);

      oscGain.gain.setValueAtTime(subVols[idx], now);

      // Connect filters to remove harsh top-end frequencies
      const filter = this.ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(450, now);

      osc.connect(oscGain);
      oscGain.connect(filter);
      filter.connect(masterGain);

      osc.start(now);
      rumbleLfo.start(now);

      osc.stop(now + duration);
      rumbleLfo.stop(now + duration);
    });

    // Add transient metallic strike noise
    const noiseBuffer = this.ctx.createBuffer(1, this.ctx.sampleRate * 0.2, this.ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < noiseBuffer.length; i++) {
      output[i] = Math.random() * 2 - 1;
    }
    const noiseSource = this.ctx.createBufferSource();
    noiseSource.buffer = noiseBuffer;

    const noiseFilter = this.ctx.createBiquadFilter();
    noiseFilter.type = "bandpass";
    noiseFilter.frequency.setValueAtTime(350, now);
    noiseFilter.Q.setValueAtTime(3.0, now);

    const noiseGain = this.ctx.createGain();
    noiseGain.gain.setValueAtTime(0.12, now);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);

    noiseSource.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    noiseGain.connect(masterGain);
    noiseSource.start(now);
  },

  /**
   * Healing Wind Chimes
   * Cascading, immersive high-pitched bells, dynamically panned across the stereo field
   */
  playChimes() {
    this.init();
    const now = this.ctx.currentTime;
    
    // Series of 5 sparkling chime nodes triggered with delays
    const chimePitches = [880, 1046.5, 1200, 1318.5, 1568, 1760];
    const pans = [-0.65, -0.25, 0.15, 0.45, -0.4, 0.7]; // Immersive spacing

    chimePitches.forEach((freq, idx) => {
      const strikeDelay = idx * 0.2 + (Math.random() * 0.08); // Breezy cascade
      const chimeTime = now + strikeDelay;
      const decayDuration = 2.0;

      const osc = this.ctx.createOscillator();
      const oscGain = this.ctx.createGain();
      const panner = this.ctx.createStereoPanner();

      osc.type = "sine";
      osc.frequency.setValueAtTime(freq + (Math.random() - 0.5) * 4, chimeTime);

      // Quick bell envelope
      oscGain.gain.setValueAtTime(0, chimeTime);
      oscGain.gain.linearRampToValueAtTime(0.12, chimeTime + 0.01);
      oscGain.gain.exponentialRampToValueAtTime(0.001, chimeTime + decayDuration);

      panner.pan.setValueAtTime(pans[idx], chimeTime);

      osc.connect(oscGain);
      oscGain.connect(panner);
      panner.connect(this.ctx.destination);

      osc.start(chimeTime);
      osc.stop(chimeTime + decayDuration + 0.1);
    });
  },

  play(soundName) {
    switch(soundName) {
      case "bowl": this.playBowl(); break;
      case "gong": this.playGong(); break;
      case "chimes": this.playChimes(); break;
      default: break;
    }
  }
};

// ==========================================================================
// 3. Application State & Global References
// ==========================================================================
let activeRoutine = {
  name: "Custom Flow",
  intervals: []
};

// Default setup values when LocalStorage is empty
const DEFAULT_INTERVALS = [
  { id: "d-1", name: "Inlet Breathwork", type: "rest", duration: 30, sound: "bowl" },
  { id: "d-2", name: "Sun Salutation A", type: "active", duration: 60, sound: "chimes" },
  { id: "d-3", name: "Warrior I Pose", type: "active", duration: 45, sound: "chimes" },
  { id: "d-4", name: "Downward Facing Dog Stretch", type: "active", duration: 45, sound: "chimes" },
  { id: "d-5", name: "Savasana Integration", type: "rest", duration: 90, sound: "gong" }
];

let timerEngine = {
  state: "idle",            // "idle" | "running" | "paused"
  currentIntervalIdx: 0,
  timeLeft: 0,              // in seconds
  elapsedOverall: 0,        // elapsed seconds in current routine
  animationFrameId: null,
  lastTimestamp: null,
  driftAccumulator: 0,
  countdownCueTriggered: false
};

// Web Speech Synthesis Config
let voiceCuesEnabled = true;
let guideVoice = null;
let guideRate = 1.0;

// Web Speech Recognition Config
let voiceCommandsEnabled = false;
let recognition = null;
let recognitionRestartLock = false;

// UI Elements
const els = {
  presetsCarousel: document.getElementById("presetsCarousel"),
  addIntervalForm: document.getElementById("addIntervalForm"),
  intervalName: document.getElementById("intervalName"),
  intervalType: null, // set dynamically
  intervalDurationRange: document.getElementById("intervalDurationRange"),
  durationRangeVal: document.getElementById("durationRangeVal"),
  intervalSound: document.getElementById("intervalSound"),
  intervalStackList: document.getElementById("intervalStackList"),
  emptyRoutineState: document.getElementById("emptyRoutineState"),
  totalDurationBadge: document.getElementById("totalDurationBadge"),
  totalBlocksBadge: document.getElementById("totalBlocksBadge"),
  clearRoutineBtn: document.getElementById("clearRoutineBtn"),
  startZenBtn: document.getElementById("startZenBtn"),
  
  // Settings Panel
  enableVoiceCues: document.getElementById("enableVoiceCues"),
  voiceSelect: document.getElementById("voiceSelect"),
  voiceRate: document.getElementById("voiceRate"),
  voiceRateVal: document.getElementById("voiceRateVal"),
  enableVoiceCommands: document.getElementById("enableVoiceCommands"),
  testBowlBtn: document.getElementById("testBowlBtn"),
  testGongBtn: document.getElementById("testGongBtn"),
  testChimesBtn: document.getElementById("testChimesBtn"),
  micStatusIndicator: document.getElementById("micStatusIndicator"),
  micStatusText: document.getElementById("micStatusText"),
  pwaInstallBtn: document.getElementById("pwaInstallBtn"),

  // Zen Screen
  zenOverlay: document.getElementById("zenOverlay"),
  zenAmbientGradient: document.getElementById("zenAmbientGradient"),
  zenRoutineTitle: document.getElementById("zenRoutineTitle"),
  zenIntervalCounter: document.getElementById("zenIntervalCounter"),
  zenOverallRemaining: document.getElementById("zenOverallRemaining"),
  zenBadgeType: document.getElementById("zenBadgeType"),
  zenTimeDisplay: document.getElementById("zenTimeDisplay"),
  zenTimeTotalSeconds: document.getElementById("zenTimeTotalSeconds"),
  progressRingBar: document.getElementById("progressRingBar"),
  zenPoseTitle: document.getElementById("zenPoseTitle"),
  zenNextPoseTitle: document.getElementById("zenNextPoseTitle"),
  zenPlayPauseBtn: document.getElementById("zenPlayPauseBtn"),
  zenPlayPauseIcon: document.getElementById("zenPlayPauseIcon"),
  zenBackBtn: document.getElementById("zenBackBtn"),
  zenSkipBtn: document.getElementById("zenSkipBtn"),
  zenExitBtn: document.getElementById("zenExitBtn"),
  zenMicStatus: document.getElementById("zenMicStatus"),
  zenMicText: document.getElementById("zenMicText"),
  voiceCommandAlert: document.getElementById("voiceCommandAlert"),
  voiceCommandAlertText: document.getElementById("voiceCommandAlertText")
};

// Progress Ring Radius math
const PROGRESS_RING_CIRCUMFERENCE = 2 * Math.PI * 170; // r=170, C ≈ 1068.14

// ==========================================================================
// 4. Initializing Routine Dashboard Builders & Caches
// ==========================================================================
function initApp() {
  loadRoutineFromStorage();
  renderPresetCarousel();
  renderRoutineStack();
  setupEventListeners();
  initVoiceCues();
  initVoiceRecognition();
  registerServiceWorker();
}

/**
 * Persists active routine into LocalStorage
 */
function saveRoutineToStorage() {
  localStorage.setItem("zenflow_active_routine", JSON.stringify(activeRoutine));
}

/**
 * Loads saved routine, fallbacks to peaceful defaults
 */
function loadRoutineFromStorage() {
  const saved = localStorage.getItem("zenflow_active_routine");
  if (saved) {
    try {
      activeRoutine = JSON.parse(saved);
    } catch(e) {
      console.warn("Could not parse cached routine, loading defaults.");
      activeRoutine = { name: "Custom Flow", intervals: [...DEFAULT_INTERVALS] };
    }
  } else {
    activeRoutine = { name: "Custom Flow", intervals: [...DEFAULT_INTERVALS] };
  }
}

/**
 * Renders the Preset Cards in the carousel list
 */
function renderPresetCarousel() {
  els.presetsCarousel.innerHTML = "";
  PRESETS.forEach((preset) => {
    // Math to get overall duration
    const totalSecs = preset.intervals.reduce((acc, curr) => acc + curr.duration, 0);
    const totalMinutes = Math.floor(totalSecs / 60);

    const card = document.createElement("button");
    card.className = "preset-card";
    card.setAttribute("aria-label", `Load routine: ${preset.name}`);
    card.innerHTML = `
      <div>
        <h3>${preset.name}</h3>
        <p>${preset.description}</p>
      </div>
      <div class="preset-meta">
        <span class="preset-duration">${totalMinutes} min flow</span>
        <span class="preset-difficulty">${preset.difficulty}</span>
      </div>
    `;
    card.addEventListener("click", () => {
      loadPreset(preset);
    });
    els.presetsCarousel.appendChild(card);
  });
}

/**
 * Loads an entire preset into active working space
 */
function loadPreset(preset) {
  // Deep clone intervals to prevent shared mutations
  activeRoutine = {
    name: preset.name,
    intervals: preset.intervals.map(i => ({...i, id: "preset-" + Math.random().toString(36).substr(2, 9)}))
  };
  saveRoutineToStorage();
  renderRoutineStack();
  
  // Audio Feedback of selection
  AmbientSynth.playChimes();
  speakSystemStatus(`Loaded ${preset.name} routine. Ready to begin.`);
}

/**
 * Renders the stack list of intervals on the Dashboard
 */
function renderRoutineStack() {
  els.intervalStackList.innerHTML = "";

  if (activeRoutine.intervals.length === 0) {
    els.emptyRoutineState.style.display = "flex";
    els.startZenBtn.disabled = true;
    updateDurationBadges(0, 0);
    return;
  }

  els.emptyRoutineState.style.display = "none";
  els.startZenBtn.disabled = false;

  let totalSecs = 0;
  activeRoutine.intervals.forEach((interval, index) => {
    totalSecs += interval.duration;
    
    const li = document.createElement("li");
    li.className = `interval-item ${interval.type === 'active' ? 'item-active' : 'item-rest'}`;
    li.setAttribute("role", "listitem");
    
    // Get clean sound name
    let cleanSound = "No Acoustic";
    if (interval.sound === "bowl") cleanSound = "Bowl Ring";
    if (interval.sound === "gong") cleanSound = "Gong Strike";
    if (interval.sound === "chimes") cleanSound = "Chimes Sweep";

    li.innerHTML = `
      <div class="interval-item-drag">
        <div class="interval-info">
          <span class="interval-title-text">${index + 1}. ${escapeHTML(interval.name)}</span>
          <span class="interval-subtitle-text">
            <span class="item-badge-type ${interval.type === 'active' ? 'type-active' : 'type-rest'}">${interval.type}</span>
            <span>&bull;</span>
            <span>${formatTime(interval.duration)}</span>
            <span>&bull;</span>
            <span>${cleanSound}</span>
          </span>
        </div>
      </div>
      
      <div class="interval-item-actions">
        <!-- Re-arrange order items -->
        <button class="btn btn-icon btn-sm btn-outlined" aria-label="Move Up" ${index === 0 ? 'disabled' : ''} onclick="moveInterval(${index}, -1)">
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="18 15 12 9 6 15"></polyline></svg>
        </button>
        <button class="btn btn-icon btn-sm btn-outlined" aria-label="Move Down" ${index === activeRoutine.intervals.length - 1 ? 'disabled' : ''} onclick="moveInterval(${index}, 1)">
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="6 9 12 15 18 9"></polyline></svg>
        </button>
        <!-- Delete item -->
        <button class="btn btn-icon btn-sm btn-glass-danger btn-outlined" aria-label="Remove Interval" onclick="deleteInterval(${index})">
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="3 6 5 6 21 6"></polyline>
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
          </svg>
        </button>
      </div>
    `;
    els.intervalStackList.appendChild(li);
  });

  updateDurationBadges(totalSecs, activeRoutine.intervals.length);
}

function updateDurationBadges(totalSeconds, blockCount) {
  els.totalDurationBadge.innerText = `${formatTime(totalSeconds)} Flow`;
  els.totalBlocksBadge.innerText = `${blockCount} ${blockCount === 1 ? 'block' : 'blocks'}`;
}

// Global actions exposed on window for dynamic list items
window.deleteInterval = function(index) {
  activeRoutine.intervals.splice(index, 1);
  saveRoutineToStorage();
  renderRoutineStack();
  AmbientSynth.playChimes();
};

window.moveInterval = function(index, direction) {
  const targetIndex = index + direction;
  if (targetIndex < 0 || targetIndex >= activeRoutine.intervals.length) return;
  
  // Swap
  const temp = activeRoutine.intervals[index];
  activeRoutine.intervals[index] = activeRoutine.intervals[targetIndex];
  activeRoutine.intervals[targetIndex] = temp;
  
  saveRoutineToStorage();
  renderRoutineStack();
};

// Helper for security
function escapeHTML(str) {
  return str.replace(/[&<>'"]/g, 
    tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag)
  );
}

// ==========================================================================
// 5. Precision Timer State Engine (Zen Focus Control)
// ==========================================================================
function startFlow() {
  if (activeRoutine.intervals.length === 0) return;
  
  // Initialize Synthesizer context to avoid safari click lockouts
  AmbientSynth.init();

  // Reset timer schema
  timerEngine.state = "running";
  timerEngine.currentIntervalIdx = 0;
  timerEngine.elapsedOverall = 0;
  
  // Setup overlay contents
  els.zenOverlay.classList.remove("hidden");
  els.zenRoutineTitle.innerText = activeRoutine.name;
  
  // Render active pose parameters
  loadIntervalBlock(0);

  // Smooth visual layout entry animation
  document.body.style.overflow = "hidden"; // Disable dashboard scrolls
  
  // Track and start loop
  timerEngine.lastTimestamp = performance.now();
  timerEngine.driftAccumulator = 0;
  timerEngine.animationFrameId = requestAnimationFrame(timerTickLoop);

  // Speak initial start cue
  speakStartCue();
}

function loadIntervalBlock(index) {
  if (index < 0 || index >= activeRoutine.intervals.length) {
    completeFlow();
    return;
  }

  timerEngine.currentIntervalIdx = index;
  const block = activeRoutine.intervals[index];
  timerEngine.timeLeft = block.duration;
  timerEngine.countdownCueTriggered = false;

  // Render text data
  els.zenIntervalCounter.innerText = `Block ${index + 1} of ${activeRoutine.intervals.length}`;
  els.zenPoseTitle.innerText = block.name;

  // Render State colors on circular badges and screen backgrounds
  if (block.type === "active") {
    els.zenBadgeType.innerText = "Active Pose";
    els.zenBadgeType.className = "zen-badge-type state-active";
    els.zenAmbientGradient.className = "zen-ambient-grad active-state";
    els.progressRingBar.setAttribute("stroke", "url(#ringActiveGrad)");
    document.documentElement.style.setProperty('--border-focus', 'var(--color-active)');
  } else {
    els.zenBadgeType.innerText = "Rest Phase";
    els.zenBadgeType.className = "zen-badge-type state-rest";
    els.zenAmbientGradient.className = "zen-ambient-grad rest-state";
    els.progressRingBar.setAttribute("stroke", "url(#ringRestGrad)");
    document.documentElement.style.setProperty('--border-focus', 'var(--color-rest)');
  }

  // Pre-load next block title
  const nextBlock = activeRoutine.intervals[index + 1];
  if (nextBlock) {
    els.zenNextPoseTitle.innerText = `Next up: ${nextBlock.name} (${formatTime(nextBlock.duration)})`;
  } else {
    els.zenNextPoseTitle.innerText = "Final Pose - Flow Completion ahead";
  }

  // Visual Ring setup
  setRingProgress(1); // 100% full
  updateZenDigits();
  updateZenOverallRemaining();

  // Play corresponding Web Audio tone on startup
  AmbientSynth.play(block.sound);
}

/**
 * Main animation loop. Uses performance delta timestamps to compute precision time shifts.
 * This guarantees frame rates or background CPU throttling does not shift timer speed.
 */
function timerTickLoop(timestamp) {
  if (timerEngine.state !== "running") {
    timerEngine.lastTimestamp = null;
    return; // Halt loops
  }

  if (!timerEngine.lastTimestamp) {
    timerEngine.lastTimestamp = timestamp;
  }

  const elapsedMs = timestamp - timerEngine.lastTimestamp;
  timerEngine.lastTimestamp = timestamp;
  
  timerEngine.driftAccumulator += elapsedMs;

  // Process time ticks on 1-second increments
  while (timerEngine.driftAccumulator >= 1000) {
    timerEngine.driftAccumulator -= 1000;
    tickSecond();
  }

  // Smooth progress ring sub-second interpolator
  if (timerEngine.state === "running") {
    const currentBlock = activeRoutine.intervals[timerEngine.currentIntervalIdx];
    const rawTimeLeft = timerEngine.timeLeft - (timerEngine.driftAccumulator / 1000);
    const percent = Math.max(0, Math.min(1, rawTimeLeft / currentBlock.duration));
    setRingProgress(percent);
  }

  timerEngine.animationFrameId = requestAnimationFrame(timerTickLoop);
}

function tickSecond() {
  timerEngine.timeLeft--;
  timerEngine.elapsedOverall++;

  updateZenDigits();
  updateZenOverallRemaining();

  const currentBlock = activeRoutine.intervals[timerEngine.currentIntervalIdx];

  // Speech Countdown Cue Trigger logic
  // Trigger exactly at 3 seconds remaining to give enough time to guide bodily movements
  if (timerEngine.timeLeft === 3 && !timerEngine.countdownCueTriggered) {
    timerEngine.countdownCueTriggered = true;
    speakTransitionCue();
  }

  // Interval completion transition
  if (timerEngine.timeLeft <= 0) {
    loadIntervalBlock(timerEngine.currentIntervalIdx + 1);
  }
}

/**
 * Sets SVG circle progress dash values
 */
function setRingProgress(percent) {
  const offset = PROGRESS_RING_CIRCUMFERENCE - (percent * PROGRESS_RING_CIRCUMFERENCE);
  els.progressRingBar.style.strokeDashoffset = offset;
}

function updateZenDigits() {
  els.zenTimeDisplay.innerText = formatTime(Math.ceil(timerEngine.timeLeft));
}

function updateZenOverallRemaining() {
  const totalRoutineSecs = activeRoutine.intervals.reduce((acc, curr) => acc + curr.duration, 0);
  const remaining = Math.max(0, totalRoutineSecs - timerEngine.elapsedOverall);
  els.zenOverallRemaining.innerText = `${formatTime(remaining)} remaining`;
}

function togglePlayPause() {
  if (timerEngine.state === "running") {
    // Pause
    timerEngine.state = "paused";
    if (timerEngine.animationFrameId) cancelAnimationFrame(timerEngine.animationFrameId);
    
    // UI Visual swap
    els.zenPlayPauseIcon.innerHTML = `
      <polygon points="5 3 19 12 5 21 5 3"></polygon>
    `;
    els.zenPlayPauseBtn.setAttribute("aria-label", "Resume Flow");
    speakSystemStatus("Timer Paused");
  } else if (timerEngine.state === "paused") {
    // Resume
    timerEngine.state = "running";
    timerEngine.lastTimestamp = performance.now();
    timerEngine.driftAccumulator = 0;
    timerEngine.animationFrameId = requestAnimationFrame(timerTickLoop);

    els.zenPlayPauseIcon.innerHTML = `
      <rect x="6" y="4" width="4" height="16" rx="1"></rect>
      <rect x="14" y="4" width="4" height="16" rx="1"></rect>
    `;
    els.zenPlayPauseBtn.setAttribute("aria-label", "Pause Flow");
    speakSystemStatus("Resuming flow");
  }
}

function skipBlock() {
  // Safe validation
  if (timerEngine.currentIntervalIdx + 1 < activeRoutine.intervals.length) {
    // Deduct remaining duration of skipped block from overall elapsed tracker
    const currentBlock = activeRoutine.intervals[timerEngine.currentIntervalIdx];
    timerEngine.elapsedOverall += Math.max(0, timerEngine.timeLeft);
    
    loadIntervalBlock(timerEngine.currentIntervalIdx + 1);
    speakSystemStatus("Skipping pose");
  } else {
    completeFlow();
  }
}

function previousBlock() {
  if (timerEngine.currentIntervalIdx > 0) {
    // Recalculate overall elapsed
    const prevBlock = activeRoutine.intervals[timerEngine.currentIntervalIdx - 1];
    const currentBlock = activeRoutine.intervals[timerEngine.currentIntervalIdx];
    
    timerEngine.elapsedOverall -= (currentBlock.duration - timerEngine.timeLeft + prevBlock.duration);
    timerEngine.elapsedOverall = Math.max(0, timerEngine.elapsedOverall);

    loadIntervalBlock(timerEngine.currentIntervalIdx - 1);
    speakSystemStatus("Reverting to previous pose");
  } else {
    // Just restart current pose
    timerEngine.timeLeft = activeRoutine.intervals[0].duration;
    timerEngine.countdownCueTriggered = false;
    updateZenDigits();
    speakSystemStatus("Restarting flow");
  }
}

function completeFlow() {
  timerEngine.state = "idle";
  if (timerEngine.animationFrameId) cancelAnimationFrame(timerEngine.animationFrameId);

  // Play highly therapeutic wind chimes sweep + singing bowl
  AmbientSynth.playBowl();
  setTimeout(() => AmbientSynth.playChimes(), 800);

  // Announce completion
  if (voiceCuesEnabled) {
    speakSpeech("Congratulations. You have completed your Zen yoga flow. Namaste.");
  }

  els.zenPoseTitle.innerText = "Flow Completed";
  els.zenNextPoseTitle.innerText = "Gently take deep breaths. Namaste.";
  els.zenTimeDisplay.innerText = "✨";
  setRingProgress(1);

  // Autoclose Zen screen overlay after 6 seconds
  setTimeout(() => {
    if (timerEngine.state === "idle") {
      closeZenOverlay();
    }
  }, 6000);
}

function closeZenOverlay() {
  timerEngine.state = "idle";
  if (timerEngine.animationFrameId) cancelAnimationFrame(timerEngine.animationFrameId);
  
  els.zenOverlay.classList.add("hidden");
  document.body.style.overflow = ""; // Re-enable dashboard scroll
  
  // Reset standard state colors
  document.documentElement.style.setProperty('--border-focus', 'var(--color-rest)');
}

// Helpers
function formatTime(seconds) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s < 10 ? '0' : ''}${s}`;
}

// ==========================================================================
// 6. Web Speech API - Text to Speech Queue (Voice Guides)
// ==========================================================================
function initVoiceCues() {
  if (!("speechSynthesis" in window)) {
    console.warn("Speech Synthesis is not supported in this browser.");
    els.enableVoiceCues.checked = false;
    els.enableVoiceCues.disabled = true;
    return;
  }

  // Load browser voices
  const populateVoices = () => {
    const voices = window.speechSynthesis.getVoices();
    els.voiceSelect.innerHTML = '<option value="">Default Guide Voice</option>';
    
    // Prefer English/Local natural voices
    voices.forEach(voice => {
      const option = document.createElement("option");
      option.value = voice.name;
      option.innerText = `${voice.name} (${voice.lang})`;
      if (voice.default) option.selected = true;
      els.voiceSelect.appendChild(option);
    });
  };

  populateVoices();
  if (window.speechSynthesis.onvoiceschanged !== undefined) {
    window.speechSynthesis.onvoiceschanged = populateVoices;
  }

  // Save changes
  els.enableVoiceCues.addEventListener("change", (e) => {
    voiceCuesEnabled = e.target.checked;
  });

  els.voiceSelect.addEventListener("change", (e) => {
    const voices = window.speechSynthesis.getVoices();
    guideVoice = voices.find(v => v.name === e.target.value) || null;
  });

  els.voiceRate.addEventListener("input", (e) => {
    guideRate = parseFloat(e.target.value);
    els.voiceRateVal.innerText = `${guideRate.toFixed(1)}x`;
  });
}

function speakSpeech(text) {
  if (!voiceCuesEnabled || !("speechSynthesis" in window)) return;

  // Clear previous queues instantly to avoid overlapping spoken delay lags
  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  if (guideVoice) utterance.voice = guideVoice;
  utterance.rate = guideRate;
  utterance.pitch = 1.0; // Calming, pleasant natural pitch
  
  window.speechSynthesis.speak(utterance);
}

function speakStartCue() {
  const currentBlock = activeRoutine.intervals[timerEngine.currentIntervalIdx];
  const totalRoutineSecs = activeRoutine.intervals.reduce((acc, curr) => acc + curr.duration, 0);
  const totalMinutes = Math.floor(totalRoutineSecs / 60);

  const blockTypeAnnouncement = currentBlock.type === "rest" ? "starting rest" : `begin ${currentBlock.name}`;
  const speechText = `Starting ${activeRoutine.name}. Overall duration is ${totalMinutes} minutes. First, ${blockTypeAnnouncement} for ${currentBlock.duration} seconds.`;
  speakSpeech(speechText);
}

function speakTransitionCue() {
  const nextBlock = activeRoutine.intervals[timerEngine.currentIntervalIdx + 1];
  let text = "";
  
  if (nextBlock) {
    const nextTypeAnnounce = nextBlock.type === "rest" ? "rest phase" : nextBlock.name;
    text = `Transitioning to ${nextTypeAnnounce} in 3. 2. 1.`;
  } else {
    text = `Completing yoga routine in 3. 2. 1.`;
  }
  
  speakSpeech(text);
}

function speakSystemStatus(message) {
  if (!voiceCuesEnabled) return;
  speakSpeech(message);
}

// ==========================================================================
// 7. Web Speech API - Speech Recognition (Hands-Free Commands)
// ==========================================================================
function initVoiceRecognition() {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    console.warn("Speech Recognition is not supported in this browser.");
    els.enableVoiceCommands.checked = false;
    els.enableVoiceCommands.disabled = true;
    updateMicUI("disabled", "Unsupported");
    return;
  }

  recognition = new SpeechRecognition();
  recognition.continuous = false; // Restart manually inside onend to prevent buffer lockups
  recognition.interimResults = false;
  recognition.lang = "en-US";

  recognition.onstart = () => {
    updateMicUI("listening", "Listening");
  };

  recognition.onresult = (event) => {
    updateMicUI("processing", "Checking");
    const result = event.results[event.results.length - 1][0].transcript.trim().toLowerCase();
    console.log("[Speech recognition command caught]:", result);
    parseVoiceCommand(result);
  };

  recognition.onerror = (e) => {
    console.warn("Speech Recognition error:", e.error);
    if (e.error === "not-allowed") {
      voiceCommandsEnabled = false;
      els.enableVoiceCommands.checked = false;
      updateMicUI("disabled", "Denied");
      speakSpeech("Microphone access denied. Enable mic permissions in settings.");
    }
  };

  recognition.onend = () => {
    // If commands are still enabled globally, restart the mic engine
    if (voiceCommandsEnabled) {
      if (recognitionRestartLock) return;
      
      recognitionRestartLock = true;
      // Add slight delay to avoid CPU loops or system errors
      setTimeout(() => {
        if (voiceCommandsEnabled) {
          try {
            recognition.start();
          } catch(err) {
            console.error("Failed to restart speech engine", err);
          }
        }
        recognitionRestartLock = false;
      }, 600);
    } else {
      updateMicUI("disabled", "Mic Off");
    }
  };

  // Toggle handler
  els.enableVoiceCommands.addEventListener("change", (e) => {
    toggleVoiceCommands(e.target.checked);
  });

  els.micStatusIndicator.addEventListener("click", () => {
    if (els.enableVoiceCommands.disabled) return;
    const newState = !voiceCommandsEnabled;
    els.enableVoiceCommands.checked = newState;
    toggleVoiceCommands(newState);
  });
}

function toggleVoiceCommands(enabled) {
  voiceCommandsEnabled = enabled;
  if (enabled) {
    speakSystemStatus("Voice commands activated. Say pause, resume, skip, or back.");
    try {
      recognition.start();
    } catch(e) {
      console.warn("Recognition already active.");
    }
  } else {
    speakSystemStatus("Voice commands deactivated.");
    recognition.stop();
    updateMicUI("disabled", "Mic Off");
  }
}

function updateMicUI(state, label) {
  // Widget class maps
  const widgetClass = `mic-status-widget mic-${state}`;
  const zenWidgetClass = `zen-mic-widget mic-${state}`;

  els.micStatusIndicator.className = widgetClass;
  els.micStatusText.innerText = label;

  els.zenMicStatus.className = zenWidgetClass;
  els.zenMicText.innerText = `Voice commands: ${label}`;
}

/**
 * Pattern-matches and routes spoken vocal phrases to active app functions
 */
function parseVoiceCommand(phrase) {
  let matched = false;
  let commandAction = "";

  // Pausing keywords
  if (phrase.includes("pause") || phrase.includes("stop timer") || phrase.includes("stop flow") || phrase.includes("wait")) {
    if (timerEngine.state === "running") {
      togglePlayPause();
      commandAction = "Pause Flow";
      matched = true;
    }
  }
  // Resuming keywords
  else if (phrase.includes("resume") || phrase.includes("play") || phrase.includes("continue") || phrase.includes("go") || phrase.includes("start")) {
    if (timerEngine.state === "paused") {
      togglePlayPause();
      commandAction = "Resume Flow";
      matched = true;
    }
  }
  // Skipping keywords
  else if (phrase.includes("skip") || phrase.includes("next") || phrase.includes("forward")) {
    if (timerEngine.state !== "idle") {
      skipBlock();
      commandAction = "Skip Pose";
      matched = true;
    }
  }
  // Reverting keywords
  else if (phrase.includes("back") || phrase.includes("previous") || phrase.includes("reverse")) {
    if (timerEngine.state !== "idle") {
      previousBlock();
      commandAction = "Previous Pose";
      matched = true;
    }
  }

  if (matched) {
    showVoiceAlertToast(commandAction);
  } else {
    // Provide a soft, subtle vibration or processing feedback in log
    console.log("No valid command match for input stream.");
    updateMicUI("listening", "Listening");
  }
}

function showVoiceAlertToast(actionName) {
  // Audio recognition chime sweep
  AmbientSynth.init();
  const now = AmbientSynth.ctx.currentTime;
  const osc = AmbientSynth.ctx.createOscillator();
  const gainNode = AmbientSynth.ctx.createGain();
  osc.frequency.setValueAtTime(880, now);
  osc.frequency.exponentialRampToValueAtTime(1320, now + 0.15); // gentle chirp
  gainNode.gain.setValueAtTime(0.08, now);
  gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
  osc.connect(gainNode);
  gainNode.connect(AmbientSynth.ctx.destination);
  osc.start(now);
  osc.stop(now + 0.2);

  // Flash UI toast banner
  els.voiceCommandAlertText.innerText = `Command: "${actionName}" Understood!`;
  els.voiceCommandAlert.classList.remove("hidden");

  setTimeout(() => {
    els.voiceCommandAlert.classList.add("hidden");
    if (voiceCommandsEnabled) {
      updateMicUI("listening", "Listening");
    }
  }, 2200);
}

// ==========================================================================
// 8. Event Listeners Configuration (Dashboard Controls)
// ==========================================================================
function setupEventListeners() {
  // Setup Range Slider Dynamic Value indicator
  els.intervalDurationRange.addEventListener("input", (e) => {
    els.durationRangeVal.innerText = `${e.target.value}s`;
  });

  // Submit Handler for Add Custom Interval Form
  els.addIntervalForm.addEventListener("submit", (e) => {
    e.preventDefault();
    
    // Extract input parameters
    const name = els.intervalName.value.trim();
    const duration = parseInt(els.intervalDurationRange.value);
    
    // Segmented Toggle Extraction
    const type = document.querySelector('input[name="intervalType"]:checked').value;
    const sound = els.intervalSound.value;

    const newInterval = {
      id: "custom-" + Math.random().toString(36).substr(2, 9),
      name,
      type,
      duration,
      sound
    };

    activeRoutine.intervals.push(newInterval);
    saveRoutineToStorage();
    renderRoutineStack();

    // Soft chime feedback + Reset form inputs
    AmbientSynth.playChimes();
    els.intervalName.value = "";
    els.intervalName.focus();
  });

  // Clear entire working routine
  els.clearRoutineBtn.addEventListener("click", () => {
    if (confirm("Are you sure you want to clear this routine? This will empty all pose blocks.")) {
      activeRoutine.intervals = [];
      saveRoutineToStorage();
      renderRoutineStack();
      AmbientSynth.playGong();
    }
  });

  // Dashboard Start Button
  els.startZenBtn.addEventListener("click", () => {
    startFlow();
  });

  // Zen Overlay Buttons
  els.zenPlayPauseBtn.addEventListener("click", togglePlayPause);
  els.zenSkipBtn.addEventListener("click", skipBlock);
  els.zenBackBtn.addEventListener("click", previousBlock);
  els.zenExitBtn.addEventListener("click", () => {
    if (confirm("Exit active flow? This will stop the timer and return to the dashboard.")) {
      closeZenOverlay();
      speakSpeech("Zen flow canceled.");
    }
  });

  // Sound Synth Test triggers
  els.testBowlBtn.addEventListener("click", () => AmbientSynth.playBowl());
  els.testGongBtn.addEventListener("click", () => AmbientSynth.playGong());
  els.testChimesBtn.addEventListener("click", () => AmbientSynth.playChimes());
}

// ==========================================================================
// 9. Offline Service Worker & PWA Install Prompts
// ==========================================================================
function registerServiceWorker() {
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js")
        .then((reg) => console.log("[PWA Service Worker] Registered successfully", reg.scope))
        .catch((err) => console.warn("[PWA Service Worker] Registration failed", err));
    });
  }

  // Handle Standalone Installer Prompts
  let deferredPrompt;
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault(); // Prevent standard mini-infobar on android
    deferredPrompt = e;
    els.pwaInstallBtn.style.display = "inline-flex"; // Expose glass install button
  });

  els.pwaInstallBtn.addEventListener("click", () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    deferredPrompt.userChoice.then((choiceResult) => {
      if (choiceResult.outcome === "accepted") {
        console.log("User accepted PWA installation prompt.");
      }
      els.pwaInstallBtn.style.display = "none";
      deferredPrompt = null;
    });
  });
}

// Initialize on DOM ready
document.addEventListener("DOMContentLoaded", initApp);

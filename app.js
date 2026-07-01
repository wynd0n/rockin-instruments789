// Global Web Audio Context for realistic dynamic instrument synthesis
let audioCtx = null;

function initAudio() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
}

// Dynamic Tone Synthesis Methods (No external sound file dependency)
function playTone(freq, type, duration, fuzz = false) {
  initAudio();
  const osc = audioCtx.createOscillator();
  const gainNode = audioCtx.createGain();
  
  osc.type = type;
  osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
  
  gainNode.gain.setValueAtTime(0.3, audioCtx.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
  
  if (fuzz) {
    // Guitar distortion effect simulated by wave shaper or triangle/saw combo
    const distortion = audioCtx.createWaveShaper();
    distortion.curve = makeDistortionCurve(400);
    distortion.oversample = '4x';
    osc.connect(distortion);
    distortion.connect(gainNode);
  } else {
    osc.connect(gainNode);
  }
  
  gainNode.connect(audioCtx.destination);
  osc.start();
  osc.stop(audioCtx.currentTime + duration);
}

function makeDistortionCurve(amount) {
  const k = typeof amount === 'number' ? amount : 50;
  const n_samples = 44100;
  const curve = new Float32Array(n_samples);
  const deg = Math.PI / 180;
  for (let i = 0 ; i < n_samples; ++i ) {
    const x = (i * 2) / n_samples - 1;
    curve[i] = (3 + k) * x * 20 * deg / (Math.PI + k * Math.abs(x));
  }
  return curve;
}

// Dynamic Atmosphere Demos
function playIntroChord() {
  initAudio();
  // Plays a beautiful lush ambient triad depending on current theme mood
  const body = document.body;
  if (body.classList.contains('theme-rock')) {
    playTone(110, 'sawtooth', 1.5, true); // Low Power E chord
    playTone(165, 'sawtooth', 1.5, true);
    playTone(220, 'sawtooth', 1.5, true);
  } else if (body.classList.contains('theme-pop')) {
    playTone(261.63, 'sine', 1.2); // Bright C chord
    playTone(329.63, 'sine', 1.2);
    playTone(392.00, 'sine', 1.2);
    playTone(523.25, 'sine', 1.2);
  } else if (body.classList.contains('theme-jazz')) {
    playTone(146.83, 'triangle', 2.0); // Smooth D min 7 chord
    playTone(220.00, 'triangle', 2.0);
    playTone(293.66, 'triangle', 2.0);
    playTone(349.23, 'triangle', 2.0);
  } else {
    playTone(196.00, 'sine', 2.5); // Classical pristine G major
    playTone(246.94, 'sine', 2.5);
    playTone(293.66, 'sine', 2.5);
    playTone(392.00, 'sine', 2.5);
  }
  showToast('Sonic Atmosphere Loaded', 'Playing active theme resonance frequencies!');
}

// Dynamic individual instrument triggers
function playInstrumentDemo(type) {
  if (type === 'guitar') {
    playTone(196.00, 'sawtooth', 0.8, true); // Distorted G note
    playTone(220.00, 'sawtooth', 0.9, true); // Distorted A note
  } else if (type === 'keyboard') {
    playTone(349.23, 'sine', 0.4); // Bright Synth F note
    playTone(392.00, 'sine', 0.4); // Bright Synth G note
  } else if (type === 'drum') {
    // Kick Drum impact
    playTone(60, 'sine', 0.15);
    // Snare Burst
    setTimeout(() => playTone(180, 'triangle', 0.08), 120);
  } else if (type === 'sax') {
    // Warm Sax dynamic vibrato note
    playTone(293.66, 'triangle', 1.5);
  } else if (type === 'synthalord') {
    // Futuristic Arpeggio sweep
    playTone(220.00, 'sawtooth', 0.2);
    setTimeout(() => playTone(329.63, 'sawtooth', 0.2), 150);
    setTimeout(() => playTone(440.00, 'sawtooth', 0.2), 300);
    setTimeout(() => playTone(659.25, 'sawtooth', 0.4), 450);
  }
}

// Interactive Video Mock Setup
function activateVideoMock() {
  const thumb = document.getElementById('video-thumbnail');
  const interactiveSynth = document.getElementById('interactive-synth-player');
  thumb.classList.add('opacity-0', 'pointer-events-none');
  interactiveSynth.classList.remove('hidden');
  playPianoTriad('C4');
  showToast('Piano Tutorial Mode', 'Click white keys to dynamically play chords live!');
}

// Reset video player
function resetVideoPlayer(e) {
  e.stopPropagation();
  const thumb = document.getElementById('video-thumbnail');
  const interactiveSynth = document.getElementById('interactive-synth-player');
  thumb.classList.remove('opacity-0', 'pointer-events-none');
  interactiveSynth.classList.add('hidden');
}

// Helper to synthesize major triads
function playPianoTriad(note) {
  if (note === 'C4') {
    playTone(261.63, 'sine', 0.8);
    playTone(329.63, 'sine', 0.8);
    playTone(392.00, 'sine', 0.8);
  } else if (note === 'D4') {
    playTone(293.66, 'sine', 0.8);
    playTone(349.23, 'sine', 0.8);
    playTone(440.00, 'sine', 0.8);
  } else if (note === 'E4') {
    playTone(329.63, 'sine', 0.8);
    playTone(392.00, 'sine', 0.8);
    playTone(493.88, 'sine', 0.8);
  } else if (note === 'F4') {
    playTone(349.23, 'sine', 0.8);
    playTone(440.00, 'sine', 0.8);
    playTone(523.25, 'sine', 0.8);
  } else if (note === 'G4') {
    playTone(392.00, 'sine', 0.8);
    playTone(493.88, 'sine', 0.8);
    playTone(587.33, 'sine', 0.8);
  } else if (note === 'A4') {
    playTone(440.00, 'sine', 0.8);
    playTone(523.25, 'sine', 0.8);
    playTone(659.25, 'sine', 0.8);
  }
}

// Map Hud dynamic updating
function selectMapPin(shortName, fullName, address, desc) {
  document.getElementById('hud-store-name').innerText = fullName;
  document.getElementById('hud-store-address').innerText = address;
  document.getElementById('hud-store-desc').innerText = desc;
  playTone(440.00, 'sine', 0.15); // Audio feedback
  showToast('Store Selected', `Highlighted branch: ${shortName}`);
}

// RSVP Schedule
function rsvpShow(showName) {
  playTone(523.25, 'sine', 0.1);
  showToast('RSVP Ticket Confirmed!', `You have reserved 1 ticket for: Upcoming Live Events: ${showName}`);
}

// Modal Instrument dynamic setup
function openDetailsModal(instrument) {
  const modal = document.getElementById('details-modal');
  const title = document.getElementById('modal-title');
  const desc = document.getElementById('modal-desc');
  const price = document.getElementById('modal-price');
  const specs = document.getElementById('modal-specs');
  
  if (instrument === 'guitar') {
    title.innerText = 'Curated Stratocaster - Crimson Beast';
    desc.innerText = 'A performance-oriented custom design featuring active pickups, highly balanced mahogany back body, rosewood fingerboard, and a fast-play neck configuration.';
    price.innerText = '$1,499.00';
    specs.innerHTML = `
      <li>Pickups: Dual humbucking dynamic active coils</li>
      <li>Fretboard: Bound select Indian Rosewood (12" radius)</li>
      <li>Hardware: Floyd Rose double locking locking system</li>
      <li>Body: Solid lightweight lightweight African Mahogany</li>
    `;
  } else if (instrument === 'keyboard') {
    title.innerText = 'Cascade 61-Key Synth Workstation';
    desc.innerText = 'The absolute gold standard workstation for dynamic live play and deep synthesized pad creation. Features complete MIDI interface capability and high latency processing.';
    price.innerText = '$1,199.00';
    specs.innerHTML = `
      <li>Keys: 61 standard tactile velocity-sensitive keys</li>
      <li>Preset Sounds: 400 modern pop, rock, and ambient layers</li>
      <li>Connectivity: USB-C MIDI and stereo TRS outputs</li>
      <li>Weight: Highly portable 4.2 kg build frame</li>
    `;
  } else if (instrument === 'drum') {
    title.innerText = 'Classic Birch Shell Pack Drum Kit';
    desc.innerText = 'Authentic retro warm shell dynamics designed for both professional live stadium acts and intimate jazz café acoustics.';
    price.innerText = '$1,899.00';
    specs.innerHTML = `
      <li>Material: Premium selected North American Birch</li>
      <li>Hardware: Chrome plated classic triple-flanged hoops</li>
      <li>Included: 22" Bass, 10" & 12" Toms, 16" Floor Tom</li>
      <li>Heads: Evans custom oil dampened responsive heads</li>
    `;
  } else if (instrument === 'sax') {
    title.innerText = 'Elite Brass Alto Saxophone';
    desc.innerText = 'Highly polished classic golden brass saxophone with precision crafted sound pads and key pivots to enable effortless smooth vibratos.';
    price.innerText = '$2,399.00';
    specs.innerHTML = `
      <li>Structure: Hand engraved lacquered gold brass body</li>
      <li>Tone Key: High F# auxiliary key standard</li>
      <li>Pads: Italian leather with metal resonators</li>
      <li>Mouthpiece: Custom professional hard rubber facing</li>
    `;
  }
  
  modal.classList.remove('hidden');
}

function closeDetailsModal() {
  document.getElementById('details-modal').classList.add('hidden');
}

function addInstrumentToCart() {
  closeDetailsModal();
  playTone(523.25, 'sine', 0.2);
  showToast('Order Received!', 'Our luthier is preparing your personalized setup package.');
}

// Dynamic Theme Swapping
function setTheme(theme) {
  const body = document.body;
  body.className = 'min-h-screen'; // Reset
  
  // Update Active Navigation Button Class Styles
  const buttons = ['rock', 'pop', 'jazz', 'classical'];
  buttons.forEach(b => {
    const btn = document.getElementById(`btn-theme-${b}`);
    if (b === theme) {
      btn.className = 'px-3 py-1.5 rounded-full text-xs font-bold uppercase transition-all duration-300 bg-red-600 text-white shadow-sm';
    } else {
      btn.className = 'px-3 py-1.5 rounded-full text-xs font-bold uppercase transition-all duration-300 text-theme-muted hover:text-theme-main';
    }
  });

  // Apply New theme Class
  body.classList.add(`theme-${theme}`);

  // Change Headline and graphic context dynamically
  const headline = document.getElementById('hero-headline');
  const subheadline = document.getElementById('hero-subheadline');
  const graphicName = document.getElementById('hero-graphic-name');
  const graphicTag = document.getElementById('hero-graphic-tag');

  if (theme === 'rock') {
    headline.innerHTML = 'Unleash Your <span class="text-red-500 block lg:inline">True Sound</span>';
    subheadline.innerText = 'Welcoming all levels of players. Explore curated masterpiece instruments crafted for your personal creative expression and aesthetic mood.';
    graphicName.innerText = 'Rock Concert Stage';
    graphicTag.innerText = 'Active Vibe';
  } else if (theme === 'pop') {
    headline.innerHTML = 'Vibrant Beat, <span class="text-pink-500 block lg:inline">Infinite Pop Energy</span>';
    subheadline.innerText = 'Discover custom electronic keyboards and lightweight workstations configured for dynamic high-tempo chart topping pop creations.';
    graphicName.innerText = 'Bright Synthesizer';
    graphicTag.innerText = 'Dynamic Pop Mode';
  } else if (theme === 'jazz') {
    headline.innerHTML = 'Smoky Nuances, <span class="text-amber-500 block lg:inline">Timeless Harmonies</span>';
    subheadline.innerText = 'Immerse your acoustics in deep brass warmth and warm birch shell drum rhythms. Curated specifically for elite jazz lounge sessions.';
    graphicName.innerText = 'Lush Sax Solo';
    graphicTag.innerText = 'Smoky Jazz Mode';
  } else if (theme === 'classical') {
    headline.innerHTML = 'Pristine Majesty, <span class="text-amber-700 block lg:inline">Classical Prestige</span>';
    subheadline.innerText = 'The choice of masters. Discover grand piano keybeds and orchestral brass instruments crafted with vintage centuries-old resonance standards.';
    graphicName.innerText = 'Royal Grand Piano';
    graphicTag.innerText = 'Serene Classic Mode';
  }

  updateHeroGraphics(theme);
  playIntroChord();
}

// Drawing dynamic vector SVG graphic elements inside Hero Panel
function updateHeroGraphics(theme) {
  const container = document.getElementById('svg-theme-graphics');
  if (!container) return;
  container.innerHTML = ''; // Reset

  if (theme === 'rock') {
    container.innerHTML = `
      <!-- Glowing Rock Electric Guitar Outline with Sparks -->
      <circle cx="200" cy="200" r="140" fill="none" stroke="rgba(239, 68, 68, 0.15)" stroke-width="2" class="pulse-layer"/>
      <path d="M120,280 L280,120 M140,240 L260,120" stroke="#ef4444" stroke-width="4" stroke-linecap="round"/>
      <path d="M260,120 L270,100 L290,120 L270,130 Z" fill="#f59e0b" stroke="#ef4444" stroke-width="2"/>
      <circle cx="150" cy="250" r="15" fill="none" stroke="#ef4444" stroke-width="3"/>
      <line x1="120" y1="280" x2="280" y2="120" stroke="#fff" stroke-width="1.5"/>
      <!-- Star/Sparks -->
      <path d="M300,160 L305,175 L320,180 L305,185 L300,200 L295,185 L280,180 L295,175 Z" fill="#f59e0b"/>
      <path d="M90,200 L95,205 L110,210 L95,215 L90,230 L85,215 L70,210 L85,205 Z" fill="#ef4444"/>
    `;
  } else if (theme === 'pop') {
    container.innerHTML = `
      <!-- Pop Synthesizer with Sound Wave Sparkles -->
      <circle cx="200" cy="200" r="140" fill="none" stroke="rgba(236, 72, 153, 0.15)" stroke-width="2" class="pulse-layer"/>
      <rect x="80" y="160" width="240" height="80" rx="6" fill="none" stroke="#ec4899" stroke-width="4"/>
      <!-- Keyboard layout inside -->
      <line x1="110" y1="160" x2="110" y2="240" stroke="#ec4899" stroke-width="2"/>
      <line x1="140" y1="160" x2="140" y2="240" stroke="#ec4899" stroke-width="2"/>
      <line x1="170" y1="160" x2="170" y2="240" stroke="#ec4899" stroke-width="2"/>
      <line x1="200" y1="160" x2="200" y2="240" stroke="#ec4899" stroke-width="2"/>
      <line x1="230" y1="160" x2="230" y2="240" stroke="#ec4899" stroke-width="2"/>
      <line x1="260" y1="160" x2="260" y2="240" stroke="#ec4899" stroke-width="2"/>
      <line x1="290" y1="160" x2="290" y2="240" stroke="#ec4899" stroke-width="2"/>
      <!-- Black keys -->
      <rect x="125" y="160" width="10" height="45" fill="#f59e0b"/>
      <rect x="155" y="160" width="10" height="45" fill="#f59e0b"/>
      <rect x="185" y="160" width="10" height="45" fill="#f59e0b"/>
      <rect x="215" y="160" width="10" height="45" fill="#f59e0b"/>
      <rect x="245" y="160" width="10" height="45" fill="#f59e0b"/>
      <rect x="275" y="160" width="10" height="45" fill="#f59e0b"/>
    `;
  } else if (theme === 'jazz') {
    container.innerHTML = `
      <!-- Warm Jazz Brass Saxophone Silhouette -->
      <circle cx="200" cy="200" r="140" fill="none" stroke="rgba(217, 119, 6, 0.15)" stroke-width="2" class="pulse-layer"/>
      <path d="M160,80 L160,220 C160,260 200,300 240,300 C270,300 290,280 290,250 C290,230 270,210 250,210 C230,210 210,230 210,250" fill="none" stroke="#d97706" stroke-width="6" stroke-linecap="round"/>
      <line x1="160" y1="100" x2="180" y2="100" stroke="#991b1b" stroke-width="3"/>
      <line x1="160" y1="130" x2="180" y2="130" stroke="#991b1b" stroke-width="3"/>
      <line x1="160" y1="160" x2="180" y2="160" stroke="#991b1b" stroke-width="3"/>
    `;
  } else {
    container.innerHTML = `
      <!-- Classical pristine grand piano keys graphic -->
      <circle cx="200" cy="200" r="140" fill="none" stroke="rgba(180, 83, 9, 0.15)" stroke-width="2" class="pulse-layer"/>
      <path d="M80,120 C80,80 180,80 220,120 C240,140 320,140 320,240 L80,240 Z" fill="none" stroke="#b45309" stroke-width="4"/>
      <rect x="100" y="200" width="200" height="40" fill="none" stroke="#7f1d1d" stroke-width="3"/>
      <line x1="140" y1="200" x2="140" y2="240" stroke="#7f1d1d" stroke-width="2"/>
      <line x1="180" y1="200" x2="180" y2="240" stroke="#7f1d1d" stroke-width="2"/>
      <line x1="220" y1="200" x2="220" y2="240" stroke="#7f1d1d" stroke-width="2"/>
      <line x1="260" y1="200" x2="260" y2="240" stroke="#7f1d1d" stroke-width="2"/>
    `;
  }
}

// Dynamic Toast System
function showToast(title, bodyText) {
  const banner = document.getElementById('toast-banner');
  if (!banner) return;
  document.getElementById('toast-header').innerText = title;
  document.getElementById('toast-body').innerText = bodyText;
  banner.classList.remove('hidden', 'translate-y-10');
  
  // Auto dismiss after 4 seconds
  setTimeout(() => {
    dismissToast();
  }, 4000);
}

function dismissToast() {
  const banner = document.getElementById('toast-banner');
  if (!banner) return;
  banner.classList.add('translate-y-10');
  setTimeout(() => {
    banner.classList.add('hidden');
  }, 300);
}

// Initial setup
window.addEventListener('DOMContentLoaded', () => {
  // Setup dynamic hero vector layers matching Rock theme first
  updateHeroGraphics('rock');
});

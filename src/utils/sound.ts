/**
 * Lightweight zero-dependency Web Audio synthesizer:
 * - Whisper-soft ambient harmonic pad when Sound is toggled ON
 * - Subtle tactile click & slide micro-sounds matching gallery minimalism
 */

let audioCtx: AudioContext | null = null;
let padGain: GainNode | null = null;
let padStarted = false;
let isSoundEnabled = false;

function ensureContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  try {
    if (!audioCtx) {
      const AudioContextCtor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioContextCtor) return null;
      audioCtx = new AudioContextCtor();
    }
    if (audioCtx.state === 'suspended') {
      void audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  } catch {
    return null;
  }
}

function startAmbientPad() {
  const ctx = ensureContext();
  if (!ctx || padStarted) return;
  padStarted = true;

  const master = ctx.createGain();
  master.gain.setValueAtTime(0.0001, ctx.currentTime);

  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(420, ctx.currentTime);

  // Soft open-fifth minimal ambient drone (C3 + G3 + D4)
  const freqs = [130.81, 196.0, 293.66];
  freqs.forEach((freq, idx) => {
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    osc.detune.setValueAtTime((idx - 1) * 3.5, ctx.currentTime);

    const g = ctx.createGain();
    g.gain.setValueAtTime(idx === 2 ? 0.014 : 0.024, ctx.currentTime);

    osc.connect(g);
    g.connect(filter);
    osc.start();
  });

  filter.connect(master);
  master.connect(ctx.destination);
  padGain = master;
}

export function setSoundEnabled(enabled: boolean) {
  isSoundEnabled = enabled;
  try {
    if (enabled) {
      const ctx = ensureContext();
      if (ctx) {
        if (!padStarted) startAmbientPad();
        if (padGain) {
          padGain.gain.cancelScheduledValues(ctx.currentTime);
          padGain.gain.setTargetAtTime(0.45, ctx.currentTime, 0.35);
        }
      }
    } else if (audioCtx && padGain) {
      padGain.gain.cancelScheduledValues(audioCtx.currentTime);
      padGain.gain.setTargetAtTime(0.0001, audioCtx.currentTime, 0.2);
    }
  } catch {
    // Ignore autoplay/AudioContext restrictions silently
  }
}

export function playHoverTick() {
  if (!isSoundEnabled) return;
  const ctx = ensureContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(640, now);
  osc.frequency.exponentialRampToValueAtTime(360, now + 0.028);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(0.018, now + 0.004);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.036);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.04);
}

export function playSlideTick() {
  if (!isSoundEnabled) return;
  const ctx = ensureContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(190, now);
  osc.frequency.exponentialRampToValueAtTime(95, now + 0.055);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(0.028, now + 0.006);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.065);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.07);
}

export function playClickTone() {
  if (!isSoundEnabled) return;
  const ctx = ensureContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(320, now);
  osc.frequency.exponentialRampToValueAtTime(160, now + 0.05);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(0.03, now + 0.005);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.065);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.07);
}

export function playToggleChime(turningOn: boolean) {
  const ctx = ensureContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(turningOn ? 330 : 495, now);
  osc.frequency.exponentialRampToValueAtTime(turningOn ? 523.25 : 261.63, now + 0.14);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(0.024, now + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.2);
}

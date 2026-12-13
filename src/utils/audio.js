// Gentle, copyright-free Web Audio API music-box chime loop.
// Never autoplays; starts only after an explicit user interaction.

const NOTES = [
  // Gentle warm music-box waltz motif (Hz, duration in beats)
  { freq: 523.25, dur: 0.5 }, // C5
  { freq: 659.25, dur: 0.5 }, // E5
  { freq: 783.99, dur: 0.75 }, // G5
  { freq: 659.25, dur: 0.5 }, // E5
  { freq: 880.0, dur: 0.75 }, // A5
  { freq: 783.99, dur: 1.0 }, // G5
  { freq: 698.46, dur: 0.5 }, // F5
  { freq: 659.25, dur: 0.5 }, // E5
  { freq: 587.33, dur: 0.75 }, // D5
  { freq: 523.25, dur: 0.5 }, // C5
  { freq: 587.33, dur: 0.75 }, // D5
  { freq: 659.25, dur: 1.25 }, // E5
  { freq: 523.25, dur: 0.5 }, // C5
  { freq: 659.25, dur: 0.5 }, // E5
  { freq: 783.99, dur: 0.75 }, // G5
  { freq: 1046.5, dur: 0.75 }, // C6
  { freq: 987.77, dur: 0.5 }, // B5
  { freq: 880.0, dur: 0.75 }, // A5
  { freq: 783.99, dur: 1.0 }, // G5
  { freq: 659.25, dur: 0.5 }, // E5
  { freq: 587.33, dur: 0.75 }, // D5
  { freq: 523.25, dur: 1.5 }, // C5
];

export class MusicBoxPlayer {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.isPlaying = false;
    this.stepIndex = 0;
    this.timerId = null;
  }

  initContext() {
    if (this.ctx) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    this.ctx = new AudioCtx();
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = 0;
    this.masterGain.connect(this.ctx.destination);
  }

  playNote(freq, durationSec) {
    if (!this.ctx || !this.masterGain || !this.isPlaying) return;
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const overtone = this.ctx.createOscillator();
    const noteGain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    overtone.type = 'triangle';
    overtone.frequency.setValueAtTime(freq * 2, now);

    const overtoneGain = this.ctx.createGain();
    overtoneGain.gain.setValueAtTime(0.08, now);

    noteGain.gain.setValueAtTime(0.0001, now);
    noteGain.gain.exponentialRampToValueAtTime(0.14, now + 0.025);
    noteGain.gain.exponentialRampToValueAtTime(0.0008, now + durationSec * 1.45);

    osc.connect(noteGain);
    overtone.connect(overtoneGain);
    overtoneGain.connect(noteGain);
    noteGain.connect(this.masterGain);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + durationSec * 1.5);
    overtone.stop(now + durationSec * 1.5);
  }

  scheduleNext() {
    if (!this.isPlaying) return;
    const note = NOTES[this.stepIndex % NOTES.length];
    this.stepIndex += 1;
    const durSec = note.dur * 0.56;
    this.playNote(note.freq, durSec);
    this.timerId = window.setTimeout(() => this.scheduleNext(), durSec * 1000);
  }

  async toggle() {
    this.initContext();
    if (!this.ctx) return false;

    if (this.ctx.state === 'suspended') {
      await this.ctx.resume();
    }

    if (this.isPlaying) {
      this.stop();
      return false;
    } else {
      this.start();
      return true;
    }
  }

  start() {
    if (!this.ctx || this.isPlaying) return;
    this.isPlaying = true;
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
    this.masterGain.gain.linearRampToValueAtTime(0.55, now + 0.35);
    this.scheduleNext();
  }

  stop() {
    this.isPlaying = false;
    if (this.timerId) {
      clearTimeout(this.timerId);
      this.timerId = null;
    }
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
      this.masterGain.gain.linearRampToValueAtTime(0, now + 0.25);
    }
  }

  handleVisibility(hidden) {
    if (!this.ctx) return;
    if (hidden && this.isPlaying) {
      if (this.timerId) {
        clearTimeout(this.timerId);
        this.timerId = null;
      }
      this.ctx.suspend().catch(() => {});
    } else if (!hidden && this.isPlaying) {
      this.ctx.resume().then(() => {
        if (!this.timerId && this.isPlaying) {
          this.scheduleNext();
        }
      }).catch(() => {});
    }
  }
}

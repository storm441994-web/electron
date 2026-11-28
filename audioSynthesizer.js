// Web Audio API Sound Synthesizer & Speech Narration for Kids Circuit Platform
class SoundSynthesizer {
  constructor() {
    this.ctx = null;
    this.isMuted = false;
    this.activeOscillators = new Map();
    this.speechSynth = typeof window !== 'undefined' ? window.speechSynthesis : null;
  }

  init() {
    if (!this.ctx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) {
        this.ctx = new AudioContext();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  setMuted(muted) {
    this.isMuted = muted;
    if (muted) {
      this.stopAllContinuous();
      this.stopSpeaking();
    }
  }

  // Arabic / English Speech Narration for Kids (TTS)
  speak(text, lang = 'ar') {
    if (this.isMuted || !this.speechSynth) return;
    this.stopSpeaking();

    try {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = lang === 'ar' ? 'ar-SA' : 'en-US';
      utterance.rate = 0.95; // Friendly, clear pacing for kids
      utterance.pitch = 1.05;

      // Pick Arabic voice if available
      const voices = this.speechSynth.getVoices();
      const voice = voices.find(v => v.lang.startsWith(lang === 'ar' ? 'ar' : 'en'));
      if (voice) {
        utterance.voice = voice;
      }

      this.speechSynth.speak(utterance);
    } catch (e) {}
  }

  stopSpeaking() {
    if (this.speechSynth && this.speechSynth.speaking) {
      this.speechSynth.cancel();
    }
  }

  // Tactile click when connecting a wire or snapping to pin
  playSnap() {
    if (this.isMuted) return;
    this.init();
    if (!this.ctx) return;

    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(800, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(1400, this.ctx.currentTime + 0.05);

      gain.gain.setValueAtTime(0.2, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.05);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + 0.06);
    } catch (e) {}
  }

  // Switch Toggle Click
  playClick() {
    if (this.isMuted) return;
    this.init();
    if (!this.ctx) return;

    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(450, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(150, this.ctx.currentTime + 0.04);

      gain.gain.setValueAtTime(0.25, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.04);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + 0.05);
    } catch (e) {}
  }

  // Buzzer Tone - Continuous or Pulsed
  startBuzzer(id = 'default', freq = 980, type = 'square') {
    if (this.isMuted) return;
    this.init();
    if (!this.ctx) return;

    const key = `buzzer_${id}`;
    if (this.activeOscillators.has(key)) {
      // update frequency smoothly
      try {
        const { osc } = this.activeOscillators.get(key);
        osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
      } catch (e) {}
      return;
    }

    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

      gain.gain.setValueAtTime(0.12, this.ctx.currentTime);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      this.activeOscillators.set(key, { osc, gain });
    } catch (e) {}
  }

  stopBuzzer(id = 'default') {
    const key = `buzzer_${id}`;
    if (this.activeOscillators.has(key)) {
      try {
        const { osc, gain } = this.activeOscillators.get(key);
        gain.gain.linearRampToValueAtTime(0.001, this.ctx.currentTime + 0.03);
        setTimeout(() => {
          try {
            osc.stop();
            osc.disconnect();
          } catch (e) {}
        }, 40);
      } catch (e) {}
      this.activeOscillators.delete(key);
    }
  }

  // DC Motor Whirring hum
  startMotor(id = 'default', speed = 1.0) {
    if (this.isMuted) return;
    this.init();
    if (!this.ctx) return;

    const key = `motor_${id}`;
    if (this.activeOscillators.has(key)) return;

    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(90 * Math.max(0.5, speed), this.ctx.currentTime);

      gain.gain.setValueAtTime(0.08, this.ctx.currentTime);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      this.activeOscillators.set(key, { osc, gain });
    } catch (e) {}
  }

  stopMotor(id = 'default') {
    const key = `motor_${id}`;
    if (this.activeOscillators.has(key)) {
      try {
        const { osc } = this.activeOscillators.get(key);
        osc.stop();
        osc.disconnect();
      } catch (e) {}
      this.activeOscillators.delete(key);
    }
  }

  // Gentle Overload / Burn Pop Sound
  playPop() {
    if (this.isMuted) return;
    this.init();
    if (!this.ctx) return;

    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(220, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(40, this.ctx.currentTime + 0.15);

      gain.gain.setValueAtTime(0.35, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.15);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + 0.16);
    } catch (e) {}
  }

  // Step chime when connecting correct pin in Guided mode
  playStepSuccess() {
    if (this.isMuted) return;
    this.init();
    if (!this.ctx) return;

    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(587.33, this.ctx.currentTime); // D5
      osc.frequency.setValueAtTime(880, this.ctx.currentTime + 0.08); // A5

      gain.gain.setValueAtTime(0.2, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.2);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + 0.22);
    } catch (e) {}
  }

  // Victory Celebration Fanfare for kids
  playCelebration() {
    if (this.isMuted) return;
    this.init();
    if (!this.ctx) return;

    const notes = [
      { f: 523.25, d: 0.12 }, // C5
      { f: 659.25, d: 0.12 }, // E5
      { f: 783.99, d: 0.14 }, // G5
      { f: 1046.5, d: 0.35 }  // C6
    ];

    let t = this.ctx.currentTime;
    notes.forEach(n => {
      try {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(n.f, t);

        gain.gain.setValueAtTime(0.2, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + n.d);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(t);
        osc.stop(t + n.d);
        t += n.d * 0.9;
      } catch (e) {}
    });
  }

  // Police Siren Warble
  playPoliceSiren(duration = 2.0) {
    if (this.isMuted) return;
    this.init();
    if (!this.ctx) return;

    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sawtooth';
      const now = this.ctx.currentTime;
      osc.frequency.setValueAtTime(600, now);
      osc.frequency.linearRampToValueAtTime(1200, now + 0.5);
      osc.frequency.linearRampToValueAtTime(600, now + 1.0);
      osc.frequency.linearRampToValueAtTime(1200, now + 1.5);
      osc.frequency.linearRampToValueAtTime(600, now + 2.0);

      gain.gain.setValueAtTime(0.15, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + duration);
    } catch (e) {}
  }

  // Stop all continuous sound loops
  stopAllContinuous() {
    this.activeOscillators.forEach(({ osc }) => {
      try {
        osc.stop();
        osc.disconnect();
      } catch (e) {}
    });
    this.activeOscillators.clear();
  }
}

export const sound = new SoundSynthesizer();

class ExhaustAudio {
  constructor() {
    this.ctx = null;
    this.osc1 = null;
    this.osc2 = null;
    this.gain = null;
    this.filter = null;
    this.running = false;
  }

  init() {
    if (this.ctx) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    this.ctx = new AudioCtx();

    this.osc1 = this.ctx.createOscillator();
    this.osc2 = this.ctx.createOscillator();
    this.filter = this.ctx.createBiquadFilter();
    this.gain = this.ctx.createGain();

    this.osc1.type = 'sawtooth';
    this.osc2.type = 'triangle';
    this.filter.type = 'lowpass';
    this.filter.frequency.value = 420;
    this.gain.gain.value = 0.001;

    this.osc1.connect(this.filter);
    this.osc2.connect(this.filter);
    this.filter.connect(this.gain);
    this.gain.connect(this.ctx.destination);

    this.osc1.start();
    this.osc2.start();
    this.running = true;
  }

  update(rpm, maxRpm, throttle, soundType = '4t_boreup') {
    if (!this.running || !this.ctx) return;
    if (this.ctx.state === 'suspended') this.ctx.resume();

    const now = this.ctx.currentTime;
    const ratio = Math.min(1, Math.max(0, rpm / maxRpm));
    const is2T = soundType === '2t_superkips';
    const isKarbu = soundType === '4t_karbu';

    // Simulasi limiter "brebet" saat RPM mendekati redline
    const limiterCut = ratio > 0.96 && Math.floor(performance.now() / 42) % 2 === 0;

    // Sedikit fluktuasi idle khas karburator
    const idleFlutter = isKarbu && ratio < 0.25 ? Math.sin(performance.now() * 0.03) * 3.5 : 0;

    const baseFreq = is2T
      ? 58 + ratio * 265
      : (isKarbu ? 34 + ratio * 155 + idleFlutter : 38 + ratio * 172);

    this.osc1.type = 'sawtooth';
    this.osc2.type = is2T ? 'square' : 'triangle';

    this.osc1.frequency.setTargetAtTime(baseFreq, now, 0.03);
    this.osc2.frequency.setTargetAtTime(baseFreq * (is2T ? 2.02 : 0.5), now, 0.03);

    const cutoff = (is2T ? 680 : (isKarbu ? 290 : 340)) + ratio * (throttle ? 1850 : 880);
    this.filter.frequency.setTargetAtTime(cutoff, now, 0.04);

    const targetVol = limiterCut ? 0.015 : (0.03 + ratio * 0.09 + (throttle ? 0.04 : 0));
    this.gain.gain.setTargetAtTime(targetVol, now, 0.03);
  }

  triggerBackfire() {
    if (!this.running || !this.ctx) return;
    const now = this.ctx.currentTime;
    const popOsc = this.ctx.createOscillator();
    const popGain = this.ctx.createGain();
    popOsc.type = 'square';
    popOsc.frequency.setValueAtTime(145, now);
    popOsc.frequency.exponentialRampToValueAtTime(36, now + 0.12);
    popGain.gain.setValueAtTime(0.18, now);
    popGain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
    popOsc.connect(popGain);
    popGain.connect(this.ctx.destination);
    popOsc.start(now);
    popOsc.stop(now + 0.15);
  }

  mute() {
    if (this.gain && this.ctx) {
      this.gain.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.05);
    }
  }
}

window.ExhaustAudio = ExhaustAudio;

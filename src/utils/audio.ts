/**
 * Web Audio API synthesizer for retro chiptune sounds, sound effects, and birthday melody.
 */

class SoundSystem {
  private ctx: AudioContext | null = null;
  private currentSongTimer: number | null = null;
  private isPlayingSong: boolean = false;
  private BPM: number = 145;
  private activeNodes: AudioNode[] = [];

  private initCtx() {
    if (!this.ctx) {
      // Create audio context
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  // Play a simple note with vintage synthesizer retro vibe
  public playNote(freq: number, duration: number, type: OscillatorType = 'square', oscVolume: number = 0.15) {
    this.initCtx();
    if (!this.ctx) return;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

    // Cute envelope
    gain.gain.setValueAtTime(0, this.ctx.currentTime);
    gain.gain.linearRampToValueAtTime(oscVolume, this.ctx.currentTime + 0.02);
    // Exponential decay
    gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + duration);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    this.activeNodes.push(osc, gain);

    osc.start();
    osc.stop(this.ctx.currentTime + duration);
  }

  // A funny monkey scream sound / monkey ooh ooh-aah aah synth
  public playMonkeySound() {
    this.initCtx();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    
    // Series of quick rising bleeps for "uuh uuh eeh eeh"
    const playCheep = (delay: number, duration: number, startF: number, endF: number) => {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(startF, now + delay);
      osc.frequency.exponentialRampToValueAtTime(endF, now + delay + duration);
      
      gain.gain.setValueAtTime(0, now + delay);
      gain.gain.linearRampToValueAtTime(0.25, now + delay + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + delay + duration);
      
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      
      osc.start(now + delay);
      osc.stop(now + delay + duration);
    };

    // "Ooh Ooh Aah Aah"
    playCheep(0, 0.12, 150, 450);
    playCheep(0.18, 0.12, 160, 480);
    playCheep(0.36, 0.15, 250, 750);
    playCheep(0.55, 0.15, 270, 800);
  }

  // Trumpet fanfare blow / dynamic party horn
  public playTrumpetFanfare() {
    this.initCtx();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const playHornNote = (freq: number, delay: number, duration: number) => {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const osc2 = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      // Brass sound is made of sawtooth and triangle waves detuned
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, now + delay);
      
      osc2.type = 'triangle';
      osc2.frequency.setValueAtTime(freq * 1.006, now + delay); // slight detuning

      gain.gain.setValueAtTime(0, now + delay);
      gain.gain.linearRampToValueAtTime(0.12, now + delay + 0.03);
      gain.gain.setValueAtTime(0.12, now + delay + duration - 0.05);
      gain.gain.linearRampToValueAtTime(0.0001, now + delay + duration);

      osc.connect(gain);
      osc2.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now + delay);
      osc2.start(now + delay);
      osc.stop(now + delay + duration);
      osc2.stop(now + delay + duration);
    };

    // Ba-da-ba-DAAA! fanfare
    const root = 349.23; // F4
    const tempo = 0.16;
    playHornNote(root, 0, tempo);
    playHornNote(root * 1.25, tempo, tempo); // A4
    playHornNote(root, tempo * 2, tempo); // F4
    playHornNote(root * 1.5, tempo * 3, tempo * 3); // C5 (held)
  }

  // Laser zap sound for random interactions
  public playLaserZap() {
    this.initCtx();
    if (!this.ctx) return;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    const now = this.ctx.currentTime;
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(1200, now);
    osc.frequency.exponentialRampToValueAtTime(80, now + 0.35);

    gain.gain.setValueAtTime(0.2, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start();
    osc.stop(now + 0.35);
  }

  // Firework explosion pop sound (white noise synthesized)
  public playExplosionSound() {
    this.initCtx();
    if (!this.ctx || !this.ctx.createDelay) return;

    const now = this.ctx.currentTime;
    const bufferSize = this.ctx.sampleRate * 0.8; // 0.8 seconds duration
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);

    // Fill buffer with random noise for explosive sound
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    // Filter to make it sound bassy and deep like a firework explosion
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1000, now);
    filter.frequency.exponentialRampToValueAtTime(10, now + 0.6);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.3, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.7);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);

    noise.start(now);
    noise.stop(now + 0.8);
  }

  // Retro slide whistle (squeak / party sound)
  public playSlideWhistle() {
    this.initCtx();
    if (!this.ctx) return;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const now = this.ctx.currentTime;

    osc.type = 'sine';
    osc.frequency.setValueAtTime(300, now);
    osc.frequency.exponentialRampToValueAtTime(900, now + 0.3);
    osc.frequency.linearRampToValueAtTime(200, now + 0.6);

    gain.gain.setValueAtTime(0.15, now);
    gain.gain.setValueAtTime(0.15, now + 0.4);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.6);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start();
    osc.stop(now + 0.6);
  }

  // Applaus / crowd applause synthesizer
  public playApplause() {
    this.initCtx();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    // Series of rapid pops to simulate random claps
    const totalClappingTime = 2.0;
    
    for (let i = 0; i < 45; i++) {
      const delay = Math.random() * totalClappingTime;
      const pitchOffset = Math.random() * 250 + 120;
      const duration = 0.05 + Math.random() * 0.06;

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(pitchOffset, now + delay);
      osc.frequency.exponentialRampToValueAtTime(10, now + delay + duration);

      gain.gain.setValueAtTime(0.0, now + delay);
      gain.gain.linearRampToValueAtTime(0.08, now + delay + 0.002);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + delay + duration);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now + delay);
      osc.stop(now + delay + duration);
    }
  }

  // Melodic sequence for the cute "Cumpleaños Feliz" retro techno-pop song
  // Notes in Hz: C4-261.63, D4-293.66, E4-329.63, F4-349.23, G4-392.00, A4-440.00, B4-493.88, C5-523.25, D5-587.33, E5-659.25, F5-698.46
  private getBirthdayMelody() {
    const C4 = 261.63, D4 = 293.66, E4 = 329.63, F4 = 349.23, G4 = 392.00, A4 = 440.00, Bb4 = 466.16, B4 = 493.88;
    const C5 = 523.25, D5 = 587.33, E5 = 659.25, F5 = 698.46, G5 = 783.99, A5 = 880.00;

    // Arranged as pairs [noteFrequency, beatCount]
    // 1 beat = 0.28 seconds
    return [
      [G4, 0.75], [G4, 0.25], [A4, 1], [G4, 1], [C5, 1], [B4, 2],
      [0, 0.5], // rest
      [G4, 0.75], [G4, 0.25], [A4, 1], [G4, 1], [D5, 1], [C5, 2],
      [0, 0.5],
      [G4, 0.75], [G4, 0.25], [G5, 1], [E5, 1], [C5, 1], [B4, 1], [A4, 1.5],
      [0, 0.5],
      [F5, 0.75], [F5, 0.25], [E5, 1], [C5, 1], [D5, 1], [C5, 2],
      [0, 1]
    ];
  }

  // Simple bass rhythm to make the song funny and "divertida"
  private getBirthdayBassline() {
    const C3 = 130.81, G2 = 98.00, F2 = 87.31, G3 = 196.00, C2 = 65.41;
    // Rhythmic bass notes running in loop alongside melody
    return [
      C3, C3, C3, C3, G2, G2, G2, G2,
      G2, G2, G2, G2, C3, C3, C3, C3,
      C3, C3 & 1.5, C3, C3, F2, F2, F2, F2,
      G2, G2, G2, G2, C3, C3, G2, C2
    ];
  }

  // Starts the interactive dancing theme sequence
  public playBirthdaySongSong() {
    this.initCtx();
    if (this.isPlayingSong || !this.ctx) return;

    this.isPlayingSong = true;
    const melody = this.getBirthdayMelody();
    const bassline = this.getBirthdayBassline();

    let beatDuration = 60 / this.BPM; // beats per second ~ 0.41s
    let elapsedTimes = 0;
    
    let melodyIndex = 0;
    let bassIndex = 0;

    const playStep = () => {
      if (!this.isPlayingSong || !this.ctx) return;

      const now = this.ctx.currentTime;
      
      // Play bassline step on every main beat
      if (elapsedTimes % 1 === 0) {
        const bassFreq = bassline[bassIndex % bassline.length];
        this.playNote(bassFreq, beatDuration * 0.9, 'triangle', 0.18);
        bassIndex++;

        // Hilarious simulated drum clap/hihat synthesizer
        if (elapsedTimes % 2 === 1) {
          // Play synth-snare bleep
          const snareOsc = this.ctx.createOscillator();
          const snareGain = this.ctx.createGain();
          snareOsc.type = 'triangle';
          snareOsc.frequency.setValueAtTime(80, now);
          snareOsc.frequency.exponentialRampToValueAtTime(10, now + 0.08);
          snareGain.gain.setValueAtTime(0.08, now);
          snareGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.08);
          snareOsc.connect(snareGain);
          snareGain.connect(this.ctx.destination);
          snareOsc.start();
          snareOsc.stop(now + 0.08);
        }
      }

      // Play melody
      const currentNote = melody[melodyIndex];
      const freq = currentNote[0] as number;
      const beats = currentNote[1] as number;
      
      if (freq > 0) {
        // Double synthesizers for standard/fun sound
        this.playNote(freq, beats * beatDuration * 0.95, 'sawtooth', 0.10);
        // Harmonics
        this.playNote(freq * 1.5, beats * beatDuration * 0.7, 'sine', 0.05);
      }

      melodyIndex = (melodyIndex + 1) % melody.length;
      
      // Schedule next melodic note based on its beats length
      this.currentSongTimer = window.setTimeout(playStep, beats * beatDuration * 1000);
      elapsedTimes += beats;
    };

    playStep();
  }

  public stopBirthdaySong() {
    this.isPlayingSong = false;
    if (this.currentSongTimer) {
      clearTimeout(this.currentSongTimer);
      this.currentSongTimer = null;
    }
  }

  public isSongPlaying(): boolean {
    return this.isPlayingSong;
  }
}

export const soundSystem = new SoundSystem();


class SoundManager {
  private ctx: AudioContext | null = null;

  private init() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
  }

  playCorrect() {
    this.init();
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(523.25, this.ctx.currentTime); // C5
    osc.frequency.exponentialRampToValueAtTime(1046.50, this.ctx.currentTime + 0.1); // C6
    
    gain.gain.setValueAtTime(0.1, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.3);
    
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    
    osc.start();
    osc.stop(this.ctx.currentTime + 0.3);
  }

  playWrong() {
    this.init();
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    
    osc.type = 'square';
    osc.frequency.setValueAtTime(150, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(100, this.ctx.currentTime + 0.2);
    
    gain.gain.setValueAtTime(0.1, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.2);
    
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    
    osc.start();
    osc.stop(this.ctx.currentTime + 0.2);
  }

  playTrumpet() {
    this.init();
    if (!this.ctx) return;
    
    // A more complex fanfare sequence: C4, G4, C5, E5, G5
    const notes = [
      { f: 261.63, t: 0 },    // C4
      { f: 392.00, t: 0.15 }, // G4
      { f: 523.25, t: 0.3 },  // C5
      { f: 659.25, t: 0.45 }, // E5
      { f: 783.99, t: 0.6 }   // G5 (Longer)
    ];

    notes.forEach((note, i) => {
      const osc = this.ctx!.createOscillator();
      const gain = this.ctx!.createGain();
      const filter = this.ctx!.createBiquadFilter();

      // Sawtooth is great for brassy sounds
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(note.f, this.ctx!.currentTime + note.t);
      
      // Filter to make it sound less like a "buzz" and more like a trumpet
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(2000, this.ctx!.currentTime + note.t);
      filter.frequency.exponentialRampToValueAtTime(500, this.ctx!.currentTime + note.t + 0.5);

      const duration = i === notes.length - 1 ? 1.0 : 0.3;
      
      gain.gain.setValueAtTime(0, this.ctx!.currentTime + note.t);
      gain.gain.linearRampToValueAtTime(0.1, this.ctx!.currentTime + note.t + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx!.currentTime + note.t + duration);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx!.destination);

      osc.start(this.ctx!.currentTime + note.t);
      osc.stop(this.ctx!.currentTime + note.t + duration);
    });
  }
}

export const soundManager = new SoundManager();

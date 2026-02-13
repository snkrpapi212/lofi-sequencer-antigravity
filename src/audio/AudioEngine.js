import { createKick, createSnare, createHiHat, createChord, createLoFiEffect } from './SoundGenerator';

/**
 * Main Audio Engine for the Sequencer
 */
export class AudioEngine {
  constructor() {
    this.context = null;
    this.masterGain = null;
    this.compressor = null;
    this.bitcrusher = null;
    this.tempo = 85;
    this.isPlaying = false;
    this.currentStep = 0;
    this.schedulerInterval = null;
    this.lookahead = 25.0; // ms
    this.scheduleAheadTime = 0.1; // seconds
    this.nextNoteTime = 0.0;
    this.pattern = null;
    this.onStepChange = null;
  }

  /**
   * Initialize the audio context and routing
   */
  init() {
    if (this.context) return;
    
    this.context = new (window.AudioContext || window.webkitAudioContext)();
    
    this.masterGain = this.context.createGain();
    this.masterGain.gain.value = 0.5; // -6dB approx
    
    this.compressor = this.context.createDynamicsCompressor();
    this.compressor.threshold.setValueAtTime(-20, this.context.currentTime);
    this.compressor.ratio.setValueAtTime(4, this.context.currentTime);
    this.compressor.attack.setValueAtTime(0.003, this.context.currentTime);
    this.compressor.release.setValueAtTime(0.25, this.context.currentTime);
    
    this.bitcrusher = createLoFiEffect(this.context);
    
    // Routing: Source -> Bitcrusher -> Gain -> Compressor -> Destination
    // Note: Sounds will connect to bitcrusher
    this.bitcrusher.connect(this.masterGain);
    this.masterGain.connect(this.compressor);
    this.compressor.connect(this.context.destination);
  }

  /**
   * Start the sequencer
   * @param {Object} pattern - Current sequencer pattern
   * @param {Function} onStepChange - Callback for UI updates
   */
  start(pattern, onStepChange) {
    this.init();
    if (this.context.state === 'suspended') {
      this.context.resume();
    }
    
    this.isPlaying = true;
    this.pattern = pattern;
    this.onStepChange = onStepChange;
    this.nextNoteTime = this.context.currentTime;
    this.scheduler();
  }

  /**
   * Stop the sequencer
   */
  stop() {
    this.isPlaying = false;
    clearTimeout(this.schedulerInterval);
    this.currentStep = 0;
  }

  /**
   * Main scheduler loop
   */
  scheduler() {
    // We compare the high-precision audio clock with our next note time.
    // We schedule notes slightly ahead (scheduleAheadTime) to account for 
    // any potential jitter in the setTimeout execution on the main thread.
    // This is the "A Tale of Two Clocks" pattern for precise web audio timing.
    while (this.nextNoteTime < this.context.currentTime + this.scheduleAheadTime) {
      this.scheduleNote(this.currentStep, this.nextNoteTime);
      this.advanceNote();
    }
    // We run the scheduler at a high frequency (25ms) to ensure we don't
    // miss any scheduling window.
    this.schedulerInterval = setTimeout(() => this.scheduler(), this.lookahead);
  }

  /**
   * Advance to the next note
   */
  advanceNote() {
    const secondsPerBeat = 60.0 / this.tempo;
    this.nextNoteTime += 0.25 * secondsPerBeat; // 16th note
    
    this.currentStep++;
    if (this.currentStep === 16) {
      this.currentStep = 0;
    }
    
    if (this.onStepChange) {
      this.onStepChange(this.currentStep);
    }
  }

  /**
   * Schedule sound for a specific step
   * @param {number} step 
   * @param {number} time 
   */
  scheduleNote(step, time) {
    if (!this.pattern) return;

    if (this.pattern.kick[step]) createKick(this.context, time, this.bitcrusher);
    if (this.pattern.snare[step]) createSnare(this.context, time, this.bitcrusher);
    if (this.pattern.hihat[step]) createHiHat(this.context, time, this.bitcrusher);
    if (this.pattern.chord[step]) createChord(this.context, time, this.bitcrusher);
  }

  /**
   * Update BPM
   * @param {number} bpm 
   */
  setTempo(bpm) {
    this.tempo = bpm;
  }

  /**
   * Update current pattern
   * @param {Object} pattern 
   */
  updatePattern(pattern) {
    this.pattern = pattern;
  }
}

export const audioEngine = new AudioEngine();

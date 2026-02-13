/**
 * Utility to create white noise buffer
 * @param {AudioContext} context 
 * @param {number} duration 
 * @returns {AudioBuffer}
 */
export function createNoiseBuffer(context, duration) {
  const bufferSize = context.sampleRate * duration;
  const buffer = context.createBuffer(1, bufferSize, context.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  return buffer;
}

/**
 * Kick Drum sound generator
 * @param {AudioContext} context 
 * @param {number} time 
 * @param {AudioNode} destination 
 */
export function createKick(context, time, destination) {
  const osc = context.createOscillator();
  const oscGain = context.createGain();
  
  osc.frequency.setValueAtTime(150, time);
  osc.frequency.exponentialRampToValueAtTime(50, time + 0.5);
  
  oscGain.gain.setValueAtTime(1, time);
  oscGain.gain.exponentialRampToValueAtTime(0.01, time + 0.5);
  
  osc.type = 'sine';
  osc.connect(oscGain);
  oscGain.connect(destination);
  
  osc.start(time);
  osc.stop(time + 0.5);
}

/**
 * Snare Drum sound generator
 * @param {AudioContext} context 
 * @param {number} time 
 * @param {AudioNode} destination 
 */
export function createSnare(context, time, destination) {
  const noise = context.createBufferSource();
  noise.buffer = createNoiseBuffer(context, 0.2);
  
  const noiseFilter = context.createBiquadFilter();
  noiseFilter.type = 'highpass';
  noiseFilter.frequency.value = 1000;
  
  const noiseGain = context.createGain();
  noiseGain.gain.setValueAtTime(1, time);
  noiseGain.gain.exponentialRampToValueAtTime(0.01, time + 0.2);
  
  const osc = context.createOscillator();
  const oscGain = context.createGain();
  osc.frequency.value = 180;
  
  oscGain.gain.setValueAtTime(0.7, time);
  oscGain.gain.exponentialRampToValueAtTime(0.01, time + 0.1);
  
  noise.connect(noiseFilter).connect(noiseGain).connect(destination);
  osc.connect(oscGain).connect(destination);
  
  noise.start(time);
  noise.stop(time + 0.2);
  osc.start(time);
  osc.stop(time + 0.1);
}

/**
 * Hi-Hat sound generator
 * @param {AudioContext} context 
 * @param {number} time 
 * @param {AudioNode} destination 
 */
export function createHiHat(context, time, destination) {
  const noise = context.createBufferSource();
  noise.buffer = createNoiseBuffer(context, 0.05);
  
  const filter = context.createBiquadFilter();
  filter.type = 'highpass';
  filter.frequency.value = 7000;
  filter.Q.value = 1;
  
  const gain = context.createGain();
  gain.gain.setValueAtTime(0.6, time);
  gain.gain.exponentialRampToValueAtTime(0.01, time + 0.05);
  
  noise.connect(filter).connect(gain).connect(destination);
  
  noise.start(time);
  noise.stop(time + 0.05);
}

/**
 * Chord sound generator
 * @param {AudioContext} context 
 * @param {number} time 
 * @param {AudioNode} destination 
 */
export function createChord(context, time, destination) {
  const frequencies = [293.66, 349.23, 523.25]; // D4, F4, C5
  frequencies.forEach(freq => {
    const osc = context.createOscillator();
    const gain = context.createGain();
    
    osc.frequency.value = freq;
    osc.detune.value = Math.random() * 10 - 5;
    osc.type = 'sine';
    
    gain.gain.setValueAtTime(0, time);
    gain.gain.linearRampToValueAtTime(0.15, time + 0.05);
    gain.gain.linearRampToValueAtTime(0.1, time + 0.1);
    gain.gain.setValueAtTime(0.1, time + 0.4);
    gain.gain.linearRampToValueAtTime(0, time + 0.6);
    
    osc.connect(gain).connect(destination);
    
    osc.start(time);
    osc.stop(time + 0.6);
  });
}

/**
 * Bitcrusher effect generator
 * @param {AudioContext} context 
 * @returns {AudioNode}
 */
export function createLoFiEffect(context) {
  // ScriptProcessor is deprecated but specified in requirements
  const bufferSize = 4096;
  const bitcrusher = context.createScriptProcessor(bufferSize, 1, 1);
  const bits = 8;
  const normFreq = 0.5;
  let lastSample = 0;
  let step = 0;
  
  bitcrusher.onaudioprocess = (e) => {
    const input = e.inputBuffer.getChannelData(0);
    const output = e.outputBuffer.getChannelData(0);
    for (let i = 0; i < input.length; i++) {
      step++;
      // We only update the 'lastSample' based on the normFreq.
      // This effectively reduces the sample rate (downsampling).
      if (step % Math.floor(1 / normFreq) === 0) {
        // Quantize the sample value to a fixed number of bits (bit-crushing).
        // Multiplying by 2^bits, rounding, and then dividing back scales 
        // the continuous signal into discrete steps.
        lastSample = Math.floor(input[i] * Math.pow(2, bits)) / Math.pow(2, bits);
      }
      output[i] = lastSample;
    }
  };
  
  return bitcrusher;
}

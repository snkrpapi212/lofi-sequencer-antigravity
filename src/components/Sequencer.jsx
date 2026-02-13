import React, { useState, useEffect, useCallback, useRef } from 'react';
import TrackRow from './TrackRow';
import Controls from './Controls';
import { audioEngine } from '../audio/AudioEngine';
import { 
  INITIAL_PATTERN, 
  LOFI_PRESET, 
  TRAP_PRESET, 
  JAZZ_PRESET, 
  TRACK_NAMES 
} from '../utils/constants';

/**
 * Core Sequencer Component
 */
const Sequencer = () => {
  const [pattern, setPattern] = useState(() => {
    const saved = localStorage.getItem('lofi-sequencer-pattern');
    return saved ? JSON.parse(saved) : { ...INITIAL_PATTERN };
  });
  
  const [isPlaying, setIsPlaying] = useState(false);
  const [tempo, setTempo] = useState(85);
  const [currentStep, setCurrentStep] = useState(-1);
  
  // Ref to track state for keyboard shortcuts without stale closures
  const stateRef = useRef({ isPlaying, pattern, tempo });
  useEffect(() => {
    stateRef.current = { isPlaying, pattern, tempo };
  }, [isPlaying, pattern, tempo]);

  // Sync audio engine pattern
  useEffect(() => {
    audioEngine.updatePattern(pattern);
    localStorage.setItem('lofi-sequencer-pattern', JSON.stringify(pattern));
  }, [pattern]);

  // Sync audio engine tempo
  useEffect(() => {
    audioEngine.setTempo(tempo);
  }, [tempo]);

  /**
   * Toggle playback
   */
  const handleTogglePlay = useCallback(() => {
    if (isPlaying) {
      audioEngine.stop();
      setCurrentStep(-1);
    } else {
      audioEngine.start(pattern, (step) => {
        setCurrentStep(step);
      });
    }
    setIsPlaying(!isPlaying);
  }, [isPlaying, pattern]);

  /**
   * Toggle a specific step
   * @param {string} track 
   * @param {number} stepIndex 
   */
  const handleToggleStep = (track, stepIndex) => {
    setPattern(prev => ({
      ...prev,
      [track]: prev[track].map((val, i) => i === stepIndex ? (val === 1 ? 0 : 1) : val)
    }));
  };

  /**
   * Reset all tracks
   */
  const handleClear = () => {
    setPattern({ ...INITIAL_PATTERN });
  };

  /**
   * Change pattern to preset
   * @param {string} type 
   */
  const handlePresetChange = (type) => {
    switch (type) {
      case 'lofi': setPattern({ ...LOFI_PRESET }); break;
      case 'trap': setPattern({ ...TRAP_PRESET }); break;
      case 'jazz': setPattern({ ...JAZZ_PRESET }); break;
      default: break;
    }
  };

  /**
   * Keyboard Shortcuts
   */
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.code === 'Space') {
        e.preventDefault();
        handleTogglePlay();
      } else if (e.key.toLowerCase() === 'c') {
        handleClear();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleTogglePlay]);

  return (
    <div className="sequencer-container">
      <div className="sequencer-grid">
        <TrackRow 
          name={TRACK_NAMES.KICK} 
          steps={pattern.kick} 
          currentStep={currentStep}
          onToggleStep={(idx) => handleToggleStep('kick', idx)}
        />
        <TrackRow 
          name={TRACK_NAMES.SNARE} 
          steps={pattern.snare} 
          currentStep={currentStep}
          onToggleStep={(idx) => handleToggleStep('snare', idx)}
        />
        <TrackRow 
          name={TRACK_NAMES.HIHAT} 
          steps={pattern.hihat} 
          currentStep={currentStep}
          onToggleStep={(idx) => handleToggleStep('hihat', idx)}
        />
        <TrackRow 
          name={TRACK_NAMES.CHORD} 
          steps={pattern.chord} 
          currentStep={currentStep}
          onToggleStep={(idx) => handleToggleStep('chord', idx)}
        />
      </div>

      <Controls 
        isPlaying={isPlaying}
        tempo={tempo}
        onTogglePlay={handleTogglePlay}
        onTempoChange={setTempo}
        onClear={handleClear}
        onPresetChange={handlePresetChange}
      />
    </div>
  );
};

export default Sequencer;

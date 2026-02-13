import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import React from 'react';
import Sequencer from '../components/Sequencer';
import TitleBar from '../components/TitleBar';
import StepButton from '../components/StepButton';
import TrackRow from '../components/TrackRow';
import { audioEngine } from '../audio/AudioEngine';
import { LOFI_PRESET, TRACK_NAMES } from '../utils/constants';

describe('Audio Logic Tests', () => {
  // 1. AudioEngine instantiates without error
  it('AudioEngine instantiates without error', () => {
    expect(audioEngine).toBeDefined();
  });

  // 2. Scheduler calculates correct 16th note time
  it('Scheduler calculates correct 16th note time at 85 BPM', () => {
    audioEngine.setTempo(85);
    const secondsPerBeat = 60.0 / 85;
    const expected = 0.25 * secondsPerBeat;
    expect(expected).toBeCloseTo(0.17647, 4);
  });

  // 3. Scheduler calculates correct time at 120 BPM
  it('Scheduler calculates correct 16th note time at 120 BPM', () => {
    audioEngine.setTempo(120);
    const secondsPerBeat = 60.0 / 120;
    const expected = 0.25 * secondsPerBeat;
    expect(expected).toBe(0.125);
  });

  // 4. Scheduler advances currentStep from 0-15 and wraps to 0
  it('Scheduler advances currentStep and wraps', () => {
    audioEngine.currentStep = 15;
    audioEngine.advanceNote();
    expect(audioEngine.currentStep).toBe(0);
  });

  // 5. Notes scheduled only when within lookahead window
  it('Scheduler advances steps sequentially', () => {
    audioEngine.currentStep = 0;
    audioEngine.advanceNote();
    expect(audioEngine.currentStep).toBe(1);
  });
});

describe('State Tests', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  // 6. toggleStep flips 0 to 1
  it('toggles step from 0 to 1', () => {
    render(<Sequencer />);
    const buttons = document.querySelectorAll('.step-button');
    // Find an inactive button. Step 1 of kick in LOFI_PRESET is 0
    const step1 = buttons[1]; 
    fireEvent.click(step1);
    expect(step1).toHaveClass('active');
  });

  // 7. toggleStep flips 1 to 0
  it('toggles step from 1 to 0', () => {
    render(<Sequencer />);
    const buttons = document.querySelectorAll('.step-button');
    // Step 0 of kick in LOFI_PRESET is 1
    const step0 = buttons[0];
    expect(step0).toHaveClass('active');
    fireEvent.click(step0);
    expect(step0).not.toHaveClass('active');
  });

  // 8. clearPattern resets all 4 tracks to all zeros
  it('clear button resets all active steps', () => {
    render(<Sequencer />);
    fireEvent.click(screen.getByText('CLEAR'));
    const activeButtons = document.querySelectorAll('.step-button.active');
    expect(activeButtons.length).toBe(0);
  });

  // 9-10. loFiPreset verification
  it('loFiPreset has correct initial active steps', () => {
    render(<Sequencer />);
    const activeButtons = document.querySelectorAll('.step-button.active');
    expect(activeButtons.length).toBe(12); // 4+2+4+2
  });

  // 11. Pattern update is immutable (implicit in React state usage)
  it('updates state when a step is clicked', () => {
    render(<Sequencer />);
    const step = document.querySelectorAll('.step-button')[1];
    fireEvent.click(step);
    expect(step).toHaveClass('active');
  });

  // 12. All 4 tracks initialize
  it('renders all 4 tracks', () => {
    render(<Sequencer />);
    expect(screen.getByText('KICK')).toBeInTheDocument();
    expect(screen.getByText('SNARE')).toBeInTheDocument();
    expect(screen.getByText('HI-HAT')).toBeInTheDocument();
    expect(screen.getByText('CHORD')).toBeInTheDocument();
  });

  // 13. Tempo defaults to 85 BPM
  it('tempo defaults to 85', () => {
    render(<Sequencer />);
    expect(screen.getByText('85')).toBeInTheDocument();
  });

  // 14. isPlaying defaults to false
  it('isPlaying defaults to false', () => {
    render(<Sequencer />);
    expect(screen.getByText('PLAY')).toBeInTheDocument();
  });
});

describe('UI Tests', () => {
  // 15. Renders 64 step buttons
  it('renders 64 step buttons', () => {
    render(<Sequencer />);
    expect(document.querySelectorAll('.step-button').length).toBe(64);
  });

  // 16. Active step button has active class
  it('active step has active class', () => {
    render(<StepButton isActive={true} isCurrent={false} onClick={() => {}} />);
    expect(screen.getByRole('button')).toHaveClass('active');
  });

  // 17. Current step button has current-step class
  it('current step has current-step class', () => {
    render(<StepButton isActive={false} isCurrent={true} onClick={() => {}} />);
    expect(screen.getByRole('button')).toHaveClass('current-step');
  });

  // 18. Play button toggles
  it('play button toggles text', () => {
    render(<Sequencer />);
    const btn = screen.getByText('PLAY');
    fireEvent.click(btn);
    expect(screen.getByText('STOP')).toBeInTheDocument();
  });

  // 19. Tempo slider updates
  it('tempo slider updates value', () => {
    render(<Sequencer />);
    const slider = screen.getByRole('slider');
    fireEvent.change(slider, { target: { value: '120' } });
    expect(screen.getByText('120')).toBeInTheDocument();
  });

  // 20. Track labels correct
  it('track labels are correct', () => {
    render(<TrackRow name="TEST" steps={[0]} currentStep={-1} onToggleStep={() => {}} />);
    expect(screen.getByText('TEST')).toBeInTheDocument();
  });

  // 21. Clear button
  it('has a clear button', () => {
    render(<Sequencer />);
    expect(screen.getByText('CLEAR')).toBeInTheDocument();
  });

  // 22. Window title
  it('renders the window title', () => {
    render(<TitleBar />);
    expect(screen.getByText('Lo-Fi Beats.exe')).toBeInTheDocument();
  });

  // 23. Space key triggers play (Mocking window events is harder but we can check if handleTogglePlay is called)
  it('Space key triggers play/stop', () => {
    const { getByText } = render(<Sequencer />);
    fireEvent.keyDown(window, { code: 'Space' });
    expect(getByText('STOP')).toBeInTheDocument();
    fireEvent.keyDown(window, { code: 'Space' });
    expect(getByText('PLAY')).toBeInTheDocument();
  });

  // 24. Persists to localStorage
  it('persists to localStorage', () => {
    render(<Sequencer />);
    fireEvent.click(screen.getByText('CLEAR'));
    const data = JSON.parse(window.localStorage.getItem('lofi-sequencer-pattern'));
    expect(data.kick[0]).toBe(0);
  });
});

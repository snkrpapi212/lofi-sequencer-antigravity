/**
 * Constants for the Lo-Fi Sequencer
 */

export const STEPS = 16;
export const TRACKS = 4;

export const TRACK_NAMES = {
  KICK: 'KICK',
  SNARE: 'SNARE',
  HIHAT: 'HI-HAT',
  CHORD: 'CHORD',
};

export const INITIAL_PATTERN = {
  kick: Array(STEPS).fill(0),
  snare: Array(STEPS).fill(0),
  hihat: Array(STEPS).fill(0),
  chord: Array(STEPS).fill(0),
};

export const LOFI_PRESET = {
  kick: [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0],
  snare: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
  hihat: [0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0],
  chord: [1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
};

export const TRAP_PRESET = {
  kick: [1, 0, 0, 1, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0],
  snare: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
  hihat: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  chord: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
};

export const JAZZ_PRESET = {
  kick: [1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0],
  snare: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
  hihat: [1, 0, 1, 1, 1, 0, 1, 1, 1, 0, 1, 1, 1, 0, 1, 1],
  chord: [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0],
};

export const COLORS = {
  WIN95_GRAY: '#c0c0c0',
  WIN95_BLUE: '#000080',
  WIN95_LIGHT_BLUE: '#1084d0',
  PURPLE_GLOW: '#a855f7',
  YELLOW_BORDER: '#ffff00',
  BG_DARK: '#1a1a2e',
};

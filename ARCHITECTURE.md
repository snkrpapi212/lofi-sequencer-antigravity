# System Architecture

This document describes the design and implementation details of the Lo-Fi Hip Hop Step Sequencer.

## Component Tree

```text
App
├── RainBackground (Visual Effect)
└── Window95Container (UI Wrapper)
    ├── TitleBar (Window Controls)
    └── Sequencer (Main Controller)
        ├── TrackRow (Kick)
        │   └── StepButton x 16
        ├── TrackRow (Snare)
        │   └── StepButton x 16
        ├── TrackRow (Hi-Hat)
        │   └── StepButton x 16
        ├── TrackRow (Chord)
        │   └── StepButton x 16
        └── Controls (Playback & Settings)
```

## Audio Engine Architecture

The audio engine uses the Web Audio API for precise timing and sound generation.

### Audio Chain
`Source (Osc/Noise) -> Bitcrusher (Custom ScriptProcessor) -> Master Gain -> Dynamics Compressor -> Destination`

1.  **Bitcrusher**: A custom `ScriptProcessorNode` that reduces the bit depth and sample rate to achieve a "lo-fi" sound.
2.  **Compressor**: A `DynamicsCompressorNode` at the end of the chain prevents clipping and glues the drum sounds together.
3.  **Master Gain**: Set to -6dB to provide headroom.

### Timing & Scheduling
We use the "A Tale of Two Clocks" approach:
-   **AudioContext.currentTime**: The high-precision clock used for scheduling events.
-   **setTimeout**: Used as a coarse-grained scheduler (every 25ms) to look ahead and schedule audio events for the next 100ms. This ensures stable playback even if the main thread is busy with UI updates.

## Data Flow

1.  **State Management**: The `Sequencer` component holds the main state (pattern, tempo, isPlaying).
2.  **Pattern Updates**: When a user toggles a step, the `Sequencer` state updates, which triggers a re-render of the grid and updates the `AudioEngine`'s reference to the pattern.
3.  **UI Feedback**: The `AudioEngine` calls a callback function provided by the `Sequencer` whenever a new step is reached. This callback updates the `currentStep` state, highlighting the active column in the UI.
4.  **Persistence**: The pattern is serialized to JSON and saved to `localStorage` on every change.

## Performance Optimizations

-   **Memoization**: `StepButton` is wrapped in `React.memo` to prevent unnecessary re-renders of all 64 buttons when only the `currentStep` changes.
-   **Scheduling**: By scheduling audio events slightly ahead of time, we achieve sub-10ms jitter even with standard JavaScript timers.
-   **CSS Animations**: Rain and glow effects use hardware-accelerated CSS animations.

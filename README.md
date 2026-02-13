# Lo-Fi Hip Hop Step Sequencer

A browser-based 16-step x 4-track step sequencer with a nostalgic Windows 95 aesthetic and lo-fi hip hop sound design. Built with React and the Web Audio API.

## Tech Stack

- **Frontend**: React 18
- **Audio Engine**: Web Audio API
- **Styling**: CSS3 (Windows 95 theme)
- **Testing**: Vitest + React Testing Library
- **Build Tool**: Vite

## Features

- **16-Step Grid**: 4 tracks (Kick, Snare, Hi-Hat, Chord).
- **Windows 95 UI**: Authentic retro look with 3D borders, title bars, and classic buttons.
- **Audio Effects**: Built-in lo-fi bitcrusher effect for that crunchy 8-bit sound.
- **Presets**: Three built-in presets: LO-FI, TRAP, and JAZZ.
- **Keyboard Shortcuts**:
  - `Space`: Play/Stop
  - `C`: Clear Pattern
- **Persistence**: Automatically saves your pattern to local storage.
- **Performance**: Low-latency audio scheduling and 60fps UI updates.

## How to Run

1.  **Clone the repo**:
    ```bash
    git clone https://github.com/snkrpapi212/lofi-sequencer-antigravity.git
    cd lofi-sequencer-antigravity
    ```
2.  **Install dependencies**:
    ```bash
    npm install
    ```
3.  **Start the development server**:
    ```bash
    npm run dev
    ```
4.  Open your browser and navigate to `http://localhost:5173`.

## How to Test

Run the unit test suite with:
```bash
npm test
```
The project includes 20+ comprehensive tests covering audio logic, state management, and UI components.

## Demo Description

When you open the application, you're greeted with a classic Windows 95 window titled "Lo-Fi Beats.exe" floating over a dark, rainy background. You can toggle steps in the grid to create beats. Press **PLAY** to start the sequencer. Adjust the **TEMPO** slider to change the speed. Use the **PRESET** selector to quickly load different styles.

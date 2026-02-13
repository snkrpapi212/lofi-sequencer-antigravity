import React from 'react';

/**
 * Sequencer Controls (Play, Tempo, Clear, Presets)
 * @param {Object} props
 * @param {boolean} props.isPlaying
 * @param {number} props.tempo
 * @param {Function} props.onTogglePlay
 * @param {Function} props.onTempoChange
 * @param {Function} props.onClear
 * @param {Function} props.onPresetChange
 */
const Controls = ({ 
  isPlaying, 
  tempo, 
  onTogglePlay, 
  onTempoChange, 
  onClear, 
  onPresetChange 
}) => {
  return (
    <div className="controls-panel">
      <div className="control-group">
        <button 
          className={`win95-btn ${isPlaying ? 'active-blue' : ''}`}
          onClick={onTogglePlay}
        >
          {isPlaying ? 'STOP' : 'PLAY'}
        </button>
        <button className="win95-btn" onClick={onClear}>CLEAR</button>
      </div>

      <div className="control-group">
        <label className="win95-label">TEMPO</label>
        <input 
          type="range" 
          min="60" 
          max="180" 
          value={tempo} 
          onChange={(e) => onTempoChange(parseInt(e.target.value))}
        />
        <div className="tempo-display">{tempo}</div>
      </div>

      <div className="control-group">
        <label className="win95-label">PRESET</label>
        <select 
          className="win95-btn" 
          style={{ minWidth: '100px' }}
          onChange={(e) => onPresetChange(e.target.value)}
        >
          <option value="lofi">LO-FI</option>
          <option value="trap">TRAP</option>
          <option value="jazz">JAZZ</option>
        </select>
      </div>
    </div>
  );
};

export default Controls;

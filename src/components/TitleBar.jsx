import React from 'react';

/**
 * Windows 95 style Title Bar
 * @returns {JSX.Element}
 */
const TitleBar = () => {
  return (
    <div className="title-bar">
      <div className="title-bar-text">Lo-Fi Beats.exe</div>
      <div className="title-bar-controls">
        <button className="win95-btn-small">_</button>
        <button className="win95-btn-small">□</button>
        <button className="win95-btn-small" style={{ color: 'red' }}>×</button>
      </div>
    </div>
  );
};

export default TitleBar;

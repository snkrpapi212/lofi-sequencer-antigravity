import React from 'react';

/**
 * Individual Step Button
 * @param {Object} props
 * @param {boolean} props.isActive - Whether the step is toggled on
 * @param {boolean} props.isCurrent - Whether the step is the currently playing step
 * @param {Function} props.onClick - Click handler
 */
const StepButton = ({ isActive, isCurrent, onClick }) => {
  return (
    <button
      className={`step-button ${isActive ? 'active' : ''} ${isCurrent ? 'current-step' : ''}`}
      onClick={onClick}
      aria-pressed={isActive}
    />
  );
};

export default React.memo(StepButton);

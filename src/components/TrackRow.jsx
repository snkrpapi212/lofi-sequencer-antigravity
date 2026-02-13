import React from 'react';
import StepButton from './StepButton';

/**
 * A row of steps for a single track
 * @param {Object} props
 * @param {string} props.name - Name of the track
 * @param {number[]} props.steps - Array of 0/1 for steps
 * @param {number} props.currentStep - Index of the current step
 * @param {Function} props.onToggleStep - Handler for toggling a step
 */
const TrackRow = ({ name, steps, currentStep, onToggleStep }) => {
  return (
    <div className="track-row">
      <div className="track-label">{name}</div>
      <div className="steps-container">
        {steps.map((isActive, index) => (
          <StepButton
            key={index}
            isActive={isActive === 1}
            isCurrent={currentStep === index}
            onClick={() => onToggleStep(index)}
          />
        ))}
      </div>
    </div>
  );
};

export default TrackRow;

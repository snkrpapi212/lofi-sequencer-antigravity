import React from 'react';
import TitleBar from './TitleBar';

/**
 * Main Window95 Wrapper
 * @param {Object} props
 * @param {React.ReactNode} props.children
 */
const Window95Container = ({ children }) => {
  return (
    <div className="window-container">
      <TitleBar />
      <div style={{ padding: '10px' }}>
        {children}
      </div>
    </div>
  );
};

export default Window95Container;

import React, { useEffect, useState } from 'react';
import Window95Container from './components/Window95Container';
import Sequencer from './components/Sequencer';
import './styles/windows95.css';
import './styles/sequencer.css';
import './styles/animations.css';

/**
 * Rain Effect Component
 */
const RainBackground = () => {
  const [drops, setDrops] = useState([]);

  useEffect(() => {
    const count = 50;
    const newDrops = Array.from({ length: count }).map((_, i) => ({
      id: i,
      left: Math.random() * 100 + 'vw',
      delay: Math.random() * 2 + 's',
      duration: Math.random() * 0.5 + 0.5 + 's',
      opacity: Math.random() * 0.3
    }));
    setDrops(newDrops);
  }, []);

  return (
    <div className="rain-overlay">
      {drops.map(drop => (
        <div 
          key={drop.id} 
          className="drop" 
          style={{ 
            left: drop.left, 
            animationDelay: drop.delay, 
            animationDuration: drop.duration,
            opacity: drop.opacity
          }} 
        />
      ))}
    </div>
  );
};

/**
 * Main App Component
 */
function App() {
  return (
    <>
      <RainBackground />
      <Window95Container>
        <Sequencer />
      </Window95Container>
    </>
  );
}

export default App;

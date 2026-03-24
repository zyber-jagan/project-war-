import React from 'react';
import './TrustMeter.css';

const TrustMeter = ({ score, label }) => {
  // score from 0 to 100
  const getBackgroundColor = (s) => {
    if (s >= 70) return 'var(--cred-high)';
    if (s >= 40) return 'var(--cred-medium)';
    return 'var(--cred-low)';
  };

  return (
    <div className="trust-meter-container">
      <div className="meter-label flex-between">
        <span>{label}</span>
        <span style={{ color: getBackgroundColor(score), fontWeight: 'bold' }}>{score}%</span>
      </div>
      <div className="meter-bar-bg">
        <div 
          className="meter-bar-fill" 
          style={{ 
            width: `${score}%`, 
            background: getBackgroundColor(score) 
          }}
        ></div>
      </div>
    </div>
  );
};

export default TrustMeter;

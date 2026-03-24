import React from 'react';
import { Bot, CheckCircle, AlertTriangle } from 'lucide-react';
import './TruthSummary.css';

const TruthSummary = () => {
  return (
    <div className="truth-summary glass-panel">
      <div className="summary-header flex-between">
        <div className="flex-center" style={{ gap: '0.75rem' }}>
          <div className="ai-icon-bg flex-center">
            <Bot size={24} color="var(--accent-vibrant)" />
          </div>
          <h2 className="summary-title">AI Consensus Summary</h2>
        </div>
        <div className="confidence-badge flex-center">
          <CheckCircle size={16} />
          98% Confidence
        </div>
      </div>
      
      <div className="summary-content">
        <p className="truth-statement">
          <strong>Synthesized Fact:</strong> Based on analysis of 42 diverse reports, it is confirmed that military operations are ongoing in Sector 4. Civilian evacuations are underway, though causality numbers remain heavily disputed between primary sources.
        </p>
      </div>
      
      <div className="summary-insights flex-between">
        <div className="insight-item">
          <CheckCircle size={16} color="var(--cred-high)" />
          <span>Agreed: <strong>Evacuation corridor active</strong></span>
        </div>
        <div className="insight-item">
          <AlertTriangle size={16} color="var(--cred-medium)" />
          <span>Disputed: <strong>Target nature (Civilian vs Military)</strong></span>
        </div>
      </div>
    </div>
  );
};
export default TruthSummary;

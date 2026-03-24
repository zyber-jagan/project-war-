import React from 'react';
import { ExternalLink, ShieldAlert } from 'lucide-react';
import TrustMeter from './TrustMeter';
import './ArticleCard.css';

const ArticleCard = ({ article }) => {
  const getCredibilityColor = (score) => {
    if (score === 'High') return 'var(--cred-high)';
    if (score === 'Medium') return 'var(--cred-medium)';
    return 'var(--cred-low)';
  };

  return (
    <div className="article-card glass-panel">
      <div className="card-header flex-between">
        <span className="source-badge">
          {article.sourceName}
        </span>
        <div className="bias-indicator flex-center" style={{ color: getCredibilityColor(article.credibility) }}>
          <ShieldAlert size={14} style={{ marginRight: '4px' }} />
          <span>{article.credibility}</span>
        </div>
      </div>
      
      <h3 className="article-title">{article.title}</h3>
      <p className="article-snippet">{article.snippet}</p>
      
      <TrustMeter 
        score={article.credibility === 'High' ? 88 : article.credibility === 'Medium' ? 54 : 22} 
        label="Credibility Score" 
      />
      
      <div className="card-footer flex-between">
        <div className="tone-badge">
          <span className="text-muted">Tone:</span> {article.tone}
        </div>
        <button className="read-more-btn flex-center">
          Read <ExternalLink size={14} style={{ marginLeft: '4px' }} />
        </button>
      </div>
    </div>
  );
};

export default ArticleCard;

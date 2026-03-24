import React from 'react';
import { BadgeCheck, Heart, AlertOctagon } from 'lucide-react';
import './DonationCard.css';

const DonationCard = ({ org }) => {
  return (
    <div className="donation-card glass-panel">
      <div className="card-header flex-between mb-3">
        <h3 className="org-name flex-center">
          {org.name}
          {org.verified && <BadgeCheck size={18} className="verified-badge" color="var(--cred-high)" style={{ marginLeft: '8px' }} />}
        </h3>
        <span className="region-badge">{org.region}</span>
      </div>
      
      <p className="org-desc text-muted mb-4">{org.description}</p>
      
      <div className="transparency-metrics mb-4">
        <h4>Transparency Metrics</h4>
        <div className="metric-row flex-between">
          <span>Funds to cause:</span>
          <strong style={{ color: org.efficiency >= 90 ? 'var(--cred-high)' : 'var(--cred-medium)' }}>{org.efficiency}%</strong>
        </div>
        <div className="metric-row flex-between">
          <span>Audit Status:</span>
          <strong>{org.audit}</strong>
        </div>
      </div>
      
      {org.verified ? (
        <button className="donate-btn flex-center">
          <Heart size={16} style={{ marginRight: '6px' }} />
          Donate Securely
        </button>
      ) : (
        <div className="warning-banner flex-center">
          <AlertOctagon size={16} style={{ marginRight: '6px' }} />
          Verification Pending
        </div>
      )}
    </div>
  );
};

export default DonationCard;

import React from 'react';
import '../index.css';
import './TimelinePage.css';

const TimelinePage = () => {
  const events = [
    { date: 'Recent', title: 'Sudan Humanitarian Crisis Warning', desc: 'UN alerts that the ongoing conflict has left nearly 25 million people in need of urgent assistance.', agreed: true },
    { date: 'Last 48 Hours', title: 'Missile Exchanges in Middle East', desc: 'Conflicting reports on target success: Source A claims military targets neutralized, Source B highlights civilian damage.', agreed: false },
    { date: 'This Week', title: 'Ukraine Energy Infrastructure Targeted', desc: 'Drone strikes reported on vital energy grids. Verified impacts on global energy markets.', agreed: true },
    { date: 'Ongoing', title: 'DRC Instability Increases', desc: 'M23 rebel offensive displaces thousands. Multinational peacekeeping efforts struggle to maintain safe zones.', agreed: true },
  ];

  return (
    <div className="page-container">
      <h1 className="page-title">Global Event Timeline</h1>
      <p className="text-muted mb-4">Tracking verified intelligence and unresolved claims on recent global conflicts.</p>
      
      <div className="timeline-container">
        <div className="timeline-line"></div>
        {events.map((ev, i) => (
          <div key={i} className="timeline-item">
            <div className="timeline-dot"></div>
            <div className="timeline-event glass-panel">
              <div className="event-date">{ev.date}</div>
              <h3 className="event-title">{ev.title}</h3>
              <p className="event-desc">{ev.desc}</p>
              <div className={`event-status ${ev.agreed ? 'status-agreed' : 'status-conflict'}`}>
                {ev.agreed ? 'Verified Reality' : 'Disputed Claims'}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
export default TimelinePage;

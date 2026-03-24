import React from 'react';
import NewsFeed from '../components/NewsFeed';
import TruthSummary from '../components/TruthSummary';
import '../index.css';
import './Home.css';

const Home = () => {
  return (
    <div className="home-container">
      <header className="hero-section glass-panel">
        <h1>Global Conflict Intelligence</h1>
        <p className="hero-subtitle">A multi-perspective intelligence platform providing unbiased, verifiable facts through structured data aggregation.</p>
        <div className="hero-stats flex-center">
          <div className="stat-pill"><span className="stat-val">12</span> Active Conflicts</div>
          <div className="stat-pill"><span className="stat-val">4.2k</span> Sources Analyzed</div>
          <div className="stat-pill"><span className="stat-val">98%</span> Consensus Confidence</div>
        </div>
      </header>
      
      <TruthSummary />
      
      <section className="dashboard-grid">
        <div className="dashboard-card glass-panel">
          <h3>Live News Aggregation</h3>
          <p className="text-muted">Filtering multi-perspective reports from regions A, B, and Central media arrays.</p>
        </div>
        <div className="dashboard-card glass-panel">
          <h3>Bias & Credibility Feed</h3>
          <p className="text-muted">Real-time tone detection and credibility mapping.</p>
        </div>
      </section>

      <NewsFeed />
    </div>
  );
};

export default Home;

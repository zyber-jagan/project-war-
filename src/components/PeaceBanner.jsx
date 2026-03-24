import React from 'react';
import { HeartHandshake } from 'lucide-react';
import '../index.css';

const PeaceBanner = () => (
  <div className="peace-banner flex-center" style={{ 
    background: 'linear-gradient(90deg, var(--accent-vibrant), var(--accent-bluish))', 
    color: '#fff', 
    padding: '0.6rem 1rem', 
    fontSize: '0.95rem', 
    fontWeight: '600', 
    gap: '0.5rem', 
    textAlign: 'center',
    position: 'sticky',
    top: 0,
    zIndex: 1000
  }}>
    <HeartHandshake size={20} />
    <span>Violence is never the answer. This platform promotes transparency, objective truth, and informed humanitarian action.</span>
  </div>
);

export default PeaceBanner;

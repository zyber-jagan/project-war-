import React from 'react';
import { MapPin } from 'lucide-react';
import '../index.css';
import './MapPage.css';

const MapPage = () => {
  return (
    <div className="page-container">
      <h1 className="page-title">Conflict Zone Interactive Map</h1>
      <p className="text-muted mb-4">Geospatial analysis of verified incidents and troop movements.</p>
      
      <div className="map-widget glass-panel">
        <div className="map-overlay-ui">
          <div className="map-legend">
            <h4>Legend</h4>
            <div className="legend-item"><span className="legend-dot dot-red"></span> Confirmed Strike</div>
            <div className="legend-item"><span className="legend-dot dot-yellow"></span> Troop Movement</div>
            <div className="legend-item"><span className="legend-dot dot-green"></span> Safe Zone</div>
          </div>
        </div>
        
        <div className="mock-map-bg flex-center">
           <MapPin size={32} className="pin pin-1" color="var(--cred-low)" />
           <MapPin size={48} className="pin pin-2" color="var(--cred-medium)" />
           <MapPin size={32} className="pin pin-3" color="var(--cred-high)" />
           <div className="map-pulse circle-1"></div>
           <p className="map-placeholder-text">Live Satellite Map Data Loaded</p>
        </div>
      </div>
    </div>
  );
};
export default MapPage;

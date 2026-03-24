import React from 'react';
import DonationCard from '../components/DonationCard';
import '../index.css';
import './DonationsPage.css';

const mockedOrgs = [
  { id: 1, name: 'Global Relief Front', region: 'Sector 4', description: 'Providing emergency medical supplies to displaced families.', verified: true, efficiency: 92, audit: 'Passed 2026' },
  { id: 2, name: 'Northern Aid Initiative', region: 'Northern Border', description: 'Rebuilding schools and shelters destroyed in recent clashes.', verified: true, efficiency: 85, audit: 'Passed 2025' },
  { id: 3, name: 'Citizen Defense Fund', region: 'All Regions', description: 'Supporting local militias with logistical backing.', verified: false, efficiency: 40, audit: 'No Public Audit' },
];

const DonationsPage = () => {
  return (
    <div className="page-container">
      <h1 className="page-title">Verified Donation Hub</h1>
      <p className="text-muted mb-4">A curated list of trusted organizations. Transparency indicators prevent scams so your support goes directly to those in need.</p>
      
      <div className="donations-grid">
        {mockedOrgs.map(org => (
          <DonationCard key={org.id} org={org} />
        ))}
      </div>
    </div>
  );
};

export default DonationsPage;

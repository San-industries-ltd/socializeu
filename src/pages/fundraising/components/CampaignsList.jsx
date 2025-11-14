import React from 'react';
import CampaignCard from './CampaignCard';

const CampaignsList = ({ campaigns, loading, error }) => {
  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '40px', color: 'var(--ig-text-secondary)' }}>
        <p>Loading campaigns...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ textAlign: 'center', padding: '40px' }}>
        <p style={{ color: 'var(--ig-red)', marginBottom: '12px' }}>
          Failed to load campaigns
        </p>
        <p style={{ fontSize: '14px', color: 'var(--ig-text-secondary)' }}>
          {error}
        </p>
      </div>
    );
  }

  if (campaigns.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '40px' }}>
        <p style={{ color: 'var(--ig-text-secondary)', marginBottom: '8px' }}>
          No campaigns found
        </p>
        <p style={{ fontSize: '14px', color: 'var(--ig-text-secondary)' }}>
          Try adjusting your filters or check back later
        </p>
      </div>
    );
  }

  return (
    <div>
      {campaigns.map((campaign) => (
        <CampaignCard 
          key={campaign.id} 
          campaign={campaign}
          isSample={campaign.isSample}
        />
      ))}
    </div>
  );
};

export default CampaignsList;

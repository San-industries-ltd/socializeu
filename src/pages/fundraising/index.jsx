import React, { useState, useEffect } from 'react';
import LefSidebar from '../../components/LefSidebar';
import CategoryBar from '../../components/CategoryBar';
import { useAuth } from '../../contexts/AuthContext';
import FundraisingHeader from './components/FundraisingHeader';
import CampaignsList from './components/CampaignsList';
import CreateCampaignPost from './components/CreateCampaignPost';
import CampaignsFilters from './components/CampaignsFilters';
import { useCampaigns } from './hooks/useCampaignsData';
import { sampleCampaigns } from './data/sampleCampaignsData';

const FundraisingPage = () => {
  const { isAuthenticated } = useAuth();
  
  // Filter state
  const [filters, setFilters] = useState({
    category: 'All',
    country: '',
    state: '',
    minGoal: null,
    maxGoal: null,
    urgentOnly: false
  });
  
  const { campaigns, loading, error } = useCampaigns(filters);

  const handleFilterChange = (field, value) => {
    setFilters(prev => ({ ...prev, [field]: value }));
  };

  const applyFilters = (newFilters) => {
    setFilters(newFilters);
  };

  const handleCreateClick = () => {
    console.log('Create campaign clicked');
    // Handle campaign creation modal/navigation
  };

  // Determine if we should show sample data
  const showSamples = (campaigns.length === 0 || error) && !loading;

  return (
    <div className="instagram-layout">
      {/* Left Sidebar */}
      <aside className="left-sidebar">
        <LefSidebar />
      </aside>

      {/* Main Content Area */}
      <div className="main-content">
        {/* Center Feed */}
        <main className="center-feed">
          <div style={{ width: '100%', maxWidth: '630px' }}>
            {/* Header */}
            <FundraisingHeader onCreateClick={handleCreateClick} />

            {/* Category Bar */}
            <div style={{ marginLeft: '-40px', marginRight: '-40px', marginBottom: '20px' }}>
              <CategoryBar />
            </div>

            {/* Campaigns Listings */}
            <CampaignsList 
              campaigns={showSamples ? sampleCampaigns : campaigns}
              loading={loading}
              error={error}
            />
          </div>
        </main>

        {/* Right Sidebar - Create Post & Filters */}
        <aside className="right-sidebar">
          <div style={{ padding: '0 20px' }}>
            {/* Create Campaign Post Section */}
            <CreateCampaignPost />

            {/* Filters Section */}
            <CampaignsFilters 
              onFilterChange={applyFilters}
            />
          </div>
        </aside>
      </div>
    </div>
  );
};

export default FundraisingPage;

import React, { useState, useEffect } from 'react';
import LefSidebar from '../../components/LefSidebar';
import CategoryBar from '../../components/CategoryBar';
import { useAuth } from '../../contexts/AuthContext';
import { useParkingSpots, useUserParkingSpots } from './hooks/useParkingData';
import { sampleParkingSpots } from './data/sampleParkingData';
import ParkingHeader from './components/ParkingHeader';
import ParkingStats from './components/ParkingStats';
import ParkingList from './components/ParkingList';
import UserParkingSpots from './components/UserParkingSpots';
import ParkingFilters from './components/ParkingFilters';
import CreateParkingModal from './components/CreateParkingModal';

const CarParkingPage = () => {
  const { isAuthenticated } = useAuth();
  const [currentStep, setCurrentStep] = useState(0);
  const [showCreateModal, setShowCreateModal] = useState(false);
  
  // Filter state
  const [filters, setFilters] = useState({
    country: '',
    state: '',
    region: '',
    area: '',
    locality: '',
    min_price: '',
    max_price: '',
    available_only: true
  });

  // Custom hooks for data management
  const { 
    parkingSpots, 
    parkingStats, 
    loading, 
    error, 
    fetchParkingSpots 
  } = useParkingSpots(filters);

  const { 
    userParkingSpots, 
    userSpotsLoading 
  } = useUserParkingSpots(isAuthenticated);

  // Fetch parking spots on mount and when filters change
  useEffect(() => {
    fetchParkingSpots();
  }, []);

  const handleFilterChange = (field, value) => {
    setFilters(prev => ({ ...prev, [field]: value }));
  };

  const applyFilters = () => {
    fetchParkingSpots();
  };

  const handleCreateClick = () => {
    setShowCreateModal(true);
  };

  const handleCloseModal = () => {
    setShowCreateModal(false);
    setCurrentStep(0);
  };

  // Determine if we should show sample data
  const showSamples = (parkingSpots.length === 0 || error) && !loading;

  return (
    <div className="instagram-layout">
      {/* Left Sidebar */}
      <aside className="left-sidebar">
        <LefSidebar />
      </aside>

      {/* Main Content Area */}
      <div className="main-content">
        {/* Center Content - Parking Listings */}
        <main className="center-feed">
          {/* Header */}
          <ParkingHeader onCreateClick={handleCreateClick} />

          {/* Category Bar */}
          <CategoryBar />

          {/* Stats Header */}
          <ParkingStats stats={parkingStats} loading={loading} />

          {/* Parking Spot Listings */}
          <ParkingList
            spots={parkingSpots}
            sampleSpots={sampleParkingSpots}
            loading={loading}
            error={error}
            showSamples={showSamples}
          />
        </main>

        {/* Right Sidebar - Filters & Your Parking Spots */}
        <aside className="right-sidebar">
          <div style={{ padding: '0 20px' }}>
            {/* Your Parking Spots Section */}
            <UserParkingSpots
              spots={userParkingSpots}
              loading={userSpotsLoading}
              isAuthenticated={isAuthenticated}
              onCreateClick={handleCreateClick}
            />

            {/* Filters Section */}
            <ParkingFilters
              filters={filters}
              onFilterChange={handleFilterChange}
              onApplyFilters={applyFilters}
              loading={loading}
            />
          </div>
        </aside>
      </div>

      {/* Create Parking Modal */}
      <CreateParkingModal
        isOpen={showCreateModal}
        onClose={handleCloseModal}
        currentStep={currentStep}
        setCurrentStep={setCurrentStep}
      />
    </div>
  );
};

export default CarParkingPage;

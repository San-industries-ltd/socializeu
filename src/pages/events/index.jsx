import React, { useState, useEffect } from 'react';
import LefSidebar from '../../components/LefSidebar';
import CategoryBar from '../../components/CategoryBar';
import { useAuth } from '../../contexts/AuthContext';
import { useEvents } from './hooks/useEventsData';
import { sampleEvents } from './data/sampleEventsData';
import EventsHeader from './components/EventsHeader';
import EventsList from './components/EventsList';
import CreateEventPost from './components/CreateEventPost';
import EventsFilters from './components/EventsFilters';

const EventsPage = () => {
  const { isAuthenticated } = useAuth();
  
  // Filter state
  const [filters, setFilters] = useState({
    event_type: 'All Types',
    country: '',
    state: '',
    date_from: '',
    date_to: '',
    free_only: false
  });

  // Custom hooks for data management
  const { 
    events, 
    loading, 
    error, 
    fetchEvents 
  } = useEvents(filters);

  // Fetch events on mount
  useEffect(() => {
    fetchEvents();
  }, []);

  const handleFilterChange = (field, value) => {
    setFilters(prev => ({ ...prev, [field]: value }));
  };

  const applyFilters = () => {
    fetchEvents();
  };

  const handleCreateClick = () => {
    // Handle post creation
    console.log('Create event post clicked');
  };

  // Determine if we should show sample data
  const showSamples = (events.length === 0 || error) && !loading;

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
            <EventsHeader onCreateClick={handleCreateClick} />

            {/* Category Bar */}
            <div style={{ marginLeft: '-40px', marginRight: '-40px', marginBottom: '20px' }}>
              <CategoryBar />
            </div>

            {/* Events Listings */}
            <EventsList
              events={events}
              sampleEvents={sampleEvents}
              loading={loading}
              error={error}
              showSamples={showSamples}
            />
          </div>
        </main>

        {/* Right Sidebar - Create Post & Filters */}
        <aside className="right-sidebar">
          <div style={{ padding: '0 20px' }}>
            {/* Create Event Post Section */}
            <CreateEventPost onCreateClick={handleCreateClick} />

            {/* Filters Section */}
            <EventsFilters
              filters={filters}
              onFilterChange={handleFilterChange}
              onApplyFilters={applyFilters}
              loading={loading}
            />
          </div>
        </aside>
      </div>
    </div>
  );
};

export default EventsPage;

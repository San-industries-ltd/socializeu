import React, { useState, useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import LefSidebar from '../../components/LefSidebar';
import CategoryBar from '../../components/CategoryBar';
import { useAuth } from '../../contexts/AuthContext';
import { useServices, useUserServices } from './hooks/useServicesData';
import { sampleServices } from './data/sampleServicesData';
import ServicesStats from './components/ServicesStats';
import ServicesList from './components/ServicesList';
import UserServices from './components/UserServices';
import ServicesFilters from './components/ServicesFilters';

const categoryInfo = {
  electronics: {
    name: 'Electronics',
    icon: '📱',
    description: 'TV, AC, Refrigerator repair and maintenance services'
  },
  housecare: {
    name: 'House Care',
    icon: '🏠',
    description: 'Cleaning, plumbing, electrical, and home maintenance'
  },
  nursery: {
    name: 'Nursery',
    icon: '🌿',
    description: 'Plants, gardening supplies, and landscaping services'
  },
  health: {
    name: 'Health',
    icon: '⚕️',
    description: 'Healthcare at home, nursing, physiotherapy'
  },
  tuition: {
    name: 'Tuition',
    icon: '📚',
    description: 'Home tutoring for all subjects and competitive exams'
  },
  parcels: {
    name: 'Parcels',
    icon: '📦',
    description: 'Local courier and delivery services'
  }
};

const ServiceCategoryPage = () => {
  const { category } = useParams();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [showCreateModal, setShowCreateModal] = useState(false);
  
  const categoryData = categoryInfo[category] || categoryInfo.electronics;
  
  // Filter state
  const [filters, setFilters] = useState({
    category: category,
    country: '',
    state: '',
    region: '',
    area: '',
    min_price: '',
    max_price: '',
    open_only: true
  });

  // Custom hooks for data management
  const { 
    services, 
    servicesStats, 
    loading, 
    error, 
    fetchServices 
  } = useServices(filters);

  const { 
    userServices, 
    userServicesLoading 
  } = useUserServices(isAuthenticated);

  // Fetch services on mount and when filters change
  useEffect(() => {
    fetchServices();
  }, [category]);

  const handleFilterChange = (field, value) => {
    setFilters(prev => ({ ...prev, [field]: value }));
  };

  const applyFilters = () => {
    fetchServices();
  };

  const handleCreateClick = () => {
    setShowCreateModal(true);
  };

  const handleCloseModal = () => {
    setShowCreateModal(false);
  };

  // Filter sample data by category
  const filteredSampleServices = sampleServices.filter(
    service => service.category.toLowerCase().replace(' ', '') === category
  );

  // Determine if we should show sample data
  const showSamples = (services.length === 0 || error) && !loading;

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
            <div style={{
              position: 'sticky',
              top: 0,
              backgroundColor: 'var(--ig-primary)',
              borderBottom: '1px solid var(--ig-border)',
              zIndex: 100,
              padding: '16px 20px',
              marginLeft: '-40px',
              marginRight: '-40px',
              marginBottom: '20px'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <button 
                  onClick={() => navigate('/services')}
                  style={{
                    background: 'none',
                    border: 'none',
                    padding: '8px',
                    cursor: 'pointer',
                    borderRadius: '50%',
                    backgroundColor: 'var(--ig-hover)'
                  }}
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
                <div style={{ 
                  width: '48px',
                  height: '48px',
                  borderRadius: '12px',
                  background: 'var(--ig-hover)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '24px'
                }}>
                  {categoryData.icon}
                </div>
                <div style={{ flex: 1 }}>
                  <h1 style={{ fontSize: '24px', fontWeight: 600, margin: 0 }}>{categoryData.name}</h1>
                  <p style={{ fontSize: '14px', color: 'var(--ig-text-secondary)', margin: 0 }}>
                    {categoryData.description}
                  </p>
                </div>
                <button 
                  onClick={handleCreateClick}
                  className="btn-instagram"
                  style={{ 
                    fontSize: '14px', 
                    padding: '10px 20px',
                    backgroundColor: 'var(--ig-blue)',
                    color: 'white',
                    border: 'none'
                  }}
                >
                  List Service
                </button>
              </div>
            </div>

            {/* Category Bar */}
            <div style={{ marginLeft: '-40px', marginRight: '-40px', marginBottom: '20px' }}>
              <CategoryBar />
            </div>

            {/* Stats Header */}
            <ServicesStats stats={servicesStats} loading={loading} />

            {/* Services Listings */}
            <ServicesList
              services={services}
              sampleServices={filteredSampleServices}
              loading={loading}
              error={error}
              showSamples={showSamples}
            />
          </div>
        </main>

        {/* Right Sidebar - Filters & Your Services */}
        <aside className="right-sidebar">
          <div style={{ padding: '0 20px' }}>
            {/* Your Services Section */}
            <UserServices
              services={userServices}
              loading={userServicesLoading}
              isAuthenticated={isAuthenticated}
              onCreateClick={handleCreateClick}
            />

            {/* Filters Section */}
            <ServicesFilters
              filters={filters}
              onFilterChange={handleFilterChange}
              onApplyFilters={applyFilters}
              loading={loading}
            />
          </div>
        </aside>
      </div>

      {/* Create Service Modal */}
      {showCreateModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.7)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000
        }}>
          <div style={{
            backgroundColor: 'var(--ig-primary)',
            borderRadius: '12px',
            padding: '24px',
            maxWidth: '500px',
            width: '90%'
          }}>
            <h3 style={{ marginBottom: '16px', fontSize: '18px', fontWeight: 600 }}>
              Create New {categoryData.name} Service
            </h3>
            <p style={{ color: 'var(--ig-text-secondary)', marginBottom: '20px', fontSize: '14px' }}>
              Service creation form will be implemented here.
            </p>
            <button 
              onClick={handleCloseModal}
              className="btn-instagram"
              style={{
                width: '100%',
                padding: '12px',
                backgroundColor: 'var(--ig-blue)',
                color: 'white',
                border: 'none',
                fontSize: '14px',
                fontWeight: '600'
              }}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ServiceCategoryPage;

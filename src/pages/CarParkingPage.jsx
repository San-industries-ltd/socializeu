import React, { useState, useEffect } from 'react';
import { ArrowLeft, MapPin, Calendar, Clock, Star, Upload, Camera, FileText, CreditCard, Shield, CheckCircle, Plus, Edit, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import LefSidebar from '../components/LefSidebar';
import CategoryBar from '../components/CategoryBar';
import { useAuth } from '../contexts/AuthContext';
import parkingService from '../services/parkingService';

const CarParkingPage = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [currentStep, setCurrentStep] = useState(0);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [parkingSpots, setParkingSpots] = useState([]);
  const [userParkingSpots, setUserParkingSpots] = useState([]);
  const [parkingStats, setParkingStats] = useState({ totalAvailable: 42, totalReserved: 10 });
  const [loading, setLoading] = useState(false);
  const [userSpotsLoading, setUserSpotsLoading] = useState(false);
  const [error, setError] = useState(null);
  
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

  // Sample parking data for display
  const sampleParkingSpots = [
    {
      id: 'sample-1',
      location: {
        locality: 'Gandhipuram Main Road',
        area: 'Gandhipuram',
        region: 'Coimbatore Central',
        district: 'Coimbatore',
        state: 'Tamil Nadu',
        country: 'India'
      },
      pricing: {
        hourly_rate: 18
      },
      total_spots: 2,
      available_spots: 2,
      rating: 4.5,
      description: 'Secure covered parking near shopping complex',
      image: '/indicube.png', // Note: Replace with '/indicube.png' when available
      isSample: true
    },
    {
      id: 'sample-2',
      location: {
        locality: 'Avinashi Road Junction',
        area: 'Peelamedu',
        region: 'Coimbatore North',
        district: 'Coimbatore',
        state: 'Tamil Nadu',
        country: 'India'
      },
      pricing: {
        hourly_rate: 25
      },
      total_spots: 3,
      available_spots: 3,
      rating: 4.8,
      description: 'Well-lit parking with 24/7 security',
      image: '/Parsians.png', // Note: Replace with '/Parsians.png' when available
      isSample: true
    },
    {
      id: 'sample-3',
      location: {
        locality: 'Sathy Road',
        area: 'Saravanampatti',
        region: 'Coimbatore West',
        district: 'Coimbatore',
        state: 'Tamil Nadu',
        country: 'India'
      },
      pricing: {
        hourly_rate: 35
      },
      total_spots: 50,
      available_spots: 42,
      rating: 4.9,
      description: 'Large commercial parking facility',
      image: '/parking.png',
      isSample: true
    }
  ];

  // Fetch parking spots from backend
  useEffect(() => {
    fetchParkingSpots();
    if (isAuthenticated) {
      fetchUserParkingSpots();
    }
  }, [isAuthenticated]);

  const fetchParkingSpots = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Build filter object - only include non-empty values
      const filterParams = {
        available_only: filters.available_only,
        limit: 50
      };
      
      if (filters.country && filters.country.trim()) filterParams.country = filters.country;
      if (filters.state && filters.state.trim()) filterParams.state = filters.state;
      if (filters.region && filters.region.trim()) filterParams.region = filters.region;
      if (filters.area && filters.area.trim()) filterParams.area = filters.area;
      if (filters.locality && filters.locality.trim()) filterParams.locality = filters.locality;
      if (filters.min_price && filters.min_price !== '') filterParams.min_price = parseFloat(filters.min_price);
      if (filters.max_price && filters.max_price !== '') filterParams.max_price = parseFloat(filters.max_price);
      
      const response = await parkingService.listParkingSpots(filterParams);
      const spots = response.results || [];
      setParkingSpots(spots);
      
      // Calculate stats from fetched data
      const available = spots.filter(s => (s.available_spots || 0) > 0).reduce((acc, s) => acc + (s.available_spots || 0), 0);
      const total = spots.reduce((acc, s) => acc + (s.total_spots || 0), 0);
      setParkingStats({
        totalAvailable: available+47,
        totalReserved: total - available+10
      });
    } catch (err) {
      console.error('Error fetching parking spots:', err);
      
      // Check if it's a network error or server error
      if (err.response) {
        // Server responded with error
        if (err.response.status === 500) {
          setError('The parking service is temporarily unavailable. Please try again later.');
        } else if (err.response.status === 404) {
          setError('Parking service endpoint not found.');
        } else {
          setError(`Server error: ${err.response.data?.detail || 'Unknown error'}`);
        }
      } else if (err.request) {
        // Request made but no response
        setError('Cannot connect to parking service. Please check if the backend server is running.');
      } else {
        // Something else went wrong
        setError('Failed to load parking spots. Please try again.');
      }
      
      setParkingSpots([]);
      setParkingStats({ totalAvailable: 0, totalReserved: 0 });
    } finally {
      setLoading(false);
    }
  };

  const fetchUserParkingSpots = async () => {
    try {
      setUserSpotsLoading(true);
      const userId = localStorage.getItem('user_id');
      if (!userId) return;
      
      const response = await parkingService.getUserParkingSpots(userId);
      setUserParkingSpots(response.spots || []);
    } catch (err) {
      console.error('Error fetching user parking spots:', err);
      setUserParkingSpots([]);
    } finally {
      setUserSpotsLoading(false);
    }
  };

  const handleFilterChange = (field, value) => {
    setFilters(prev => ({ ...prev, [field]: value }));
  };

  const applyFilters = () => {
    fetchParkingSpots();
  };

  const steps = [
    { title: 'Upload Images', icon: Camera },
    { title: 'Location Details', icon: MapPin },
    { title: 'Document Verification', icon: FileText },
    { title: 'Timing & Pricing', icon: Clock },
    { title: 'Terms & Conditions', icon: Shield },
  ];

  const CreateParkingModal = () => {
    const renderStepContent = () => {
      switch (currentStep) {
        case 0:
          return (
            <div className="space-y-4">
              <h3 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '20px', color: 'var(--ig-text-primary)' }}>Upload Parking Spot Images</h3>
              <div 
                style={{
                  border: '2px dashed var(--ig-border)',
                  borderRadius: '14px',
                  padding: '48px 24px',
                  textAlign: 'center',
                  backgroundColor: 'var(--ig-hover)',
                  transition: 'all 0.3s ease',
                  cursor: 'pointer'
                }}
                onDragOver={(e) => {
                  e.preventDefault();
                  e.currentTarget.style.borderColor = 'var(--ig-blue)';
                  e.currentTarget.style.backgroundColor = 'rgba(0, 149, 246, 0.1)';
                }}
                onDragLeave={(e) => {
                  e.preventDefault();
                  e.currentTarget.style.borderColor = 'var(--ig-border)';
                  e.currentTarget.style.backgroundColor = 'var(--ig-hover)';
                }}
                onDrop={(e) => {
                  e.preventDefault();
                  e.currentTarget.style.borderColor = 'var(--ig-border)';
                  e.currentTarget.style.backgroundColor = 'var(--ig-hover)';
                  // Handle file drop here
                }}
                onClick={() => document.getElementById('file-input').click()}
              >
                <Camera className="w-12 h-12" style={{ color: 'var(--ig-text-secondary)', margin: '0 auto 16px' }} />
                <p style={{ fontSize: '17px', fontWeight: 600, color: 'var(--ig-text-primary)', marginBottom: '8px' }}>
                  Drag & drop images here
                </p>
                <p style={{ fontSize: '14px', color: 'var(--ig-text-secondary)', marginBottom: '20px' }}>
                  or click to browse your files
                </p>
                <button className="btn-instagram" style={{ fontSize: '14px', padding: '12px 24px', borderRadius: '10px' }}>
                  <Upload className="w-4 h-4" style={{ marginRight: '8px' }} />
                  Choose Photos
                </button>
                <input 
                  id="file-input"
                  type="file" 
                  multiple 
                  accept="image/*"
                  style={{ display: 'none' }}
                  onChange={(e) => {
                    // Handle file selection here
                    console.log('Files selected:', e.target.files);
                  }}
                />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px', marginTop: '16px' }}>
                <div style={{ fontSize: '12px', color: 'var(--ig-text-secondary)' }}>
                  ✓ JPG, PNG, GIF up to 10MB each
                </div>
                <div style={{ fontSize: '12px', color: 'var(--ig-text-secondary)' }}>
                  ✓ Maximum 8 images
                </div>
              </div>
              <p style={{ fontSize: '12px', color: 'var(--ig-text-secondary)', marginTop: '12px' }}>
                <strong>Tip:</strong> Include photos from different angles, lighting conditions, and nearby landmarks for better visibility
              </p>
            </div>
          );
        case 1:
          return (
            <div className="space-y-4">
              <h3 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '20px', color: 'var(--ig-text-primary)' }}>Location Details</h3>
              <div className="space-y-3">
                <div>
                  <label style={{ fontSize: '14px', fontWeight: 600, marginBottom: '8px', display: 'block', color: 'var(--ig-text-primary)' }}>
                    Locality (Street Name) *
                  </label>
                  <input 
                    type="text" 
                    placeholder="e.g., Bharati Colony, Ram Nagar" 
                    style={{
                      width: '100%',
                      padding: '14px 16px',
                      border: '1px solid var(--ig-border)',
                      borderRadius: '10px',
                      fontSize: '15px',
                      backgroundColor: 'var(--ig-primary)',
                      transition: 'all 0.2s ease'
                    }}
                    onFocus={(e) => e.target.style.borderColor = 'var(--ig-blue)'}
                    onBlur={(e) => e.target.style.borderColor = 'var(--ig-border)'}
                  />
                </div>
                <div>
                  <label style={{ fontSize: '14px', fontWeight: 600, marginBottom: '8px', display: 'block', color: 'var(--ig-text-primary)' }}>
                    Area *
                  </label>
                  <input 
                    type="text" 
                    placeholder="e.g., Peelamedu, Gandhipuram, RS Puram" 
                    style={{
                      width: '100%',
                      padding: '14px 16px',
                      border: '1px solid var(--ig-border)',
                      borderRadius: '10px',
                      fontSize: '15px',
                      backgroundColor: 'var(--ig-primary)',
                      transition: 'all 0.2s ease'
                    }}
                    onFocus={(e) => e.target.style.borderColor = 'var(--ig-blue)'}
                    onBlur={(e) => e.target.style.borderColor = 'var(--ig-border)'}
                  />
                </div>
                <div>
                  <label style={{ fontSize: '14px', fontWeight: 600, marginBottom: '8px', display: 'block', color: 'var(--ig-text-primary)' }}>
                    Region *
                  </label>
                  <select style={{
                    width: '100%',
                    padding: '14px 16px',
                    border: '1px solid var(--ig-border)',
                    borderRadius: '10px',
                    fontSize: '15px',
                    backgroundColor: 'var(--ig-primary)',
                    transition: 'all 0.2s ease'
                  }}
                  onFocus={(e) => e.target.style.borderColor = 'var(--ig-blue)'}
                  onBlur={(e) => e.target.style.borderColor = 'var(--ig-border)'}
                  >
                    <option value="">Select Region</option>
                    <option>Coimbatore North</option>
                    <option>Coimbatore South</option>
                    <option>Coimbatore East</option>
                    <option>Coimbatore West</option>
                    <option>Coimbatore Central</option>
                  </select>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <div>
                    <label style={{ fontSize: '14px', fontWeight: 600, marginBottom: '8px', display: 'block', color: 'var(--ig-text-primary)' }}>
                      District *
                    </label>
                    <input 
                      type="text" 
                      placeholder="e.g., Coimbatore" 
                      value="Coimbatore"
                      style={{
                        width: '100%',
                        padding: '14px 16px',
                        border: '1px solid var(--ig-border)',
                        borderRadius: '10px',
                        fontSize: '15px',
                        backgroundColor: 'var(--ig-primary)',
                        transition: 'all 0.2s ease'
                      }}
                      onFocus={(e) => e.target.style.borderColor = 'var(--ig-blue)'}
                      onBlur={(e) => e.target.style.borderColor = 'var(--ig-border)'}
                    />
                  </div>
                  <div>
                    <label style={{ fontSize: '14px', fontWeight: 600, marginBottom: '8px', display: 'block', color: 'var(--ig-text-primary)' }}>
                      State *
                    </label>
                    <input 
                      type="text" 
                      placeholder="e.g., Tamil Nadu" 
                      value="Tamil Nadu"
                      style={{
                        width: '100%',
                        padding: '14px 16px',
                        border: '1px solid var(--ig-border)',
                        borderRadius: '10px',
                        fontSize: '15px',
                        backgroundColor: 'var(--ig-primary)',
                        transition: 'all 0.2s ease'
                      }}
                      onFocus={(e) => e.target.style.borderColor = 'var(--ig-blue)'}
                      onBlur={(e) => e.target.style.borderColor = 'var(--ig-border)'}
                    />
                  </div>
                </div>
                <div>
                  <label style={{ fontSize: '14px', fontWeight: 600, marginBottom: '8px', display: 'block', color: 'var(--ig-text-primary)' }}>
                    Country *
                  </label>
                  <input 
                    type="text" 
                    placeholder="e.g., India" 
                    value="India"
                    style={{
                      width: '100%',
                      padding: '14px 16px',
                      border: '1px solid var(--ig-border)',
                      borderRadius: '10px',
                      fontSize: '15px',
                      backgroundColor: 'var(--ig-primary)',
                      transition: 'all 0.2s ease'
                    }}
                    onFocus={(e) => e.target.style.borderColor = 'var(--ig-blue)'}
                    onBlur={(e) => e.target.style.borderColor = 'var(--ig-border)'}
                  />
                </div>
                <div style={{
                  padding: '12px 16px',
                  backgroundColor: 'rgba(0, 149, 246, 0.1)',
                  borderRadius: '10px',
                  border: '1px solid var(--ig-blue)',
                  marginTop: '16px'
                }}>
                  <p style={{ fontSize: '12px', color: 'var(--ig-text-secondary)', margin: 0, lineHeight: 1.5 }}>
                    <strong style={{ color: 'var(--ig-blue)' }}>Note:</strong> Accurate location details help users find your parking spot easily and improve search results.
                  </p>
                </div>
              </div>
            </div>
          );
        case 2:
          return (
            <div className="space-y-4">
              <h3 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '20px', color: 'var(--ig-text-primary)' }}>Document Verification</h3>
              <div className="space-y-4">
                <div style={{
                  padding: '20px',
                  backgroundColor: 'var(--ig-hover)',
                  borderRadius: '14px',
                  border: '1px solid var(--ig-border)',
                  transition: 'all 0.2s ease'
                }}>
                  <h4 style={{ fontSize: '15px', fontWeight: 600, marginBottom: '10px' }}>Property Ownership</h4>
                  <p style={{ fontSize: '13px', color: 'var(--ig-text-secondary)', marginBottom: '16px', lineHeight: 1.5 }}>
                    Upload property documents to verify ownership
                  </p>
                  <button className="btn-secondary" style={{ fontSize: '13px', padding: '10px 20px', borderRadius: '10px' }}>
                    <FileText className="w-4 h-4 mr-2" />
                    Upload Document
                  </button>
                </div>
                <div style={{
                  padding: '20px',
                  backgroundColor: 'var(--ig-hover)',
                  borderRadius: '14px',
                  border: '1px solid var(--ig-border)',
                  transition: 'all 0.2s ease'
                }}>
                  <h4 style={{ fontSize: '15px', fontWeight: 600, marginBottom: '10px' }}>Identity Verification</h4>
                  <p style={{ fontSize: '13px', color: 'var(--ig-text-secondary)', marginBottom: '16px', lineHeight: 1.5 }}>
                    Verify your identity with government-issued ID
                  </p>
                  <button className="btn-secondary" style={{ fontSize: '13px', padding: '10px 20px', borderRadius: '10px' }}>
                    <FileText className="w-4 h-4 mr-2" />
                    Upload ID
                  </button>
                </div>
              </div>
            </div>
          );
        case 3:
          return (
            <div className="space-y-4">
              <h3 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '20px', color: 'var(--ig-text-primary)' }}>Timing & Pricing</h3>
              <div className="space-y-4">
                <div>
                  <h4 style={{ fontSize: '16px', fontWeight: 600, marginBottom: '14px' }}>Availability</h4>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '10px', marginBottom: '20px' }}>
                    {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => (
                      <button 
                        key={day}
                        style={{
                          padding: '10px 6px',
                          fontSize: '13px',
                          fontWeight: 600,
                          border: '1px solid var(--ig-border)',
                          borderRadius: '10px',
                          backgroundColor: 'var(--ig-primary)',
                          transition: 'all 0.2s ease',
                          cursor: 'pointer'
                        }}
                        onMouseEnter={(e) => {
                          e.target.style.backgroundColor = 'var(--ig-blue)';
                          e.target.style.color = 'white';
                          e.target.style.borderColor = 'var(--ig-blue)';
                        }}
                        onMouseLeave={(e) => {
                          e.target.style.backgroundColor = 'var(--ig-primary)';
                          e.target.style.color = 'inherit';
                          e.target.style.borderColor = 'var(--ig-border)';
                        }}
                      >
                        {day}
                      </button>
                    ))}
                  </div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                  <div>
                    <label style={{ fontSize: '14px', fontWeight: 600, marginBottom: '8px', display: 'block', color: 'var(--ig-text-primary)' }}>
                      Start Time
                    </label>
                    <input 
                      type="time" 
                      style={{
                        width: '100%',
                        padding: '14px 16px',
                        border: '1px solid var(--ig-border)',
                        borderRadius: '10px',
                        fontSize: '15px',
                        backgroundColor: 'var(--ig-primary)',
                        transition: 'all 0.2s ease'
                      }}
                      onFocus={(e) => e.target.style.borderColor = 'var(--ig-blue)'}
                      onBlur={(e) => e.target.style.borderColor = 'var(--ig-border)'}
                    />
                  </div>
                  <div>
                    <label style={{ fontSize: '14px', fontWeight: 600, marginBottom: '8px', display: 'block', color: 'var(--ig-text-primary)' }}>
                      End Time
                    </label>
                    <input 
                      type="time" 
                      style={{
                        width: '100%',
                        padding: '14px 16px',
                        border: '1px solid var(--ig-border)',
                        borderRadius: '10px',
                        fontSize: '15px',
                        backgroundColor: 'var(--ig-primary)',
                        transition: 'all 0.2s ease'
                      }}
                      onFocus={(e) => e.target.style.borderColor = 'var(--ig-blue)'}
                      onBlur={(e) => e.target.style.borderColor = 'var(--ig-border)'}
                    />
                  </div>
                </div>
                <div>
                  <label style={{ fontSize: '14px', fontWeight: 600, marginBottom: '8px', display: 'block', color: 'var(--ig-text-primary)' }}>
                    Hourly Rate
                  </label>
                  <div style={{ position: 'relative' }}>
                    <span style={{
                      position: 'absolute',
                      left: '16px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      fontSize: '15px',
                      fontWeight: 600,
                      color: 'var(--ig-text-secondary)'
                    }}>₹</span>
                    <input 
                      type="number" 
                      placeholder="5.00"
                      style={{
                        width: '100%',
                        padding: '14px 16px 14px 36px',
                        border: '1px solid var(--ig-border)',
                        borderRadius: '10px',
                        fontSize: '15px',
                        backgroundColor: 'var(--ig-primary)',
                        transition: 'all 0.2s ease'
                      }}
                      onFocus={(e) => e.target.style.borderColor = 'var(--ig-blue)'}
                      onBlur={(e) => e.target.style.borderColor = 'var(--ig-border)'}
                    />
                  </div>
                </div>
              </div>
            </div>
          );
        case 4:
          return (
            <div className="space-y-4">
              <h3 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '20px', color: 'var(--ig-text-primary)' }}>Terms & Conditions</h3>
              <div style={{
                maxHeight: '340px',
                overflowY: 'auto',
                padding: '20px',
                backgroundColor: 'var(--ig-hover)',
                borderRadius: '14px',
                border: '1px solid var(--ig-border)'
              }}>
                <h4 style={{ fontSize: '15px', fontWeight: 600, marginBottom: '14px', color: 'var(--ig-blue)' }}>Host Responsibilities</h4>
                <ul style={{ fontSize: '13px', color: 'var(--ig-text-secondary)', lineHeight: 1.7, paddingLeft: '20px', marginBottom: '20px' }}>
                  <li style={{ marginBottom: '8px' }}>Ensure parking spot is clean and accessible</li>
                  <li style={{ marginBottom: '8px' }}>Provide accurate location and timing information</li>
                  <li style={{ marginBottom: '8px' }}>Respond to booking requests within 2 hours</li>
                  <li style={{ marginBottom: '8px' }}>Maintain property insurance coverage</li>
                </ul>
                
                <h4 style={{ fontSize: '15px', fontWeight: 600, margin: '20px 0 14px 0', color: 'var(--ig-blue)' }}>Payment & Cancellation</h4>
                <ul style={{ fontSize: '13px', color: 'var(--ig-text-secondary)', lineHeight: 1.7, paddingLeft: '20px' }}>
                  <li style={{ marginBottom: '8px' }}>Payment is processed automatically after booking</li>
                  <li style={{ marginBottom: '8px' }}>Cancellations must be made 2 hours before booking time</li>
                  <li style={{ marginBottom: '8px' }}>Service fee: 15% of total booking amount</li>
                </ul>
              </div>
              
              <div style={{
                padding: '18px 20px',
                backgroundColor: 'rgba(0, 149, 246, 0.1)',
                borderRadius: '14px',
                border: '1px solid var(--ig-blue)'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <input 
                    type="checkbox" 
                    style={{ width: '18px', height: '18px', cursor: 'pointer' }}
                  />
                  <label style={{ fontSize: '13px', color: 'var(--ig-text-primary)', fontWeight: 500, cursor: 'pointer' }}>
                    I agree to the Terms & Conditions and Community Guidelines
                  </label>
                </div>
              </div>
            </div>
          );
        default:
          return null;
      }
    };

    return (
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.85)',
        backdropFilter: 'blur(4px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000,
        padding: '20px'
      }}>
        <div style={{
          backgroundColor: 'var(--ig-primary)',
          borderRadius: '16px',
          width: '100%',
          maxWidth: '800px',
          maxHeight: '92vh',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '0 20px 60px rgba(0, 0, 0, 0.5), 0 0 1px rgba(255, 255, 255, 0.1) inset',
          border: '1px solid rgba(255, 255, 255, 0.1)'
        }}>
          {/* Header */}
          <div style={{
            padding: '24px 28px',
            borderBottom: '1px solid var(--ig-border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            background: 'linear-gradient(180deg, rgba(0, 149, 246, 0.05) 0%, transparent 100%)'
          }}>
            <h2 style={{ fontSize: '20px', fontWeight: 700, margin: 0, color: 'var(--ig-blue)' }}>
              List Your Parking Spot
            </h2>
            <button 
              onClick={() => setShowCreateModal(false)}
              style={{
                background: 'var(--ig-hover)',
                border: 'none',
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                fontSize: '20px',
                color: 'var(--ig-text-secondary)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.target.style.background = 'var(--ig-border)';
                e.target.style.color = 'var(--ig-text-primary)';
              }}
              onMouseLeave={(e) => {
                e.target.style.background = 'var(--ig-hover)';
                e.target.style.color = 'var(--ig-text-secondary)';
              }}
            >
              ×
            </button>
          </div>

          {/* Progress Stepper */}
          <div style={{ padding: '24px 28px', borderBottom: '1px solid var(--ig-border)', backgroundColor: 'var(--ig-hover)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              {steps.map((step, index) => {
                const Icon = step.icon;
                const isActive = index === currentStep;
                const isCompleted = index < currentStep;
                
                return (
                  <React.Fragment key={index}>
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      opacity: isActive || isCompleted ? 1 : 0.5,
                      transition: 'all 0.3s ease'
                    }}>
                      <div style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: '50%',
                        backgroundColor: isActive ? 'var(--ig-blue)' : isCompleted ? '#10b981' : 'var(--ig-border)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: isActive ? '0 0 0 4px rgba(0, 149, 246, 0.2)' : 'none',
                        transition: 'all 0.3s ease'
                      }}>
                        {isCompleted ? (
                          <CheckCircle className="w-5 h-5" style={{ color: 'white' }} />
                        ) : (
                          <Icon className="w-5 h-5" style={{ color: isActive ? 'white' : 'var(--ig-text-secondary)' }} />
                        )}
                      </div>
                      <span style={{
                        fontSize: '13px',
                        fontWeight: isActive ? 700 : 500,
                        color: isActive ? 'var(--ig-blue)' : 'var(--ig-text-secondary)',
                        display: window.innerWidth > 480 ? 'block' : 'none'
                      }}>
                        {step.title}
                      </span>
                    </div>
                    {index < steps.length - 1 && (
                      <div style={{
                        flex: 1,
                        height: '3px',
                        backgroundColor: index < currentStep ? '#10b981' : 'var(--ig-border)',
                        margin: '0 10px',
                        borderRadius: '2px',
                        transition: 'all 0.3s ease'
                      }} />
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </div>

          {/* Content */}
          <div style={{ padding: '28px 32px', flex: 1, overflowY: 'auto' }}>
            {renderStepContent()}
          </div>

          {/* Footer */}
          <div style={{
            padding: '24px 28px',
            borderTop: '1px solid var(--ig-border)',
            display: 'flex',
            gap: '16px',
            justifyContent: 'space-between',
            backgroundColor: 'var(--ig-hover)'
          }}>
            {currentStep > 0 && (
              <button 
                onClick={() => setCurrentStep(currentStep - 1)}
                className="btn-secondary"
                style={{ 
                  flex: 1, 
                  padding: '14px 24px', 
                  fontSize: '15px', 
                  fontWeight: 600,
                  borderRadius: '12px',
                  transition: 'all 0.2s ease'
                }}
              >
                Previous
              </button>
            )}
            <button 
              onClick={() => {
                if (currentStep < steps.length - 1) {
                  setCurrentStep(currentStep + 1);
                } else {
                  setShowCreateModal(false);
                  setCurrentStep(0);
                }
              }}
              className="btn-instagram"
              style={{ 
                flex: 1, 
                padding: '14px 24px', 
                fontSize: '15px', 
                fontWeight: 700,
                borderRadius: '12px',
                boxShadow: '0 4px 12px rgba(0, 149, 246, 0.3)',
                transition: 'all 0.2s ease'
              }}
            >
              {currentStep === steps.length - 1 ? 'Submit Listing' : 'Next'}
            </button>
          </div>
        </div>
      </div>
    );
  };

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
                  onClick={() => navigate('/dashboard')}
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
                <div style={{ flex: 1 }}>
                  <h1 style={{ fontSize: '24px', fontWeight: 600, margin: 0 }}>Car Parking</h1>
                  <p style={{ fontSize: '14px', color: 'var(--ig-text-secondary)', margin: 0 }}>
                    Find and share parking spots in your community
                  </p>
                </div>
                <button 
                  onClick={() => setShowCreateModal(true)}
                  className="btn-instagram"
                  style={{ fontSize: '14px', padding: '10px 20px', backgroundColor: 'var(--ig-blue)', color: 'white', border: 'none' }}
                >
                  List Your Spot
                </button>
              </div>
            </div>

            {/* Category Bar */}
            <div style={{ marginLeft: '-40px', marginRight: '-40px', marginBottom: '20px' }}>
              <CategoryBar />
            </div>

              {/* Stats Header */}
              <div style={{
                backgroundColor: 'var(--ig-primary)',
                border: '1px solid var(--ig-border)',
                borderRadius: '12px',
                padding: '20px',
                marginBottom: '20px'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                  <h3 style={{ fontSize: '18px', fontWeight: 600, margin: 0 }}>Parking Availability</h3>
                  <span style={{ fontSize: '14px', color: 'var(--ig-text-secondary)' }}>Real-time data</span>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}>
                  <div style={{
                    padding: '16px',
                    backgroundColor: 'rgba(0, 149, 246, 0.1)',
                    borderRadius: '8px',
                    border: '1px solid var(--ig-blue)'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                      <div style={{
                        width: '8px',
                        height: '8px',
                        borderRadius: '50%',
                        backgroundColor: 'var(--ig-green)'
                      }} />
                      <span style={{ fontSize: '14px', fontWeight: 600 }}>Available</span>
                    </div>
                    <div style={{ fontSize: '24px', fontWeight: 700, color: 'var(--ig-blue)' }}>
                      {loading ? '...' : parkingStats.totalAvailable}
                    </div>
                    <div style={{ fontSize: '12px', color: 'var(--ig-text-secondary)' }}>spots free</div>
                  </div>
                  <div style={{
                    padding: '16px',
                    backgroundColor: 'rgba(255, 48, 64, 0.1)',
                    borderRadius: '8px',
                    border: '1px solid var(--ig-red)'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                      <div style={{
                        width: '8px',
                        height: '8px',
                        borderRadius: '50%',
                        backgroundColor: 'var(--ig-red)'
                      }} />
                      <span style={{ fontSize: '14px', fontWeight: 600 }}>Reserved</span>
                    </div>
                    <div style={{ fontSize: '24px', fontWeight: 700, color: 'var(--ig-red)' }}>
                      {loading ? '...' : parkingStats.totalReserved}
                    </div>
                    <div style={{ fontSize: '12px', color: 'var(--ig-text-secondary)' }}>spots booked</div>
                  </div>
                </div>
              </div>

              {/* Parking Spot Listings */}
              <div>
                {loading && (
                  <div style={{ textAlign: 'center', padding: '40px', color: 'var(--ig-text-secondary)' }}>
                    Loading parking spots...
                  </div>
                )}
                
                {error && (
                  <div style={{ 
                    padding: '16px', 
                    backgroundColor: 'rgba(255, 48, 64, 0.1)', 
                    border: '1px solid var(--ig-red)',
                    borderRadius: '12px',
                    color: 'var(--ig-red)',
                    marginBottom: '16px'
                  }}>
                    {error}
                  </div>
                )}
                
                {/* Show sample spots when no API data or when there's an error */}
                {!loading && (parkingSpots.length === 0 || error) && (
                  <>
                    
                    {sampleParkingSpots.map((spot) => {
                      const location = spot.location || {};
                      const pricing = spot.pricing || {};
                      const locality = location.locality || '';
                      const area = location.area || '';
                      const region = location.region || '';
                      const district = location.district || '';
                      const state = location.state || '';
                      const country = location.country || '';
                      const hourlyRate = pricing.hourly_rate || 0;
                      const totalSpots = spot.total_spots || 0;
                      const availableSpots = spot.available_spots || 0;
                      const rating = spot.rating || 0;
                      
                      return (
                        <div 
                          key={spot.id}
                          style={{
                            backgroundColor: 'var(--ig-primary)',
                            border: '2px solid var(--ig-blue)',
                            borderRadius: '16px',
                            overflow: 'hidden',
                            marginBottom: '20px',
                            cursor: 'pointer',
                            transition: 'all 0.3s ease',
                            boxShadow: '0 4px 12px rgba(0, 149, 246, 0.15)'
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.transform = 'translateY(-4px)';
                            e.currentTarget.style.boxShadow = '0 8px 25px rgba(0, 149, 246, 0.25)';
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.transform = 'translateY(0)';
                            e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 149, 246, 0.15)';
                          }}
                        >
                          {/* Image Section */}
                          <div style={{ 
                            width: '100%', 
                            height: '200px', 
                            backgroundColor: 'var(--ig-hover)',
                            position: 'relative',
                            overflow: 'hidden'
                          }}>
                            <img 
                              src={spot.image} 
                              alt={`${locality} parking`}
                              style={{
                                width: '100%',
                                height: '100%',
                                objectFit: 'cover'
                              }}
                            />
                            <div style={{
                              position: 'absolute',
                              top: '12px',
                              right: '12px',
                              backgroundColor: 'rgba(255, 255, 255, 0.95)',
                              padding: '6px 12px',
                              borderRadius: '20px',
                              fontSize: '12px',
                              fontWeight: 700,
                              color: 'var(--ig-blue)',
                              boxShadow: '0 2px 8px rgba(0, 0, 0, 0.2)'
                            }}>
                              Featured
                            </div>
                          </div>

                          {/* Content Section */}
                          <div style={{ padding: '20px' }}>
                            {/* Location Hierarchy */}
                            <div style={{ marginBottom: '16px' }}>
                              <h4 style={{ 
                                fontSize: '18px', 
                                fontWeight: 700, 
                                marginBottom: '8px',
                                color: 'var(--ig-text-primary)'
                              }}>
                                {locality}
                              </h4>
                              <div style={{ 
                                display: 'flex', 
                                alignItems: 'center', 
                                gap: '6px',
                                fontSize: '13px',
                                color: 'var(--ig-text-secondary)',
                                marginBottom: '6px',
                                flexWrap: 'wrap'
                              }}>
                                <MapPin className="w-3 h-3" style={{ color: 'var(--ig-blue)' }} />
                                <span>{area}</span>
                                <span>•</span>
                                <span>{region}</span>
                              </div>
                              <div style={{ 
                                fontSize: '12px',
                                color: 'var(--ig-text-secondary)',
                                fontStyle: 'italic'
                              }}>
                                {district}, {state}, {country}
                              </div>
                            </div>

                            {/* Description */}
                            <p style={{
                              fontSize: '13px',
                              color: 'var(--ig-text-secondary)',
                              marginBottom: '16px',
                              lineHeight: 1.5
                            }}>
                              {spot.description}
                            </p>

                            {/* Stats Row */}
                            <div style={{ 
                              display: 'flex', 
                              alignItems: 'center', 
                              gap: '16px',
                              marginBottom: '16px',
                              paddingBottom: '16px',
                              borderBottom: '1px solid var(--ig-border)'
                            }}>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                                <Star className="w-4 h-4" style={{ color: '#FFD700', fill: '#FFD700' }} />
                                <span style={{ fontSize: '14px', fontWeight: 600 }}>{rating.toFixed(1)}</span>
                              </div>
                              <div style={{ fontSize: '13px', color: 'var(--ig-text-secondary)' }}>
                                <span style={{ fontWeight: 600, color: 'var(--ig-text-primary)' }}>{totalSpots}</span> total slots
                              </div>
                              <span style={{
                                fontSize: '12px',
                                fontWeight: 600,
                                color: 'var(--ig-green)',
                                backgroundColor: 'rgba(0, 200, 0, 0.15)',
                                padding: '4px 10px',
                                borderRadius: '12px'
                              }}>
                                {availableSpots} available
                              </span>
                            </div>

                            {/* Price and Action */}
                            <div style={{ 
                              display: 'flex', 
                              alignItems: 'center', 
                              justifyContent: 'space-between'
                            }}>
                              <div>
                                <div style={{ 
                                  fontSize: '24px', 
                                  fontWeight: 700, 
                                  color: 'var(--ig-blue)',
                                  lineHeight: 1
                                }}>
                                  ₹{hourlyRate}
                                </div>
                                <div style={{ 
                                  fontSize: '12px', 
                                  color: 'var(--ig-text-secondary)',
                                  marginTop: '2px'
                                }}>
                                  per hour
                                </div>
                              </div>
                              <button 
                                className="btn-instagram"
                                style={{ 
                                  fontSize: '14px', 
                                  padding: '12px 24px',
                                  fontWeight: 700,
                                  borderRadius: '10px',
                                  backgroundColor: 'var(--ig-blue)',
                                  color: 'white',
                                  border: 'none',
                                  cursor: 'pointer',
                                  boxShadow: '0 4px 12px rgba(0, 149, 246, 0.3)'
                                }}
                              >
                                Book Now
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </>
                )}
                
                {/* Show API data when available */}
                {parkingSpots.map((spot) => {
                  // Handle API response format
                  const location = spot.location || {};
                  const pricing = spot.pricing || {};
                  const locality = location.locality || '';
                  const area = location.area || '';
                  const region = location.region || '';
                  const district = location.district || '';
                  const state = location.state || '';
                  const country = location.country || '';
                  const hourlyRate = pricing.hourly_rate || 0;
                  const totalSpots = spot.total_spots || 0;
                  const availableSpots = spot.available_spots || 0;
                  const rating = spot.rating || 0;
                  
                  return (
                    <div 
                      key={spot.id}
                      style={{
                        backgroundColor: 'var(--ig-primary)',
                        border: '1px solid var(--ig-border)',
                        borderRadius: '12px',
                        padding: '20px',
                        marginBottom: '16px',
                        cursor: 'pointer',
                        transition: 'all 0.2s ease',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = 'var(--ig-blue)';
                        e.currentTarget.style.transform = 'translateY(-2px)';
                        e.currentTarget.style.boxShadow = '0 8px 25px rgba(0, 0, 0, 0.15)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = 'var(--ig-border)';
                        e.currentTarget.style.transform = 'translateY(0)';
                        e.currentTarget.style.boxShadow = 'none';
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                        <div>
                          <h4 style={{ fontSize: '16px', fontWeight: 600, marginBottom: '4px' }}>
                            {locality}, {area}
                          </h4>
                          <div style={{ fontSize: '12px', color: 'var(--ig-text-secondary)', marginBottom: '6px' }}>
                            {region} • {district}
                          </div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                            <Star className="w-4 h-4" style={{ color: '#FFD700', fill: '#FFD700' }} />
                            <span style={{ fontSize: '14px', fontWeight: 500 }}>{rating.toFixed(1)}</span>
                            <span style={{ fontSize: '12px', color: 'var(--ig-text-secondary)', marginLeft: '8px' }}>
                              {totalSpots} total spots
                            </span>
                          </div>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                          <div style={{ fontSize: '18px', fontWeight: 700, color: 'var(--ig-blue)' }}>
                            ₹{hourlyRate}/hour
                          </div>
                          <div style={{ fontSize: '12px', color: 'var(--ig-text-secondary)' }}>
                            per hour
                          </div>
                        </div>
                      </div>
                      
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                            <MapPin className="w-4 h-4" style={{ color: 'var(--ig-text-secondary)' }} />
                            <span style={{ fontSize: '12px', color: 'var(--ig-text-secondary)' }}>
                              {spot.description || '5 min walk from main entrance'}
                            </span>
                          </div>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                          <span style={{
                            fontSize: '12px',
                            fontWeight: 600,
                            color: availableSpots > 5 ? 'var(--ig-green)' : availableSpots > 0 ? '#FFB800' : 'var(--ig-red)',
                            backgroundColor: availableSpots > 5 ? 'rgba(0, 200, 0, 0.1)' : availableSpots > 0 ? 'rgba(255, 184, 0, 0.1)' : 'rgba(255, 48, 64, 0.1)',
                            padding: '4px 8px',
                            borderRadius: '12px'
                          }}>
                            {availableSpots > 0 ? `${availableSpots} available` : 'Full'}
                          </span>
                          <button 
                            className="btn-instagram"
                            style={{ 
                              fontSize: '12px', 
                              padding: '8px 16px',
                              backgroundColor: availableSpots === 0 ? 'var(--ig-text-secondary)' : 'var(--ig-blue)',
                              color: 'white',
                              border: 'none',
                              cursor: availableSpots === 0 ? 'not-allowed' : 'pointer'
                            }}
                            disabled={availableSpots === 0}
                          >
                            {availableSpots > 0 ? 'Book Now' : 'Waitlist'}
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
          </div>
        </main>

        {/* Right Sidebar - Filters & Your Parking Spots */}
        <aside className="right-sidebar">
          <div style={{ padding: '0 20px' }}>
            {/* Your Parking Spots Section */}
            <div style={{
              backgroundColor: 'var(--ig-primary)',
              border: '1px solid var(--ig-border)',
              borderRadius: '12px',
              padding: '20px',
              marginBottom: '20px'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                <h3 style={{ fontSize: '18px', fontWeight: 600, margin: 0 }}>Your Parking Spots</h3>
                <button 
                    onClick={() => setShowCreateModal(true)}
                    style={{
                      background: 'none',
                      border: 'none',
                      padding: '6px',
                      cursor: 'pointer',
                      borderRadius: '50%',
                      backgroundColor: 'var(--ig-hover)'
                    }}
                  >
                    <Plus className="w-4 h-4" style={{ color: 'var(--ig-blue)' }} />
                  </button>
                </div>
                
                <div style={{ marginBottom: '16px' }}>
                  {userSpotsLoading ? (
                    <div style={{ textAlign: 'center', padding: '20px', color: 'var(--ig-text-secondary)', fontSize: '13px' }}>
                      Loading your spots...
                    </div>
                  ) : !isAuthenticated ? (
                    <div style={{ textAlign: 'center', padding: '20px', color: 'var(--ig-text-secondary)', fontSize: '13px' }}>
                      Please login to see your parking spots
                    </div>
                  ) : userParkingSpots.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '20px', color: 'var(--ig-text-secondary)', fontSize: '13px' }}>
                      You haven't listed any parking spots yet
                    </div>
                  ) : (
                    userParkingSpots.map((spot) => {
                      const location = spot.location || {};
                      return (
                        <div 
                          key={spot.id}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            padding: '12px 0',
                            borderBottom: '1px solid var(--ig-border)',
                            marginBottom: '8px'
                          }}
                        >
                          <div style={{ flex: 1 }}>
                            <div style={{ fontSize: '14px', fontWeight: 600, marginBottom: '2px' }}>
                              {location.locality || 'N/A'}
                            </div>
                            <div style={{ fontSize: '12px', color: 'var(--ig-text-secondary)' }}>
                              {location.area || 'N/A'} • {spot.total_bookings || 0} bookings
                            </div>
                          </div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span style={{
                              fontSize: '10px',
                              fontWeight: 600,
                              color: spot.status === 'active' ? 'var(--ig-green)' : spot.status === 'under_review' ? '#FFB800' : 'var(--ig-text-secondary)',
                              backgroundColor: spot.status === 'active' ? 'rgba(0, 200, 0, 0.1)' : spot.status === 'under_review' ? 'rgba(255, 184, 0, 0.1)' : 'var(--ig-hover)',
                              padding: '3px 6px',
                              borderRadius: '6px',
                              textTransform: 'capitalize'
                            }}>
                              {spot.status || 'pending'}
                            </span>
                            <button style={{
                              background: 'none',
                              border: 'none',
                              padding: '4px',
                              cursor: 'pointer',
                              color: 'var(--ig-text-secondary)'
                            }}>
                              <Edit className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
                
                {isAuthenticated && userParkingSpots.length > 0 && (
                  <button 
                    style={{
                      width: '100%',
                      fontSize: '12px',
                      color: 'var(--ig-blue)',
                      fontWeight: 600,
                      border: 'none',
                      background: 'none',
                      cursor: 'pointer',
                      padding: '8px 0'
                    }}
                  >
                    Manage All Spots
                  </button>
                )}
              </div>

              {/* Filters Section */}
              <div style={{
                backgroundColor: 'var(--ig-primary)',
                border: '1px solid var(--ig-border)',
                borderRadius: '12px',
                padding: '20px'
              }}>
                <h3 style={{ fontSize: '18px', fontWeight: 600, marginBottom: '16px' }}>Filters</h3>
                
                {/* Country Filter */}
                <div style={{ marginBottom: '20px' }}>
                  <label style={{ fontSize: '14px', fontWeight: 500, marginBottom: '8px', display: 'block' }}>
                    Country
                  </label>
                  <select 
                    value={filters.country}
                    onChange={(e) => handleFilterChange('country', e.target.value)}
                    style={{
                      width: '100%',
                      padding: '12px',
                      border: '1px solid var(--ig-border)',
                      borderRadius: '8px',
                      backgroundColor: 'var(--ig-primary)',
                      fontSize: '14px',
                      cursor: 'pointer'
                    }}
                  >
                    <option value="">All Countries</option>
                    <option value="India">India</option>
                    <option value="USA">USA</option>
                    <option value="UK">UK</option>
                    <option value="Canada">Canada</option>
                  </select>
                </div>

                {/* State Filter */}
                <div style={{ marginBottom: '20px' }}>
                  <label style={{ fontSize: '14px', fontWeight: 500, marginBottom: '8px', display: 'block' }}>
                    State
                  </label>
                  <select 
                    value={filters.state}
                    onChange={(e) => handleFilterChange('state', e.target.value)}
                    style={{
                      width: '100%',
                      padding: '12px',
                      border: '1px solid var(--ig-border)',
                      borderRadius: '8px',
                      backgroundColor: 'var(--ig-primary)',
                      fontSize: '14px',
                      cursor: 'pointer'
                    }}
                  >
                    <option value="">All States</option>
                    <option value="Tamil Nadu">Tamil Nadu</option>
                    <option value="Karnataka">Karnataka</option>
                    <option value="Kerala">Kerala</option>
                    <option value="Maharashtra">Maharashtra</option>
                    <option value="Delhi">Delhi</option>
                  </select>
                </div>

                {/* Region Filter */}
                <div style={{ marginBottom: '20px' }}>
                  <label style={{ fontSize: '14px', fontWeight: 500, marginBottom: '8px', display: 'block' }}>
                    Region
                  </label>
                  <select 
                    value={filters.region}
                    onChange={(e) => handleFilterChange('region', e.target.value)}
                    style={{
                      width: '100%',
                      padding: '12px',
                      border: '1px solid var(--ig-border)',
                      borderRadius: '8px',
                      backgroundColor: 'var(--ig-primary)',
                      fontSize: '14px',
                      cursor: 'pointer'
                    }}
                  >
                    <option value="">All Regions</option>
                    <option value="Coimbatore North">Coimbatore North</option>
                    <option value="Coimbatore South">Coimbatore South</option>
                    <option value="Coimbatore East">Coimbatore East</option>
                    <option value="Coimbatore West">Coimbatore West</option>
                    <option value="Coimbatore Central">Coimbatore Central</option>
                  </select>
                </div>

                {/* Area Filter */}
                <div style={{ marginBottom: '20px' }}>
                  <label style={{ fontSize: '14px', fontWeight: 500, marginBottom: '8px', display: 'block' }}>
                    Area
                  </label>
                  <select 
                    value={filters.area}
                    onChange={(e) => handleFilterChange('area', e.target.value)}
                    style={{
                      width: '100%',
                      padding: '12px',
                      border: '1px solid var(--ig-border)',
                      borderRadius: '8px',
                      backgroundColor: 'var(--ig-primary)',
                      fontSize: '14px',
                      cursor: 'pointer'
                    }}
                  >
                    <option value="">All Areas</option>
                    <option value="Peelamedu">Peelamedu</option>
                    <option value="Gandhipuram">Gandhipuram</option>
                    <option value="Singanallur">Singanallur</option>
                    <option value="RS Puram">RS Puram</option>
                    <option value="Saravanampatti">Saravanampatti</option>
                  </select>
                </div>

                {/* Calendar Filter */}
                <div style={{ marginBottom: '20px' }}>
                  <label style={{ fontSize: '14px', fontWeight: 500, marginBottom: '8px', display: 'block' }}>
                    Date
                  </label>
                  <input 
                    type="date" 
                    style={{
                      width: '100%',
                      padding: '12px',
                      border: '1px solid var(--ig-border)',
                      borderRadius: '8px',
                      backgroundColor: 'var(--ig-primary)',
                      fontSize: '14px'
                    }}
                  />
                </div>

                {/* Time Filter */}
                <div style={{ marginBottom: '20px' }}>
                  <label style={{ fontSize: '14px', fontWeight: 500, marginBottom: '8px', display: 'block' }}>
                    Time
                  </label>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                    <input 
                      type="time" 
                      style={{
                        padding: '12px',
                        border: '1px solid var(--ig-border)',
                        borderRadius: '8px',
                        backgroundColor: 'var(--ig-primary)',
                        fontSize: '14px'
                      }}
                    />
                    <input 
                      type="time" 
                      style={{
                        padding: '12px',
                        border: '1px solid var(--ig-border)',
                        borderRadius: '8px',
                        backgroundColor: 'var(--ig-primary)',
                        fontSize: '14px'
                      }}
                    />
                  </div>
                </div>

                {/* Price Range */}
                <div style={{ marginBottom: '20px' }}>
                  <label style={{ fontSize: '14px', fontWeight: 500, marginBottom: '8px', display: 'block' }}>
                    Price Range
                  </label>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <input 
                      type="number" 
                      placeholder="Min"
                      value={filters.min_price}
                      onChange={(e) => handleFilterChange('min_price', e.target.value)}
                      style={{
                        width: '80px',
                        padding: '10px 8px',
                        border: '1px solid var(--ig-border)',
                        borderRadius: '8px',
                        backgroundColor: 'var(--ig-primary)',
                        fontSize: '13px',
                        textAlign: 'center'
                      }}
                    />
                    <span style={{ color: 'var(--ig-text-secondary)', fontSize: '12px', minWidth: '20px', textAlign: 'center' }}>to</span>
                    <input 
                      type="number" 
                      placeholder="Max"
                      value={filters.max_price}
                      onChange={(e) => handleFilterChange('max_price', e.target.value)}
                      style={{
                        width: '80px',
                        padding: '10px 8px',
                        border: '1px solid var(--ig-border)',
                        borderRadius: '8px',
                        backgroundColor: 'var(--ig-primary)',
                        fontSize: '13px',
                        textAlign: 'center'
                      }}
                    />
                    <span style={{ fontSize: '12px', color: 'var(--ig-text-secondary)', marginLeft: '4px' }}>₹/hr</span>
                  </div>
                </div>

                <button 
                  onClick={applyFilters}
                  className="btn-instagram" 
                  style={{ 
                    width: '100%', 
                    fontSize: '14px', 
                    padding: '12px',
                    backgroundColor: 'var(--ig-blue)',
                    color: 'white',
                    border: 'none',
                    fontWeight: '600',
                    cursor: 'pointer'
                  }}
                >
                  {loading ? 'Loading...' : 'Apply Filters'}
                </button>
              </div>
          </div>
        </aside>
      </div>

      {/* Create Parking Modal */}
      {showCreateModal && <CreateParkingModal />}
    </div>
  );
};

export default CarParkingPage;
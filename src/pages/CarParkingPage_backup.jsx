import React, { useState } from 'react';
import { ArrowLeft, MapPin, Calendar, Clock, Star, Upload, Camera, FileText, CreditCard, Shield, CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import LefSidebar from '../components/LefSidebar';
import { useAuth } from '../contexts/AuthContext';

const CarParkingPage = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [currentStep, setCurrentStep] = useState(0);
  const [showCreateModal, setShowCreateModal] = useState(false);

  // Mock parking data
  const parkingSpots = [
    { id: 1, location: 'Block A - Level 1', spots: 15, price: '$5/hour', rating: 4.8, available: 8 },
    { id: 2, location: 'Block B - Ground Floor', spots: 12, price: '$4/hour', rating: 4.5, available: 5 },
    { id: 3, location: 'Block C - Level 2', spots: 20, price: '$6/hour', rating: 4.9, available: 12 },
    { id: 4, location: 'Visitor Parking', spots: 8, price: '$3/hour', rating: 4.2, available: 2 },
    { id: 5, location: 'Block D - Basement', spots: 25, price: '$4.5/hour', rating: 4.7, available: 18 },
  ];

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
              <h3 style={{ fontSize: '18px', fontWeight: 600, marginBottom: '16px' }}>Upload Parking Spot Images</h3>
              <div style={{
                border: '2px dashed var(--ig-border)',
                borderRadius: '12px',
                padding: '40px 20px',
                textAlign: 'center',
                backgroundColor: 'var(--ig-hover)'
              }}>
                <Camera className="w-12 h-12 mx-auto mb-4" style={{ color: 'var(--ig-text-secondary)' }} />
                <p style={{ fontSize: '14px', color: 'var(--ig-text-secondary)', marginBottom: '16px' }}>
                  Upload clear photos of your parking spot
                </p>
                <button className="btn-instagram" style={{ fontSize: '14px', padding: '10px 20px' }}>
                  <Upload className="w-4 h-4 mr-2" />
                  Choose Photos
                </button>
              </div>
              <p style={{ fontSize: '12px', color: 'var(--ig-text-secondary)' }}>
                Tip: Include photos from different angles and lighting conditions
              </p>
            </div>
          );
        case 1:
          return (
            <div className="space-y-4">
              <h3 style={{ fontSize: '18px', fontWeight: 600, marginBottom: '16px' }}>Location Details</h3>
              <div className="space-y-3">
                <div>
                  <label style={{ fontSize: '14px', fontWeight: 500, marginBottom: '6px', display: 'block' }}>
                    Block/Building
                  </label>
                  <input 
                    type="text" 
                    placeholder="e.g., Block A, Building 1" 
                    style={{
                      width: '100%',
                      padding: '12px',
                      border: '1px solid var(--ig-border)',
                      borderRadius: '8px',
                      fontSize: '14px'
                    }}
                  />
                </div>
                <div>
                  <label style={{ fontSize: '14px', fontWeight: 500, marginBottom: '6px', display: 'block' }}>
                    Floor/Level
                  </label>
                  <select style={{
                    width: '100%',
                    padding: '12px',
                    border: '1px solid var(--ig-border)',
                    borderRadius: '8px',
                    fontSize: '14px'
                  }}>
                    <option>Basement</option>
                    <option>Ground Floor</option>
                    <option>Level 1</option>
                    <option>Level 2</option>
                    <option>Level 3</option>
                  </select>
                </div>
                <div>
                  <label style={{ fontSize: '14px', fontWeight: 500, marginBottom: '6px', display: 'block' }}>
                    Spot Number (Optional)
                  </label>
                  <input 
                    type="text" 
                    placeholder="e.g., A-15, B-22" 
                    style={{
                      width: '100%',
                      padding: '12px',
                      border: '1px solid var(--ig-border)',
                      borderRadius: '8px',
                      fontSize: '14px'
                    }}
                  />
                </div>
              </div>
            </div>
          );
        case 2:
          return (
            <div className="space-y-4">
              <h3 style={{ fontSize: '18px', fontWeight: 600, marginBottom: '16px' }}>Document Verification</h3>
              <div className="space-y-4">
                <div style={{
                  padding: '16px',
                  backgroundColor: 'var(--ig-hover)',
                  borderRadius: '12px',
                  border: '1px solid var(--ig-border)'
                }}>
                  <h4 style={{ fontSize: '14px', fontWeight: 600, marginBottom: '8px' }}>Property Ownership</h4>
                  <p style={{ fontSize: '12px', color: 'var(--ig-text-secondary)', marginBottom: '12px' }}>
                    Upload property documents to verify ownership
                  </p>
                  <button className="btn-secondary" style={{ fontSize: '12px', padding: '8px 16px' }}>
                    <FileText className="w-4 h-4 mr-2" />
                    Upload Document
                  </button>
                </div>
                <div style={{
                  padding: '16px',
                  backgroundColor: 'var(--ig-hover)',
                  borderRadius: '12px',
                  border: '1px solid var(--ig-border)'
                }}>
                  <h4 style={{ fontSize: '14px', fontWeight: 600, marginBottom: '8px' }}>Identity Verification</h4>
                  <p style={{ fontSize: '12px', color: 'var(--ig-text-secondary)', marginBottom: '12px' }}>
                    Verify your identity with government-issued ID
                  </p>
                  <button className="btn-secondary" style={{ fontSize: '12px', padding: '8px 16px' }}>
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
              <h3 style={{ fontSize: '18px', fontWeight: 600, marginBottom: '16px' }}>Timing & Pricing</h3>
              <div className="space-y-4">
                <div>
                  <h4 style={{ fontSize: '14px', fontWeight: 600, marginBottom: '12px' }}>Availability</h4>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '8px', marginBottom: '16px' }}>
                    {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => (
                      <button 
                        key={day}
                        style={{
                          padding: '8px 4px',
                          fontSize: '12px',
                          border: '1px solid var(--ig-border)',
                          borderRadius: '6px',
                          backgroundColor: 'var(--ig-primary)'
                        }}
                      >
                        {day}
                      </button>
                    ))}
                  </div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <div>
                    <label style={{ fontSize: '14px', fontWeight: 500, marginBottom: '6px', display: 'block' }}>
                      Start Time
                    </label>
                    <input 
                      type="time" 
                      style={{
                        width: '100%',
                        padding: '12px',
                        border: '1px solid var(--ig-border)',
                        borderRadius: '8px',
                        fontSize: '14px'
                      }}
                    />
                  </div>
                  <div>
                    <label style={{ fontSize: '14px', fontWeight: 500, marginBottom: '6px', display: 'block' }}>
                      End Time
                    </label>
                    <input 
                      type="time" 
                      style={{
                        width: '100%',
                        padding: '12px',
                        border: '1px solid var(--ig-border)',
                        borderRadius: '8px',
                        fontSize: '14px'
                      }}
                    />
                  </div>
                </div>
                <div>
                  <label style={{ fontSize: '14px', fontWeight: 500, marginBottom: '6px', display: 'block' }}>
                    Hourly Rate
                  </label>
                  <div style={{ position: 'relative' }}>
                    <span style={{
                      position: 'absolute',
                      left: '12px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      fontSize: '14px',
                      color: 'var(--ig-text-secondary)'
                    }}>$</span>
                    <input 
                      type="number" 
                      placeholder="5.00"
                      style={{
                        width: '100%',
                        padding: '12px 12px 12px 30px',
                        border: '1px solid var(--ig-border)',
                        borderRadius: '8px',
                        fontSize: '14px'
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          );
        case 4:
          return (
            <div className="space-y-4">
              <h3 style={{ fontSize: '18px', fontWeight: 600, marginBottom: '16px' }}>Terms & Conditions</h3>
              <div style={{
                maxHeight: '300px',
                overflowY: 'auto',
                padding: '16px',
                backgroundColor: 'var(--ig-hover)',
                borderRadius: '12px',
                border: '1px solid var(--ig-border)'
              }}>
                <h4 style={{ fontSize: '14px', fontWeight: 600, marginBottom: '12px' }}>Host Responsibilities</h4>
                <ul style={{ fontSize: '12px', color: 'var(--ig-text-secondary)', lineHeight: 1.6, paddingLeft: '16px' }}>
                  <li>Ensure parking spot is clean and accessible</li>
                  <li>Provide accurate location and timing information</li>
                  <li>Respond to booking requests within 2 hours</li>
                  <li>Maintain property insurance coverage</li>
                </ul>
                
                <h4 style={{ fontSize: '14px', fontWeight: 600, margin: '16px 0 12px 0' }}>Payment & Cancellation</h4>
                <ul style={{ fontSize: '12px', color: 'var(--ig-text-secondary)', lineHeight: 1.6, paddingLeft: '16px' }}>
                  <li>Payment is processed automatically after booking</li>
                  <li>Cancellations must be made 2 hours before booking time</li>
                  <li>Service fee: 15% of total booking amount</li>
                </ul>
              </div>
              
              <div style={{
                padding: '16px',
                backgroundColor: 'rgba(0, 149, 246, 0.1)',
                borderRadius: '12px',
                border: '1px solid var(--ig-blue)'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <input 
                    type="checkbox" 
                    style={{ width: '16px', height: '16px' }}
                  />
                  <label style={{ fontSize: '12px', color: 'var(--ig-text-primary)' }}>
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
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000,
        padding: '20px'
      }}>
        <div style={{
          backgroundColor: 'var(--ig-primary)',
          borderRadius: '12px',
          width: '100%',
          maxWidth: '500px',
          maxHeight: '90vh',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column'
        }}>
          {/* Header */}
          <div style={{
            padding: '20px',
            borderBottom: '1px solid var(--ig-border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}>
            <h2 style={{ fontSize: '18px', fontWeight: 600, margin: 0 }}>
              List Your Parking Spot
            </h2>
            <button 
              onClick={() => setShowCreateModal(false)}
              style={{
                background: 'none',
                border: 'none',
                fontSize: '24px',
                color: 'var(--ig-text-secondary)',
                cursor: 'pointer'
              }}
            >
              ×
            </button>
          </div>

          {/* Progress Stepper */}
          <div style={{ padding: '20px', borderBottom: '1px solid var(--ig-border)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              {steps.map((step, index) => {
                const Icon = step.icon;
                const isActive = index === currentStep;
                const isCompleted = index < currentStep;
                
                return (
                  <React.Fragment key={index}>
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      opacity: isActive || isCompleted ? 1 : 0.5
                    }}>
                      <div style={{
                        width: '32px',
                        height: '32px',
                        borderRadius: '50%',
                        backgroundColor: isActive ? 'var(--ig-blue)' : isCompleted ? 'var(--ig-green)' : 'var(--ig-border)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}>
                        {isCompleted ? (
                          <CheckCircle className="w-4 h-4" style={{ color: 'white' }} />
                        ) : (
                          <Icon className="w-4 h-4" style={{ color: isActive ? 'white' : 'var(--ig-text-secondary)' }} />
                        )}
                      </div>
                      <span style={{
                        fontSize: '12px',
                        fontWeight: isActive ? 600 : 400,
                        color: isActive ? 'var(--ig-blue)' : 'var(--ig-text-secondary)',
                        display: window.innerWidth > 480 ? 'block' : 'none'
                      }}>
                        {step.title}
                      </span>
                    </div>
                    {index < steps.length - 1 && (
                      <div style={{
                        flex: 1,
                        height: '2px',
                        backgroundColor: index < currentStep ? 'var(--ig-green)' : 'var(--ig-border)',
                        margin: '0 8px'
                      }} />
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </div>

          {/* Content */}
          <div style={{ padding: '20px', flex: 1, overflowY: 'auto' }}>
            {renderStepContent()}
          </div>

          {/* Footer */}
          <div style={{
            padding: '20px',
            borderTop: '1px solid var(--ig-border)',
            display: 'flex',
            gap: '12px',
            justifyContent: 'space-between'
          }}>
            {currentStep > 0 && (
              <button 
                onClick={() => setCurrentStep(currentStep - 1)}
                className="btn-secondary"
                style={{ flex: 1 }}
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
              style={{ flex: 1 }}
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
        <div style={{ flex: 1, minHeight: '100vh', backgroundColor: 'var(--ig-primary)' }}>
          {/* Header */}
          <div style={{
            position: 'sticky',
            top: 0,
            backgroundColor: 'var(--ig-primary)',
            borderBottom: '1px solid var(--ig-border)',
            zIndex: 100,
            padding: '16px 20px'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <button 
                onClick={() => navigate(-1)}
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
                style={{ fontSize: '14px', padding: '10px 20px' }}
              >
                List Your Spot
              </button>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '20px', padding: '20px' }}>
            {/* Left Section - Parking Listings */}
            <div style={{ flex: 1 }}>
          <div style={{
            backgroundColor: 'var(--ig-primary)',
            border: '1px solid var(--ig-border)',
            borderRadius: '12px',
            padding: '20px'
          }}>
            <h3 style={{ fontSize: '18px', fontWeight: 600, marginBottom: '16px' }}>Filters</h3>
            
            {/* Region Filter */}
            <div style={{ marginBottom: '20px' }}>
              <label style={{ fontSize: '14px', fontWeight: 500, marginBottom: '8px', display: 'block' }}>
                Region
              </label>
              <select style={{
                width: '100%',
                padding: '12px',
                border: '1px solid var(--ig-border)',
                borderRadius: '8px',
                backgroundColor: 'var(--ig-primary)',
                fontSize: '14px'
              }}>
                <option>All Blocks</option>
                <option>Block A</option>
                <option>Block B</option>
                <option>Block C</option>
                <option>Block D</option>
                <option>Visitor Area</option>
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
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <input 
                  type="number" 
                  placeholder="Min" 
                  style={{
                    flex: 1,
                    padding: '12px',
                    border: '1px solid var(--ig-border)',
                    borderRadius: '8px',
                    backgroundColor: 'var(--ig-primary)',
                    fontSize: '14px'
                  }}
                />
                <span style={{ color: 'var(--ig-text-secondary)' }}>to</span>
                <input 
                  type="number" 
                  placeholder="Max" 
                  style={{
                    flex: 1,
                    padding: '12px',
                    border: '1px solid var(--ig-border)',
                    borderRadius: '8px',
                    backgroundColor: 'var(--ig-primary)',
                    fontSize: '14px'
                  }}
                />
              </div>
            </div>

            <button className="btn-instagram" style={{ width: '100%', fontSize: '14px', padding: '12px' }}>
              Apply Filters
            </button>
          </div>
        </div>

        {/* Right Section - Parking Listings */}
        <div style={{ flex: 1 }}>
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
              <span style={{ fontSize: '14px', color: 'var(--ig-text-secondary)' }}>Last updated: 2 mins ago</span>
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
                <div style={{ fontSize: '24px', fontWeight: 700, color: 'var(--ig-blue)' }}>10/38</div>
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
                <div style={{ fontSize: '24px', fontWeight: 700, color: 'var(--ig-red)' }}>9/18</div>
                <div style={{ fontSize: '12px', color: 'var(--ig-text-secondary)' }}>spots booked</div>
              </div>
            </div>
          </div>

          {/* Parking Spot Listings */}
          <div style={{ space: '16px' }}>
            {parkingSpots.map((spot) => (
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
                      {spot.location}
                    </h4>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <Star className="w-4 h-4" style={{ color: '#FFD700', fill: '#FFD700' }} />
                      <span style={{ fontSize: '14px', fontWeight: 500 }}>{spot.rating}</span>
                      <span style={{ fontSize: '12px', color: 'var(--ig-text-secondary)', marginLeft: '8px' }}>
                        {spot.spots} total spots
                      </span>
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '18px', fontWeight: 700, color: 'var(--ig-blue)' }}>
                      {spot.price}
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
                        5 min walk from main entrance
                      </span>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <span style={{
                      fontSize: '12px',
                      fontWeight: 600,
                      color: spot.available > 5 ? 'var(--ig-green)' : spot.available > 0 ? '#FFB800' : 'var(--ig-red)',
                      backgroundColor: spot.available > 5 ? 'rgba(0, 200, 0, 0.1)' : spot.available > 0 ? 'rgba(255, 184, 0, 0.1)' : 'rgba(255, 48, 64, 0.1)',
                      padding: '4px 8px',
                      borderRadius: '12px'
                    }}>
                      {spot.available > 0 ? `${spot.available} available` : 'Full'}
                    </span>
                    <button 
                      className="btn-instagram"
                      style={{ fontSize: '12px', padding: '8px 16px' }}
                      disabled={spot.available === 0}
                    >
                      {spot.available > 0 ? 'Book Now' : 'Waitlist'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Create Parking Modal */}
      {showCreateModal && <CreateParkingModal />}
    </div>
  </div>
  </div>
  );
};

export default CarParkingPage;
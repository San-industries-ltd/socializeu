import React from 'react';
import { Camera, MapPin, FileText, Clock, Shield, CheckCircle, Upload } from 'lucide-react';

const steps = [
  { title: 'Upload Images', icon: Camera },
  { title: 'Location Details', icon: MapPin },
  { title: 'Document Verification', icon: FileText },
  { title: 'Timing & Pricing', icon: Clock },
  { title: 'Terms & Conditions', icon: Shield },
];

const CreateParkingModal = ({ isOpen, onClose, currentStep, setCurrentStep }) => {
  if (!isOpen) return null;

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
                    defaultValue="Coimbatore"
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
                    defaultValue="Tamil Nadu"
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
                  defaultValue="India"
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
            onClick={onClose}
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
                onClose();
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

export default CreateParkingModal;

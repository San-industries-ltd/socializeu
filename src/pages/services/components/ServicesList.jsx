import React from 'react';
import ServiceCard from './ServiceCard';

const ServicesList = ({ services, sampleServices, loading, error, showSamples }) => {
  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '40px', color: 'var(--ig-text-secondary)' }}>
        Loading services...
      </div>
    );
  }

  if (error) {
    return (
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
    );
  }

  return (
    <div>
      {showSamples && (
        <>
          <div style={{
            padding: '12px 16px',
            backgroundColor: 'rgba(0, 149, 246, 0.1)',
            borderRadius: '10px',
            border: '1px solid var(--ig-blue)',
            marginBottom: '20px',
            fontSize: '13px',
            color: 'var(--ig-blue)',
            fontWeight: 600
          }}>
            ✨ Featured Services in Your Area
          </div>
          {sampleServices.map((service) => (
            <ServiceCard key={service.id} service={service} isSample={true} />
          ))}
        </>
      )}

      {!showSamples && services.length > 0 && (
        <>
          <h3 style={{ fontSize: '16px', fontWeight: 600, marginBottom: '16px' }}>
            All Services
          </h3>
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} isSample={false} />
          ))}
        </>
      )}
    </div>
  );
};

export default ServicesList;

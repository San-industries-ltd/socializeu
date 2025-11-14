import React from 'react';
import ParkingSpotCard from './ParkingSpotCard';

const ParkingList = ({ spots, sampleSpots, loading, error, showSamples }) => {
  return (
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
      {!loading && showSamples && (
        <>
          <div style={{
            padding: '12px 16px',
            backgroundColor: 'rgba(0, 149, 246, 0.1)',
            borderRadius: '10px',
            border: '1px solid var(--ig-blue)',
            marginBottom: '16px',
            fontSize: '13px',
            color: 'var(--ig-text-secondary)'
          }}>
            <strong style={{ color: 'var(--ig-blue)' }}>💡 Sample Data:</strong> These are example parking spots to demonstrate the layout and features.
          </div>
          {sampleSpots.map((spot) => (
            <ParkingSpotCard key={spot.id} spot={spot} isSample={true} />
          ))}
        </>
      )}
      
      {/* Show API data when available */}
      {!loading && !showSamples && spots.map((spot) => (
        <ParkingSpotCard key={spot.id} spot={spot} isSample={false} />
      ))}
    </div>
  );
};

export default ParkingList;

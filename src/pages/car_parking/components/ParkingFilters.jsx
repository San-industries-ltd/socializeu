import React from 'react';

const ParkingFilters = ({ filters, onFilterChange, onApplyFilters, loading }) => {
  return (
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
          onChange={(e) => onFilterChange('country', e.target.value)}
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
          onChange={(e) => onFilterChange('state', e.target.value)}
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
          onChange={(e) => onFilterChange('region', e.target.value)}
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
          onChange={(e) => onFilterChange('area', e.target.value)}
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
            onChange={(e) => onFilterChange('min_price', e.target.value)}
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
            onChange={(e) => onFilterChange('max_price', e.target.value)}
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
        onClick={onApplyFilters}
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
  );
};

export default ParkingFilters;

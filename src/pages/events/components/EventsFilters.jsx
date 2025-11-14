import React from 'react';
import { eventTypes } from '../data/sampleEventsData';

const EventsFilters = ({ filters, onFilterChange, onApplyFilters, loading }) => {
  return (
    <div style={{
      backgroundColor: 'var(--ig-primary)',
      border: '1px solid var(--ig-border)',
      borderRadius: '12px',
      padding: '20px'
    }}>
      <h3 style={{ fontSize: '18px', fontWeight: 600, marginBottom: '16px' }}>Filters</h3>
      
      {/* Event Type Filter */}
      <div style={{ marginBottom: '20px' }}>
        <label style={{ fontSize: '14px', fontWeight: 500, marginBottom: '8px', display: 'block' }}>
          Event Type
        </label>
        <select 
          value={filters.event_type}
          onChange={(e) => onFilterChange('event_type', e.target.value)}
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
          {eventTypes.map(type => (
            <option key={type} value={type}>{type}</option>
          ))}
        </select>
      </div>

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

      {/* Date Range Filter */}
      <div style={{ marginBottom: '20px' }}>
        <label style={{ fontSize: '14px', fontWeight: 500, marginBottom: '8px', display: 'block' }}>
          Date From
        </label>
        <input 
          type="date"
          value={filters.date_from}
          onChange={(e) => onFilterChange('date_from', e.target.value)}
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

      <div style={{ marginBottom: '20px' }}>
        <label style={{ fontSize: '14px', fontWeight: 500, marginBottom: '8px', display: 'block' }}>
          Date To
        </label>
        <input 
          type="date"
          value={filters.date_to}
          onChange={(e) => onFilterChange('date_to', e.target.value)}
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

      {/* Free Events Only */}
      <div style={{ marginBottom: '20px' }}>
        <label style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: '8px',
          cursor: 'pointer',
          fontSize: '14px',
          fontWeight: 500
        }}>
          <input 
            type="checkbox"
            checked={filters.free_only}
            onChange={(e) => onFilterChange('free_only', e.target.checked)}
            style={{ cursor: 'pointer' }}
          />
          Free events only
        </label>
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

export default EventsFilters;

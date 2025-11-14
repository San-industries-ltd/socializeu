import React from 'react';
import { serviceCategories } from '../data/sampleServicesData';

const ServicesFilters = ({ filters, onFilterChange, onApplyFilters, loading }) => {
  return (
    <div style={{
      backgroundColor: 'var(--ig-primary)',
      border: '1px solid var(--ig-border)',
      borderRadius: '12px',
      padding: '20px'
    }}>
      <h3 style={{ fontSize: '18px', fontWeight: 600, marginBottom: '16px' }}>Filters</h3>
      
      {/* Category Filter */}
      <div style={{ marginBottom: '20px' }}>
        <label style={{ fontSize: '14px', fontWeight: 500, marginBottom: '8px', display: 'block' }}>
          Category
        </label>
        <select 
          value={filters.category}
          onChange={(e) => onFilterChange('category', e.target.value)}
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
          {serviceCategories.map(cat => (
            <option key={cat.id} value={cat.id}>
              {cat.icon} {cat.name}
            </option>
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

      {/* Region Filter */}
      <div style={{ marginBottom: '20px' }}>
        <label style={{ fontSize: '14px', fontWeight: 500, marginBottom: '8px', display: 'block' }}>
          Region
        </label>
        <input 
          type="text"
          placeholder="Enter region..."
          value={filters.region}
          onChange={(e) => onFilterChange('region', e.target.value)}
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

      {/* Area Filter */}
      <div style={{ marginBottom: '20px' }}>
        <label style={{ fontSize: '14px', fontWeight: 500, marginBottom: '8px', display: 'block' }}>
          Area
        </label>
        <input 
          type="text"
          placeholder="Enter area..."
          value={filters.area}
          onChange={(e) => onFilterChange('area', e.target.value)}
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

      {/* Price Range Filter */}
      <div style={{ marginBottom: '20px' }}>
        <label style={{ fontSize: '14px', fontWeight: 500, marginBottom: '8px', display: 'block' }}>
          Price Range
        </label>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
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
          <span style={{ fontSize: '12px', color: 'var(--ig-text-secondary)', marginLeft: '4px' }}>₹</span>
        </div>
      </div>

      {/* Status Filter */}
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
            checked={filters.open_only}
            onChange={(e) => onFilterChange('open_only', e.target.checked)}
            style={{ cursor: 'pointer' }}
          />
          Open services only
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

export default ServicesFilters;

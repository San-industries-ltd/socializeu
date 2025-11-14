import React, { useState } from 'react';
import { Filter } from 'lucide-react';
import { campaignCategories } from '../data/sampleCampaignsData';

const CampaignsFilters = ({ onFilterChange }) => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [country, setCountry] = useState('');
  const [state, setState] = useState('');
  const [minGoal, setMinGoal] = useState('');
  const [maxGoal, setMaxGoal] = useState('');
  const [urgentOnly, setUrgentOnly] = useState(false);

  const handleApplyFilters = () => {
    const filters = {
      category: selectedCategory,
      country,
      state,
      minGoal: minGoal ? parseInt(minGoal) : null,
      maxGoal: maxGoal ? parseInt(maxGoal) : null,
      urgentOnly
    };
    onFilterChange?.(filters);
  };

  return (
    <div 
      className="right-sidebar-section" 
      style={{
        backgroundColor: 'var(--ig-primary)',
        border: '1px solid var(--ig-border)',
        borderRadius: '12px',
        padding: '20px'
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px' }}>
        <Filter className="w-5 h-5" style={{ color: 'var(--ig-pink)' }} />
        <h3 style={{ fontSize: '16px', fontWeight: 600, margin: 0 }}>
          Filter Campaigns
        </h3>
      </div>

      {/* Category Filter */}
      <div style={{ marginBottom: '16px' }}>
        <label style={{ 
          display: 'block', 
          fontSize: '13px', 
          fontWeight: 600, 
          marginBottom: '8px',
          color: 'var(--ig-text-primary)'
        }}>
          Campaign Category
        </label>
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          style={{
            width: '100%',
            padding: '10px',
            borderRadius: '8px',
            border: '1px solid var(--ig-border)',
            backgroundColor: 'var(--ig-primary)',
            color: 'var(--ig-text-primary)',
            fontSize: '13px',
            cursor: 'pointer'
          }}
        >
          {campaignCategories.map(category => (
            <option key={category} value={category}>{category}</option>
          ))}
        </select>
      </div>

      {/* Location Filters */}
      <div style={{ marginBottom: '16px' }}>
        <label style={{ 
          display: 'block', 
          fontSize: '13px', 
          fontWeight: 600, 
          marginBottom: '8px',
          color: 'var(--ig-text-primary)'
        }}>
          Country
        </label>
        <input
          type="text"
          value={country}
          onChange={(e) => setCountry(e.target.value)}
          placeholder="e.g., India"
          style={{
            width: '100%',
            padding: '10px',
            borderRadius: '8px',
            border: '1px solid var(--ig-border)',
            backgroundColor: 'var(--ig-primary)',
            color: 'var(--ig-text-primary)',
            fontSize: '13px'
          }}
        />
      </div>

      <div style={{ marginBottom: '16px' }}>
        <label style={{ 
          display: 'block', 
          fontSize: '13px', 
          fontWeight: 600, 
          marginBottom: '8px',
          color: 'var(--ig-text-primary)'
        }}>
          State
        </label>
        <input
          type="text"
          value={state}
          onChange={(e) => setState(e.target.value)}
          placeholder="e.g., Tamil Nadu"
          style={{
            width: '100%',
            padding: '10px',
            borderRadius: '8px',
            border: '1px solid var(--ig-border)',
            backgroundColor: 'var(--ig-primary)',
            color: 'var(--ig-text-primary)',
            fontSize: '13px'
          }}
        />
      </div>

      {/* Goal Amount Range */}
      <div style={{ marginBottom: '16px' }}>
        <label style={{ 
          display: 'block', 
          fontSize: '13px', 
          fontWeight: 600, 
          marginBottom: '8px',
          color: 'var(--ig-text-primary)'
        }}>
          Goal Amount Range (₹)
        </label>
        <div style={{ display: 'flex', gap: '8px' }}>
          <input
            type="number"
            value={minGoal}
            onChange={(e) => setMinGoal(e.target.value)}
            placeholder="Min"
            style={{
              flex: 1,
              padding: '10px',
              borderRadius: '8px',
              border: '1px solid var(--ig-border)',
              backgroundColor: 'var(--ig-primary)',
              color: 'var(--ig-text-primary)',
              fontSize: '13px'
            }}
          />
          <span style={{ alignSelf: 'center', color: 'var(--ig-text-secondary)' }}>-</span>
          <input
            type="number"
            value={maxGoal}
            onChange={(e) => setMaxGoal(e.target.value)}
            placeholder="Max"
            style={{
              flex: 1,
              padding: '10px',
              borderRadius: '8px',
              border: '1px solid var(--ig-border)',
              backgroundColor: 'var(--ig-primary)',
              color: 'var(--ig-text-primary)',
              fontSize: '13px'
            }}
          />
        </div>
      </div>

      {/* Urgent Campaigns Only */}
      <div style={{ 
        marginBottom: '20px',
        display: 'flex',
        alignItems: 'center',
        gap: '8px'
      }}>
        <input
          type="checkbox"
          id="urgentOnly"
          checked={urgentOnly}
          onChange={(e) => setUrgentOnly(e.target.checked)}
          style={{ cursor: 'pointer' }}
        />
        <label 
          htmlFor="urgentOnly"
          style={{ 
            fontSize: '13px', 
            fontWeight: 500,
            cursor: 'pointer',
            color: 'var(--ig-text-primary)'
          }}
        >
          Urgent campaigns only (≤7 days left)
        </label>
      </div>

      {/* Apply Filters Button */}
      <button 
        className="btn-instagram"
        onClick={handleApplyFilters}
        style={{
          width: '100%',
          fontSize: '14px',
          padding: '10px',
          backgroundColor: 'var(--ig-pink)',
          color: 'white',
          border: 'none',
          cursor: 'pointer',
          fontWeight: 600
        }}
      >
        Apply Filters
      </button>
    </div>
  );
};

export default CampaignsFilters;

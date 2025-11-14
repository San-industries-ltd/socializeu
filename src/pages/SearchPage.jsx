import React, { useState } from 'react';
import LefSidebar from '../components/LefSidebar';
import CategoryBar from '../components/CategoryBar';
import { useAuth } from '../contexts/AuthContext';
import { Search, Clock, TrendingUp, Sparkles } from 'lucide-react';
import SearchCategoryCard from './search/components/SearchCategoryCard';
import GlassmorphicToast from './search/components/GlassmorphicToast';
import { searchCategories, recentSearches, trendingSearches } from './search/data/searchData';

const SearchPage = () => {
  const { isAuthenticated } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [toast, setToast] = useState(null);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // Find matching category
      const matchedCategory = searchCategories.find(cat => 
        cat.keywords.some(keyword => 
          searchQuery.toLowerCase().includes(keyword.toLowerCase())
        )
      );

      if (matchedCategory) {
        setToast({
          message: `Searching in ${matchedCategory.title}`,
          category: matchedCategory
        });
      } else {
        setToast({
          message: 'Search results',
          category: null
        });
      }
    }
  };

  const handleCategoryClick = (category) => {
    setToast({
      message: `Opening ${category.title}`,
      category: category
    });
  };

  const handleRecentSearch = (query) => {
    setSearchQuery(query);
    handleSearch({ preventDefault: () => {} });
  };

  return (
    <div className="instagram-layout">
      {/* Toast Notification */}
      {toast && (
        <GlassmorphicToast
          message={toast.message}
          category={toast.category}
          onClose={() => setToast(null)}
        />
      )}

      {/* Left Sidebar */}
      <aside className="left-sidebar">
        <LefSidebar />
      </aside>

      {/* Main Content Area */}
      <div className="main-content">
        {/* Center Feed */}
        <main className="center-feed">
          <div style={{ width: '100%', maxWidth: '800px' }}>
            {/* Category Bar */}
            <div style={{ marginLeft: '-40px', marginRight: '-40px', marginBottom: '20px' }}>
              <CategoryBar />
            </div>

            {/* Search Header */}
            <div style={{ marginBottom: '32px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                <Search className="w-8 h-8" style={{ color: 'var(--ig-blue)' }} />
                <h1 style={{ fontSize: '32px', fontWeight: 700, margin: 0 }}>
                  Search
                </h1>
              </div>
              <p style={{ fontSize: '16px', color: 'var(--ig-text-secondary)', margin: 0 }}>
                Find anything in your community
              </p>
            </div>

            {/* Search Bar */}
            <form onSubmit={handleSearch} style={{ marginBottom: '32px' }}>
              <div
                style={{
                  position: 'relative',
                  width: '100%'
                }}
              >
                <Search
                  className="w-5 h-5"
                  style={{
                    position: 'absolute',
                    left: '20px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: 'var(--ig-text-secondary)'
                  }}
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search for parking, events, services, people..."
                  style={{
                    width: '100%',
                    padding: '18px 20px 18px 52px',
                    fontSize: '16px',
                    borderRadius: '16px',
                    border: '2px solid var(--ig-border)',
                    backgroundColor: 'var(--ig-primary)',
                    color: 'var(--ig-text-primary)',
                    outline: 'none',
                    transition: 'all 0.3s ease',
                    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.05)'
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = 'var(--ig-blue)';
                    e.target.style.boxShadow = '0 4px 16px rgba(0, 149, 246, 0.15)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = 'var(--ig-border)';
                    e.target.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.05)';
                  }}
                />
                {searchQuery && (
                  <button
                    type="submit"
                    style={{
                      position: 'absolute',
                      right: '12px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      padding: '8px 20px',
                      backgroundColor: 'var(--ig-blue)',
                      color: 'white',
                      border: 'none',
                      borderRadius: '10px',
                      fontSize: '14px',
                      fontWeight: 600,
                      cursor: 'pointer',
                      transition: 'all 0.2s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = '#1876d1';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'var(--ig-blue)';
                    }}
                  >
                    Search
                  </button>
                )}
              </div>
            </form>

            {/* Recent Searches */}
            {recentSearches.length > 0 && (
              <div style={{ marginBottom: '32px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                  <Clock className="w-5 h-5" style={{ color: 'var(--ig-text-secondary)' }} />
                  <h2 style={{ fontSize: '18px', fontWeight: 600, margin: 0 }}>
                    Recent Searches
                  </h2>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                  {recentSearches.map((search, index) => (
                    <button
                      key={index}
                      onClick={() => handleRecentSearch(search)}
                      style={{
                        padding: '8px 16px',
                        backgroundColor: 'var(--ig-hover)',
                        color: 'var(--ig-text-primary)',
                        border: '1px solid var(--ig-border)',
                        borderRadius: '20px',
                        fontSize: '14px',
                        cursor: 'pointer',
                        transition: 'all 0.2s ease'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = 'var(--ig-blue)';
                        e.currentTarget.style.color = 'white';
                        e.currentTarget.style.borderColor = 'var(--ig-blue)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = 'var(--ig-hover)';
                        e.currentTarget.style.color = 'var(--ig-text-primary)';
                        e.currentTarget.style.borderColor = 'var(--ig-border)';
                      }}
                    >
                      {search}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Trending Searches */}
            <div style={{ marginBottom: '32px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                <TrendingUp className="w-5 h-5" style={{ color: 'var(--ig-pink)' }} />
                <h2 style={{ fontSize: '18px', fontWeight: 600, margin: 0 }}>
                  Trending Now
                </h2>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                {trendingSearches.map((search, index) => (
                  <button
                    key={index}
                    onClick={() => handleRecentSearch(search.replace('🔥 ', ''))}
                    style={{
                      padding: '8px 16px',
                      background: 'linear-gradient(135deg, rgba(240, 147, 251, 0.1), rgba(245, 87, 108, 0.1))',
                      color: 'var(--ig-pink)',
                      border: '1px solid rgba(240, 147, 251, 0.3)',
                      borderRadius: '20px',
                      fontSize: '14px',
                      fontWeight: 600,
                      cursor: 'pointer',
                      transition: 'all 0.2s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = 'linear-gradient(135deg, #f093fb, #f5576c)';
                      e.currentTarget.style.color = 'white';
                      e.currentTarget.style.transform = 'scale(1.05)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'linear-gradient(135deg, rgba(240, 147, 251, 0.1), rgba(245, 87, 108, 0.1))';
                      e.currentTarget.style.color = 'var(--ig-pink)';
                      e.currentTarget.style.transform = 'scale(1)';
                    }}
                  >
                    {search}
                  </button>
                ))}
              </div>
            </div>

            {/* Search Categories */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px' }}>
                <Sparkles className="w-5 h-5" style={{ color: 'var(--ig-blue)' }} />
                <h2 style={{ fontSize: '18px', fontWeight: 600, margin: 0 }}>
                  Browse by Category
                </h2>
              </div>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
                  gap: '16px'
                }}
              >
                {searchCategories.map((category) => (
                  <SearchCategoryCard
                    key={category.id}
                    category={category}
                    onClick={handleCategoryClick}
                  />
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default SearchPage;
import React from 'react';
import LefSidebar from '../components/LefSidebar';
import CategoryBar from '../components/CategoryBar';
import { useAuth } from '../contexts/AuthContext';
import CategoryCard from './explore/components/CategoryCard';
import FeaturedCard from './explore/components/FeaturedCard';
import { exploreCategories, featuredContent } from './explore/data/exploreData';
import { Sparkles, TrendingUp } from 'lucide-react';

const ExplorePage = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div className="instagram-layout">
      {/* Left Sidebar */}
      <aside className="left-sidebar">
        <LefSidebar />
      </aside>

      {/* Main Content Area */}
      <div className="main-content">
        {/* Center Feed - Full Width */}
        <main className="center-feed" style={{ maxWidth: '100%' }}>
          <div style={{ width: '100%', padding: '0 40px' }}>
            {/* Category Bar */}
            <div style={{ marginLeft: '-40px', marginRight: '-40px', marginBottom: '20px' }}>
              <CategoryBar />
            </div>

            {/* Page Header */}
            <div style={{ marginBottom: '32px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                <Sparkles className="w-8 h-8" style={{ color: 'var(--ig-blue)' }} />
                <h1 style={{ fontSize: '32px', fontWeight: 700, margin: 0 }}>
                  Explore
                </h1>
              </div>
              <p style={{ fontSize: '16px', color: 'var(--ig-text-secondary)', margin: 0 }}>
                Discover everything your community has to offer
              </p>
            </div>

            {/* Categories Grid */}
            <div style={{ marginBottom: '48px' }}>
              <h2 style={{ fontSize: '20px', fontWeight: 600, marginBottom: '20px' }}>
                Categories
              </h2>
              <div 
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                  gap: '20px'
                }}
              >
                {exploreCategories.map((category) => (
                  <CategoryCard key={category.id} category={category} />
                ))}
              </div>
            </div>

            {/* Featured Content */}
            <div style={{ marginBottom: '40px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px' }}>
                <TrendingUp className="w-5 h-5" style={{ color: 'var(--ig-pink)' }} />
                <h2 style={{ fontSize: '20px', fontWeight: 600, margin: 0 }}>
                  Featured Content
                </h2>
              </div>
              <div 
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
                  gap: '20px'
                }}
              >
                {featuredContent.map((content) => (
                  <FeaturedCard key={content.id} content={content} />
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default ExplorePage;
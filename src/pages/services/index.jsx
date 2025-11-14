import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import LefSidebar from '../../components/LefSidebar';
import CategoryBar from '../../components/CategoryBar';
import { useAuth } from '../../contexts/AuthContext';

const serviceCategories = [
  { 
    id: 'electronics', 
    name: 'Electronics', 
    icon: '📱',
    description: 'TV, AC, Refrigerator repair and maintenance services',
    color: '#667eea'
  },
  { 
    id: 'housecare', 
    name: 'House Care', 
    icon: '🏠',
    description: 'Cleaning, plumbing, electrical, and home maintenance',
    color: '#f093fb'
  },
  { 
    id: 'nursery', 
    name: 'Nursery', 
    icon: '🌿',
    description: 'Plants, gardening supplies, and landscaping services',
    color: '#4facfe'
  },
  { 
    id: 'health', 
    name: 'Health', 
    icon: '⚕️',
    description: 'Healthcare at home, nursing, physiotherapy',
    color: '#43e97b'
  },
  { 
    id: 'tuition', 
    name: 'Tuition', 
    icon: '📚',
    description: 'Home tutoring for all subjects and competitive exams',
    color: '#fa709a'
  },
  { 
    id: 'parcels', 
    name: 'Parcels', 
    icon: '📦',
    description: 'Local courier and delivery services',
    color: '#feca57'
  }
];

const ServicesPage = () => {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  if (!isAuthenticated) {
    navigate('/login');
    return null;
  }

  const handleCategoryClick = (categoryId) => {
    navigate(`/services/${categoryId}`);
  };

  return (
    <div className="instagram-layout">
      {/* Left Sidebar */}
      <aside className="left-sidebar">
        <LefSidebar />
      </aside>

      {/* Main Content Area */}
      <div className="main-content">
        {/* Center Feed */}
        <main className="center-feed">
          <div style={{ width: '100%', maxWidth: '630px' }}>
            {/* Header */}
            <div style={{
              position: 'sticky',
              top: 0,
              backgroundColor: 'var(--ig-primary)',
              borderBottom: '1px solid var(--ig-border)',
              zIndex: 100,
              padding: '16px 20px',
              marginLeft: '-40px',
              marginRight: '-40px',
              marginBottom: '20px'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <button 
                  onClick={() => navigate('/dashboard')}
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
                  <h1 style={{ fontSize: '24px', fontWeight: 600, margin: 0 }}>Services</h1>
                  <p style={{ fontSize: '14px', color: 'var(--ig-text-secondary)', margin: 0 }}>
                    Find and offer services in your community
                  </p>
                </div>
              </div>
            </div>

            {/* Category Bar */}
            <div style={{ marginLeft: '-40px', marginRight: '-40px', marginBottom: '20px' }}>
              <CategoryBar />
            </div>

            {/* Service Categories List */}
            <div style={{ marginTop: '20px' }}>
              <h2 style={{ fontSize: '18px', fontWeight: 600, marginBottom: '16px', color: 'var(--ig-text-primary)' }}>
                Browse Services
              </h2>
              
              {serviceCategories.map((category) => (
                <div 
                  key={category.id}
                  onClick={() => handleCategoryClick(category.id)}
                  style={{
                    backgroundColor: 'var(--ig-primary)',
                    border: '1px solid var(--ig-border)',
                    borderRadius: '12px',
                    padding: '20px',
                    marginBottom: '16px',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '16px'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = category.color;
                    e.currentTarget.style.transform = 'translateY(-2px)';
                    e.currentTarget.style.boxShadow = `0 8px 25px ${category.color}40`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'var(--ig-border)';
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  {/* Icon */}
                  <div style={{
                    width: '60px',
                    height: '60px',
                    borderRadius: '12px',
                    background: `linear-gradient(135deg, ${category.color}20, ${category.color}40)`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '32px',
                    flexShrink: 0
                  }}>
                    {category.icon}
                  </div>

                  {/* Content */}
                  <div style={{ flex: 1 }}>
                    <h3 style={{ 
                      fontSize: '18px', 
                      fontWeight: 600, 
                      marginBottom: '4px',
                      color: 'var(--ig-text-primary)'
                    }}>
                      {category.name}
                    </h3>
                    <p style={{ 
                      fontSize: '14px', 
                      color: 'var(--ig-text-secondary)',
                      margin: 0
                    }}>
                      {category.description}
                    </p>
                  </div>

                  {/* Arrow */}
                  <div style={{
                    color: 'var(--ig-text-secondary)',
                    fontSize: '20px',
                    flexShrink: 0
                  }}>
                    →
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default ServicesPage;

import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import LefSidebar from '../components/LefSidebar';
import CategoryBar from '../components/CategoryBar';
import { useAuth } from '../contexts/AuthContext';

const FundraisingPage = () => {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  if (!isAuthenticated) {
    navigate('/login');
    return null;
  }

  return (
    <div className="instagram-layout">
      {/* Left Sidebar */}
      <aside className="left-sidebar">
        <LefSidebar />
      </aside>

      {/* Main Content Area */}
      <div className="main-content">
        <div style={{ flex: 1, minHeight: '100vh', backgroundColor: 'var(--ig-primary)' }}>
          {/* Header Section */}
          <div style={{
            backgroundColor: 'var(--ig-primary)',
            border: '1px solid var(--ig-border)',
            borderRadius: '8px',
            margin: '20px',
            marginBottom: '10px',
            padding: '16px'
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '16px'
            }}>
              <button 
                onClick={() => navigate('/dashboard')}
                style={{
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
                <h1 style={{ fontSize: '24px', fontWeight: 600, margin: 0 }}>Fund Raising</h1>
                <p style={{ fontSize: '14px', color: 'var(--ig-text-secondary)', margin: 0 }}>
                  Create and support fundraising campaigns in your community
                </p>
              </div>
            </div>
          </div>

          {/* Category Bar */}
          <CategoryBar />

          {/* Page Content - Left for future customization */}
          <div style={{ padding: '20px' }}>
            <div style={{
              backgroundColor: 'var(--ig-primary)',
              border: '1px solid var(--ig-border)',
              borderRadius: '12px',
              padding: '40px 20px',
              textAlign: 'center',
              minHeight: '60vh',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <p style={{ fontSize: '16px', color: 'var(--ig-text-secondary)', marginBottom: '32px' }}>
                Content area available for future customization
              </p>
              
              <div style={{ fontSize: '14px', color: 'var(--ig-text-secondary)' }}>
                This section is ready for unique modifications
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FundraisingPage;
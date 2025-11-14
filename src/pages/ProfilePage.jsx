import React, { useState, useEffect } from 'react';
import LefSidebar from '../components/LefSidebar';
import CategoryBar from '../components/CategoryBar';
import { useAuth } from '../contexts/AuthContext';
import authService from '../services/authService';
import ProfileHeader from './profile/components/ProfileHeader';
import BadgesSection from './profile/components/BadgesSection';
import InterestsSection from './profile/components/InterestsSection';
import ProfilePosts from './profile/components/ProfilePosts';
import ActivityFeed from './profile/components/ActivityFeed';
import { userProfileData, userPosts, userActivity } from './profile/data/profileData';

const ProfilePage = () => {
  const { isAuthenticated, user: authUser } = useAuth();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const profile = await authService.getProfile();
        // Merge with sample data for display
        setUser({
          ...userProfileData,
          full_name: profile?.full_name || userProfileData.full_name,
          email: profile?.email || userProfileData.email,
          id: profile?.id || userProfileData.id
        });
      } catch (err) {
        // Use sample data as fallback
        setUser(userProfileData);
      } finally {
        setLoading(false);
      }
    };
    loadProfile();
  }, []);

  if (loading) {
    return (
      <div className="instagram-layout">
        <aside className="left-sidebar">
          <LefSidebar />
        </aside>
        <div className="main-content">
          <main className="center-feed">
            <div style={{ textAlign: 'center', padding: '40px', color: 'var(--ig-text-secondary)' }}>
              Loading profile...
            </div>
          </main>
        </div>
      </div>
    );
  }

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
          <div style={{ width: '100%', maxWidth: '900px' }}>
            {/* Category Bar */}
            <div style={{ marginLeft: '-40px', marginRight: '-40px', marginBottom: '20px' }}>
              <CategoryBar />
            </div>

            {/* Profile Header */}
            <ProfileHeader user={user} isOwnProfile={true} />

            {/* Badges Section */}
            <BadgesSection badges={user.badges} />

            {/* Interests Section */}
            <InterestsSection interests={user.interests} />

            {/* Posts Section */}
            <ProfilePosts posts={userPosts} />
          </div>
        </main>

        {/* Right Sidebar */}
        <aside className="right-sidebar">
          <div style={{ padding: '0 20px' }}>
            <ActivityFeed activities={userActivity} />
          </div>
        </aside>
      </div>
    </div>
  );
};

export default ProfilePage;
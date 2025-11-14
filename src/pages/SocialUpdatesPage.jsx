import React, { useState } from 'react';
import LefSidebar from '../components/LefSidebar';
import CategoryBar from '../components/CategoryBar';
import { useAuth } from '../contexts/AuthContext';
import CreatePost from './social-updates/components/CreatePost';
import PostCard from './social-updates/components/PostCard';
import TrendingWidget from './social-updates/components/TrendingWidget';
import SuggestedUsers from './social-updates/components/SuggestedUsers';
import { samplePosts } from './social-updates/data/samplePosts';

const SocialUpdatesPage = () => {
  const { isAuthenticated, user } = useAuth();
  const [posts] = useState(samplePosts);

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
            {/* Category Bar */}
            <div style={{ marginLeft: '-40px', marginRight: '-40px', marginBottom: '20px' }}>
              <CategoryBar />
            </div>

            {/* Create Post */}
            <CreatePost 
              userAvatar={user?.avatar || '👤'} 
              userName={user?.full_name || 'You'} 
            />

            {/* Posts Feed */}
            <div>
              {posts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          </div>
        </main>

        {/* Right Sidebar */}
        <aside className="right-sidebar">
          <div style={{ padding: '0 20px' }}>
            <TrendingWidget />
            <SuggestedUsers />
          </div>
        </aside>
      </div>
    </div>
  );
};

export default SocialUpdatesPage;
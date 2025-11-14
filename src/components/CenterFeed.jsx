import React from 'react';
import CategoryBar from './CategoryBar';
import PostCard from './PostCard';

const mockPosts = [
  {
    id: 1,
    username: 'Akshay',
    userAvatar: 'A',
    timeAgo: '6 d',
    audioLabel: 'Societial Updates',
    imageUrl: '/dog.jpg',
    likes: 64,
    comments: 2,
    caption: 'Hey, I have to move to banglore for a few days. So It would be great, if anyone can take care of my pet. Please message me, I will pay randsomely as well.',
  },
  {
    id: 2,
    username: 'Yash',
    userAvatar: 'Y',
    timeAgo: '1 w',
    audioLabel: 'Suggested post',
    imageUrl: '/barber.jpg',
    likes: 123,
    comments: 45,
    caption: 'Hey, I have opened a barber shop with premium ambiance and low service charges. There is also a special discount running this week. Do not miss out the exclusive offer.',
  },
  {
    id: 3,
    username: 'techdesigner',
    userAvatar: 'T',
    timeAgo: '2 d',
    audioLabel: 'Societial Updates',
    imageUrl: '/cricket.jpg',
    likes: 892,
    comments: 23,
    caption: "Hey, I'm new here, so checking if there is some kind of sports club and folks interested in playing cricket this weekend. Do ping me!",
  },
];

const CenterFeed = ({ isAuthenticated }) => {
  return (
    <div style={{ 
      width: '100%',
      maxWidth: '630px',
      margin: '0 auto',
      position: 'relative'
    }}>
      <CategoryBar />
      
      <div style={{ paddingBottom: '60px', paddingTop: '20px' }}>
        {mockPosts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
      
      <div style={{ 
        textAlign: 'center', 
        padding: '48px 0',
        color: 'var(--ig-text-secondary)'
      }}>
        <p style={{ fontSize: '14px', margin: '0 0 4px 0' }}>You're all caught up!</p>
        <p style={{ fontSize: '12px', margin: 0 }}>You've seen all new posts from the past 3 days.</p>
      </div>
    </div>
  );
};

export default CenterFeed;

import React from 'react';
import { Plus } from 'lucide-react';

const mockStories = [
  { id: 1, username: 'Your Story', avatar: '+', isOwn: true },
  { id: 2, username: 'payush_h...', avatar: 'P', hasStory: true },
  { id: 3, username: 'amirtha_s', avatar: 'A', hasStory: true },
  { id: 4, username: '_anand_a...', avatar: 'AN', hasStory: true },
  { id: 5, username: 'im_duraraj', avatar: 'D', hasStory: true },
  { id: 6, username: 'dharani_e...', avatar: 'DH', hasStory: true },
  { id: 7, username: 'theyarun...', avatar: 'T', hasStory: true },
  { id: 8, username: 'john_doe', avatar: 'J', hasStory: true },
];

const StoriesBar = () => {
  return (
    <div className="stories-container">
      <div className="stories-scroll">
        {mockStories.map((story) => (
          <button key={story.id} className="story-item">
            <div className="story-avatar">
              {story.isOwn ? (
                <div className="story-avatar-inner" style={{ backgroundColor: 'var(--ig-secondary)' }}>
                  <Plus className="w-6 h-6" style={{ color: 'var(--ig-text-secondary)' }} />
                </div>
              ) : (
                <div className="story-avatar-inner">
                  {story.avatar}
                </div>
              )}
            </div>
            <span className="story-username">
              {story.username}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default StoriesBar;

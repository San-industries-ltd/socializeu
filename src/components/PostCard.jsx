import React, { useState } from 'react';
import { Heart, MessageCircle, Send, Bookmark, MoreHorizontal, Smile } from 'lucide-react';

const PostCard = ({ post }) => {
  const [isLiked, setIsLiked] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [comment, setComment] = useState('');
  const [localLikes, setLocalLikes] = useState(post.likes);

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLocalLikes(isLiked ? localLikes - 1 : localLikes + 1);
  };

  const handleComment = (e) => {
    e.preventDefault();
    if (comment.trim()) {
      console.log('Comment posted:', comment);
      setComment('');
    }
  };

  return (
    <article className="post-card">
      {/* Post Header */}
      <div className="post-header">
        <div className="post-user">
          <div className="post-avatar">
            <div className="story-avatar-inner">
              {post.userAvatar}
            </div>
          </div>
          <div className="post-info">
            <h3>{post.username}</h3>
            <p>{post.timeAgo} • {post.audioLabel}</p>
          </div>
        </div>
        <button className="action-btn">
          <MoreHorizontal className="w-5 h-5" />
        </button>
      </div>

      {/* Post Image */}
      <img src={post.imageUrl} alt={`Post by ${post.username}`} className="post-image" />

      {/* Post Actions */}
      <div className="post-actions">
        <div className="action-buttons">
          <button onClick={handleLike} className={`action-btn ${isLiked ? 'liked' : ''}`}>
            <Heart className="w-6 h-6" fill={isLiked ? 'currentColor' : 'none'} />
          </button>
          <button className="action-btn">
            <MessageCircle className="w-6 h-6" />
          </button>
          <button className="action-btn">
            <Send className="w-6 h-6" />
          </button>
        </div>
        <button onClick={() => setIsSaved(!isSaved)} className="action-btn">
          <Bookmark className="w-6 h-6" fill={isSaved ? 'currentColor' : 'none'} />
        </button>
      </div>

      {/* Post Content */}
      <div className="post-content">
        <div className="post-likes">
          {localLikes.toLocaleString()} likes
        </div>
        <div className="post-caption">
          <strong>{post.username}</strong> {post.caption}
        </div>
        {post.comments > 0 && (
          <button className="post-comments">
            View all {post.comments} comments
          </button>
        )}
        
        {/* Comment Form */}
        <form onSubmit={handleComment} className="comment-form">
          <Smile className="w-6 h-6" style={{ color: 'var(--ig-text-secondary)' }} />
          <input
            type="text"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Add a comment..."
            className="comment-input"
          />
          {comment.trim() && (
            <button type="submit" className="comment-btn">
              Post
            </button>
          )}
        </form>
      </div>
    </article>
  );
};

export default PostCard;

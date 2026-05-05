import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Heart, MessageCircle, Share2, Repeat, MoreHorizontal, Bookmark } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useToast } from '../context/ToastContext';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';

const PostCard = ({ post }) => {
  const { addToast } = useToast();
  const { user } = useAuth();
  const [isLiked, setIsLiked] = useState(post.likes?.includes(user?.id));
  const [likesCount, setLikesCount] = useState(post.likes?.length || 0);
  const [isRetweeted, setIsRetweeted] = useState(false);
  const [retweetCount, setRetweetCount] = useState(0);
  const [isBookmarked, setIsBookmarked] = useState(user?.bookmarks?.includes(post._id));
  const [showComments, setShowComments] = useState(false);

  useEffect(() => {
    setIsLiked(post.likes?.includes(user?.id));
    setIsBookmarked(user?.bookmarks?.includes(post._id));
  }, [post.likes, user?.id, user?.bookmarks, post._id]);

  const handleLike = async () => {
    try {
      const response = await axios.post(`/api/posts/${post._id}/like`);
      setIsLiked(response.data.likes.includes(user?.id));
      setLikesCount(response.data.likes.length);
    } catch (err) {
      addToast('Error liking post', 'error');
    }
  };

  const handleRetweet = () => {
    setIsRetweeted(!isRetweeted);
    setRetweetCount(prev => isRetweeted ? prev - 1 : prev + 1);
    addToast(isRetweeted ? 'Retweet removed' : 'Post retweeted!', 'success');
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    addToast('Link copied to clipboard!', 'success');
  };

  const handleMore = () => {
    addToast('Post options coming soon', 'info');
  };

  const handleBookmark = async () => {
    try {
      const response = await axios.post(`/api/posts/${post._id}/bookmark`);
      setIsBookmarked(response.data.bookmarks.includes(post._id));
      addToast(isBookmarked ? 'Removed from bookmarks' : 'Added to bookmarks', 'success');
    } catch (err) {
      addToast('Error bookmarking post', 'error');
    }
  };

  const [commentText, setCommentText] = useState('');
  const [comments, setComments] = useState(post.comments || []);

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    try {
      const response = await axios.post(`/api/posts/${post._id}/comments`, { text: commentText });
      setComments(response.data.comments);
      setCommentText('');
      addToast('Comment added!', 'success');
    } catch (err) {
      addToast('Error adding comment', 'error');
    }
  };

  return (
    <motion.div 
      className="post-card glass"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="post-header">
        <Link to={`/profile/${post.user.handle}`} className="user-meta">
          <img src={post.user.avatar} alt={post.user.name} className="avatar" />
          <div className="meta-text">
            <h4>{post.user.name}</h4>
            <span>@{post.user.handle} · {post.timestamp}</span>
          </div>
        </Link>
        <button className="more-btn" onClick={handleMore}><MoreHorizontal size={18} /></button>
      </div>

      <div className="post-content">
        <p>{post.content}</p>
        {post.image && (
          <div className="post-image">
            <img src={post.image} alt="Post content" loading="lazy" />
          </div>
        )}
      </div>

      <div className="post-actions">
        <button 
          className={`action-btn like ${isLiked ? 'active' : ''}`} 
          onClick={handleLike}
        >
          <motion.div whileTap={{ scale: 1.5 }}>
            <Heart size={20} fill={isLiked ? 'currentColor' : 'none'} />
          </motion.div>
          <span>{likesCount}</span>
        </button>
        
        <button className="action-btn comment" onClick={() => setShowComments(!showComments)}>
          <MessageCircle size={20} />
          <span>{comments.length}</span>
        </button>
        
        <button 
          className={`action-btn retweet ${isRetweeted ? 'active' : ''}`}
          onClick={handleRetweet}
        >
          <motion.div whileTap={{ rotate: 180 }}>
            <Repeat size={20} />
          </motion.div>
          <span>{retweetCount}</span>
        </button>
        
        <button 
          className={`action-btn bookmark ${isBookmarked ? 'active' : ''}`}
          onClick={handleBookmark}
        >
          <motion.div whileTap={{ scale: 1.2 }}>
            <Bookmark size={20} fill={isBookmarked ? 'currentColor' : 'none'} />
          </motion.div>
        </button>

        <button className="action-btn share" onClick={handleShare}>
          <Share2 size={20} />
        </button>
      </div>

      <AnimatePresence>
        {showComments && (
          <motion.div 
            className="comments-section"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
          >
            <form className="comment-input-area" onSubmit={handleCommentSubmit}>
              <img src={user?.avatar} alt={user?.name} className="mini-avatar" />
              <input 
                type="text" 
                placeholder="Write a comment..." 
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
              />
              <button type="submit" disabled={!commentText.trim()}>Post</button>
            </form>

            <div className="comments-list">
              {comments.map((comment, index) => (
                <div key={index} className="comment-item">
                  <span className="comment-user">@{comment.user}</span>
                  <p>{comment.text}</p>
                </div>
              ))}
              {comments.length === 0 && (
                <div className="no-comments">No comments yet. Be the first!</div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style dangerouslySetInnerHTML={{ __html: `
        .post-card {
          border-radius: 20px;
          padding: 1.25rem;
          margin-bottom: 1.5rem;
          transition: transform 0.2s;
        }
        
        .post-card:hover {
          background: rgba(255, 255, 255, 0.04);
        }
        
        .post-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 1rem;
        }
        
        .user-meta {
          display: flex;
          gap: 0.75rem;
        }
        
        .user-meta .avatar {
          width: 42px;
          height: 42px;
          border-radius: 50%;
          object-fit: cover;
        }
        
        .meta-text h4 {
          font-size: 1rem;
          color: var(--text-primary);
        }
        
        .meta-text span {
          font-size: 0.8rem;
          color: var(--text-secondary);
        }
        
        .post-content p {
          font-size: 1rem;
          margin-bottom: 1rem;
          white-space: pre-wrap;
        }
        
        .post-image {
          border-radius: 15px;
          overflow: hidden;
          margin-bottom: 1rem;
          border: 1px solid var(--border-color);
        }
        
        .post-image img {
          width: 100%;
          display: block;
          max-height: 500px;
          object-fit: cover;
        }
        
        .post-actions {
          display: flex;
          justify-content: space-between;
          max-width: 400px;
        }
        
        .action-btn {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          background: transparent;
          color: var(--text-secondary);
          padding: 0.5rem;
          border-radius: 10px;
          transition: all 0.2s;
        }
        
        .action-btn:hover {
          background: rgba(255, 255, 255, 0.05);
        }
        
        .action-btn span {
          font-size: 0.85rem;
        }
        
        .action-btn.like.active {
          color: var(--accent-color);
        }
        
        .action-btn.like:hover { color: var(--accent-color); background: rgba(236, 72, 153, 0.1); }
        .action-btn.comment:hover { color: var(--primary-color); background: rgba(99, 102, 241, 0.1); }
        .action-btn.retweet:hover { color: var(--success); background: rgba(16, 185, 129, 0.1); }
        .action-btn.retweet.active { color: var(--success); }
        .action-btn.bookmark:hover { color: var(--primary-color); background: rgba(99, 102, 241, 0.1); }
        .action-btn.bookmark.active { color: var(--primary-color); }
        
        .comments-section {
          margin-top: 1rem;
          padding-top: 1rem;
          border-top: 1px solid var(--border-color);
          overflow: hidden;
        }

        .comment-input-area {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 1.25rem;
        }

        .mini-avatar {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          object-fit: cover;
        }

        .comment-input-area input {
          flex: 1;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid var(--border-color);
          border-radius: 20px;
          padding: 0.5rem 1rem;
          color: white;
          font-size: 0.9rem;
          outline: none;
        }

        .comment-input-area button {
          background: var(--primary-color);
          color: white;
          padding: 0.4rem 1rem;
          border-radius: 20px;
          font-weight: 600;
          font-size: 0.85rem;
        }

        .comment-input-area button:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
        
        .comment-item {
          padding: 0.75rem 0;
          border-bottom: 1px solid rgba(255, 255, 255, 0.03);
        }
        
        .comment-user {
          font-weight: 600;
          font-size: 0.85rem;
          color: var(--primary-color);
          margin-right: 0.5rem;
        }
        
        .comment-item p {
          display: inline;
          font-size: 0.9rem;
        }

        .no-comments {
          text-align: center;
          padding: 1rem;
          color: var(--text-secondary);
          font-size: 0.85rem;
        }
      ` }} />
    </motion.div>
  );
};

export default PostCard;

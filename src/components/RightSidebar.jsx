import React, { useState, useEffect } from 'react';
import { trendingTopics } from '../data/mockData';
import { MoreHorizontal, UserPlus, Loader2 } from 'lucide-react';
import { useToast } from '../context/ToastContext';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { Link } from 'react-router-dom';

const RightSidebar = () => {
  const { addToast } = useToast();
  const { user: currentUser } = useAuth();
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [followingIds, setFollowingIds] = useState([]);

  useEffect(() => {
    if (currentUser) {
      fetchSuggestions();
      setFollowingIds(currentUser.following || []);
    }
  }, [currentUser]);

  const fetchSuggestions = async () => {
    try {
      const res = await axios.get('/api/users/suggestions');
      setSuggestions(res.data);
    } catch (err) {
      console.error('Error fetching suggestions:', err);
    } finally {
      setLoading(false);
    }
  };

  const toggleFollow = async (userId) => {
    try {
      const res = await axios.post(`/api/users/${userId}/follow`);
      setFollowingIds(res.data.following);
      addToast(res.data.following.includes(userId) ? 'Following user' : 'Unfollowed user', 'success');
    } catch (err) {
      addToast('Error updating follow status', 'error');
    }
  };

  const handleTrendingClick = (topic) => {
    addToast(`Viewing topic: ${topic}`, 'info');
  };

  return (
    <aside className="right-sidebar">
      <div className="section glass">
        <div className="section-header">
          <h3>Trending for you</h3>
        </div>
        <div className="trending-list">
          {trendingTopics.map((topic, index) => (
            <div key={index} className="trending-item" onClick={() => handleTrendingClick(topic.name)}>
              <div className="topic-info">
                <span className="topic-category">Trending in Tech</span>
                <p className="topic-name">{topic.name}</p>
                <span className="topic-posts">{topic.posts} Posts</span>
              </div>
              <button className="more-btn" onClick={(e) => { e.stopPropagation(); addToast('More options', 'info'); }}>
                <MoreHorizontal size={16} />
              </button>
            </div>
          ))}
        </div>
        <button className="show-more" onClick={() => addToast('Loading more trending topics...', 'info')}>Show more</button>
      </div>

      <div className="section glass">
        <div className="section-header">
          <h3>Who to follow</h3>
        </div>
        <div className="suggestion-list">
          {loading ? (
            <div className="loading-small">
              <Loader2 className="spinner" size={20} />
            </div>
          ) : suggestions.length > 0 ? (
            suggestions.map((user) => (
              <div key={user._id} className="suggestion-item">
                <Link to={`/profile/${user.handle}`}>
                  <img src={user.avatar} alt={user.name} className="avatar" />
                </Link>
                <div className="user-info">
                  <Link to={`/profile/${user.handle}`}>
                    <p className="name">{user.name}</p>
                    <p className="handle">@{user.handle}</p>
                  </Link>
                </div>
                <button 
                  className={`follow-btn ${followingIds.includes(user._id) ? 'following' : ''}`}
                  onClick={() => toggleFollow(user._id)}
                >
                  {followingIds.includes(user._id) ? 'Following' : 'Follow'}
                </button>
              </div>
            ))
          ) : (
            <p className="no-suggestions">No suggestions for now</p>
          )}
        </div>
        <button className="show-more" onClick={fetchSuggestions}>Show more</button>
      </div>


      <style dangerouslySetInnerHTML={{ __html: `
        .right-sidebar {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          position: sticky;
          top: 90px;
          height: fit-content;
        }
        
        .section {
          border-radius: 20px;
          padding: 1.25rem;
        }
        
        .section-header h3 {
          font-size: 1.1rem;
          margin-bottom: 1rem;
          color: var(--text-primary);
        }
        
        .trending-list, .suggestion-list {
          display: flex;
          flex-direction: column;
        }
        
        .trending-item {
          display: flex;
          justify-content: space-between;
          padding: 0.75rem 0;
          transition: background 0.2s;
          cursor: pointer;
        }
        
        .topic-category {
          font-size: 0.7rem;
          color: var(--text-secondary);
        }
        
        .topic-name {
          font-weight: 600;
          font-size: 0.95rem;
          color: var(--text-primary);
        }
        
        .topic-posts {
          font-size: 0.75rem;
          color: var(--text-secondary);
        }
        
        .more-btn, .follow-btn {
          background: transparent;
          color: var(--text-secondary);
        }
        
        .suggestion-item {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.75rem 0;
        }
        
        .suggestion-item .avatar {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          object-fit: cover;
        }
        
        .suggestion-item .user-info {
          flex: 1;
        }
        
        .suggestion-item .name {
          font-weight: 600;
          font-size: 0.9rem;
        }
        
        .suggestion-item .handle {
          font-size: 0.75rem;
          color: var(--text-secondary);
        }
        
        .follow-btn {
          background: var(--text-primary);
          color: var(--bg-color);
          padding: 0.4rem 1rem;
          border-radius: 20px;
          font-weight: 600;
          font-size: 0.8rem;
          transition: all 0.2s;
        }
        
        .follow-btn:hover {
          opacity: 0.9;
        }

        .follow-btn.following {
          background: transparent;
          color: var(--text-primary);
          border: 1px solid var(--border-color);
        }

        .follow-btn.following:hover {
          color: var(--error);
          border-color: var(--error);
          background: rgba(239, 68, 68, 0.05);
        }
        .follow-btn.following:hover::after {
          content: 'Unfollow';
        }
        /* Simple trick to change text on hover for unfollow */
        .follow-btn.following:hover {
          font-size: 0;
        }
        .follow-btn.following:hover::before {
          content: 'Unfollow';
          font-size: 0.8rem;
        }
        
        .show-more {
          background: transparent;
          color: var(--primary-color);
          font-size: 0.85rem;
          margin-top: 1rem;
          text-align: left;
          width: 100%;
        }

        .loading-small {
          display: flex;
          justify-content: center;
          padding: 1rem;
        }

        .spinner {
          animation: spin 1s linear infinite;
          color: var(--primary-color);
        }

        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .no-suggestions {
          text-align: center;
          padding: 1rem;
          color: var(--text-secondary);
          font-size: 0.85rem;
        }
      ` }} />
    </aside>
  );
};

export default RightSidebar;

import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import PostCard from '../components/PostCard';
import { useAuth } from '../context/AuthContext';
import { Calendar, Link as LinkIcon, MapPin, Loader2 } from 'lucide-react';

const ProfilePage = () => {

  const { handle } = useParams();
  const { user: currentUser } = useAuth();
  const [profile, setProfile] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await axios.get(`/api/users/${handle}`);
        setProfile(res.data.user);
        setPosts(res.data.posts);
      } catch (err) {
        console.error('Error fetching profile:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, [handle]);

  const [isFollowing, setIsFollowing] = useState(false);

  useEffect(() => {
    if (profile && currentUser) {
      setIsFollowing(profile.followers.includes(currentUser.id));
    }
  }, [profile, currentUser]);

  const handleFollow = async () => {
    try {
      const response = await axios.post(`/api/users/${profile._id}/follow`);
      setProfile(prev => ({ ...prev, followers: response.data.followers }));
      setIsFollowing(response.data.followers.includes(currentUser.id));
    } catch (err) {
      console.error('Follow error:', err);
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <Loader2 className="animate-spin" />
      </div>
    );
  }

  if (!profile) {
    return <div className="error-container">User not found</div>;
  }

  return (
    <div className="profile-page">
      <div className="profile-header">
        <div className="profile-cover"></div>
        <div className="profile-info-container">
          <div className="profile-avatar-row">
            <img src={profile.avatar} alt={profile.name} className="profile-avatar" />
            {currentUser?.id === profile._id ? (
              <Link to="/settings" className="edit-profile-btn">Edit Profile</Link>
            ) : (
              <button 
                className={`follow-btn ${isFollowing ? 'following' : ''}`}
                onClick={handleFollow}
              >
                {isFollowing ? 'Following' : 'Follow'}
              </button>
            )}
          </div>
          
          <div className="profile-details">
            <h1>{profile.name}</h1>
            <p className="profile-handle">@{profile.handle}</p>
            
            {profile.bio && <p className="profile-bio">{profile.bio}</p>}
            
            <div className="profile-meta">
              <div className="meta-item">
                <Calendar size={16} />
                <span>Joined May 2024</span>
              </div>
            </div>

            <div className="profile-stats">
              <div className="stat-item">
                <span className="stat-count">{profile.following?.length || 0}</span>
                <span className="stat-label">Following</span>
              </div>
              <div className="stat-item">
                <span className="stat-count">{profile.followers?.length || 0}</span>
                <span className="stat-label">Followers</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="profile-tabs">
        <div className="tab active">Posts</div>
        <div className="tab">Replies</div>
        <div className="tab">Media</div>
        <div className="tab">Likes</div>
      </div>

      <div className="profile-posts">
        {posts.map(post => (
          <PostCard key={post._id} post={post} />
        ))}
        {posts.length === 0 && (
          <div className="no-posts">No posts yet</div>
        )}
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .profile-page {
          background: rgba(255, 255, 255, 0.02);
          border-radius: 20px;
          overflow: hidden;
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .profile-cover {
          height: 200px;
          background: linear-gradient(135deg, #6366f1 0%, #a855f7 100%);
        }

        .profile-info-container {
          padding: 0 1.5rem 1.5rem;
          position: relative;
        }

        .profile-avatar-row {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          margin-top: -60px;
          margin-bottom: 1rem;
        }

        .profile-avatar {
          width: 120px;
          height: 120px;
          border-radius: 50%;
          border: 4px solid #0f172a;
          background: #1e293b;
        }

        .edit-profile-btn, .follow-btn {
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(255, 255, 255, 0.2);
          color: white;
          padding: 0.5rem 1.25rem;
          border-radius: 99px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
        }

        .edit-profile-btn:hover, .follow-btn:hover {
          background: rgba(255, 255, 255, 0.2);
        }

        .follow-btn.following {
          background: transparent;
          border-color: rgba(255, 255, 255, 0.3);
        }

        .follow-btn.following:hover {
          background: rgba(239, 68, 68, 0.1);
          border-color: #ef4444;
          color: #ef4444;
        }

        .follow-btn.following:hover::after {
          content: 'Unfollow';
        }
        
        .follow-btn.following:hover {
          font-size: 0;
        }
        
        .follow-btn.following:hover::before {
          content: 'Unfollow';
          font-size: 0.85rem;
        }

        .profile-details h1 {
          font-size: 1.5rem;
          margin-bottom: 0.25rem;
        }

        .profile-handle {
          color: #94a3b8;
          margin-bottom: 1rem;
        }

        .profile-bio {
          margin-bottom: 1rem;
          line-height: 1.5;
        }

        .profile-meta {
          display: flex;
          gap: 1.5rem;
          color: #94a3b8;
          font-size: 0.875rem;
          margin-bottom: 1rem;
        }

        .meta-item {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .profile-stats {
          display: flex;
          gap: 1.5rem;
        }

        .stat-item {
          display: flex;
          gap: 0.25rem;
          font-size: 0.875rem;
        }

        .stat-count {
          font-weight: 700;
          color: white;
        }

        .stat-label {
          color: #94a3b8;
        }

        .profile-tabs {
          display: flex;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
          margin-top: 1rem;
        }

        .tab {
          flex: 1;
          text-align: center;
          padding: 1rem;
          color: #94a3b8;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
          position: relative;
        }

        .tab:hover {
          background: rgba(255, 255, 255, 0.05);
          color: white;
        }

        .tab.active {
          color: white;
        }

        .tab.active::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 20%;
          right: 20%;
          height: 3px;
          background: #6366f1;
          border-radius: 3px 3px 0 0;
        }

        .loading-container {
          display: flex;
          justify-content: center;
          align-items: center;
          height: 400px;
        }

        .no-posts {
          padding: 3rem;
          text-align: center;
          color: #94a3b8;
        }

        .animate-spin {
          animation: spin 1s linear infinite;
        }

        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      ` }} />
    </div>
  );
};

export default ProfilePage;

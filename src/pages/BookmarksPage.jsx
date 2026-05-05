import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Bookmark, Loader2 } from 'lucide-react';
import axios from 'axios';
import PostCard from '../components/PostCard';

const BookmarksPage = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBookmarks();
  }, []);

  const fetchBookmarks = async () => {
    try {
      const res = await axios.get('/api/bookmarks');
      setPosts(res.data);
    } catch (err) {
      console.error('Error fetching bookmarks:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bookmarks-page animate-fade-in">
      <div className="page-header glass">
        <Bookmark className="header-icon" />
        <h1>Bookmarks</h1>
      </div>

      {loading ? (
        <div className="loading-state">
          <Loader2 className="spinner" size={40} />
          <p>Loading your bookmarks...</p>
        </div>
      ) : posts.length > 0 ? (
        <div className="bookmarks-feed">
          {posts.map(post => (
            <PostCard key={post._id} post={post} />
          ))}
        </div>
      ) : (
        <div className="empty-state glass">
          <div className="empty-icon-wrapper">
            <Bookmark size={48} />
          </div>
          <h2>No bookmarks yet</h2>
          <p>Save posts for later by clicking the bookmark icon. You'll find them all here!</p>
        </div>
      )}

      <style dangerouslySetInnerHTML={{ __html: `
        .bookmarks-page {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .page-header {
          border-radius: 20px;
          padding: 1.5rem;
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .header-icon {
          color: #ec4899;
        }

        .loading-state {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 4rem;
          color: #94a3b8;
          gap: 1rem;
        }

        .spinner {
          animation: spin 1s linear infinite;
          color: #6366f1;
        }

        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .empty-state {
          border-radius: 20px;
          padding: 4rem 2rem;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1rem;
        }

        .empty-icon-wrapper {
          width: 100px;
          height: 100px;
          background: rgba(236, 72, 153, 0.1);
          color: #ec4899;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 1rem;
        }

        .empty-state h2 {
          font-size: 1.5rem;
        }

        .empty-state p {
          color: #94a3b8;
          max-width: 350px;
          line-height: 1.5;
        }
      ` }} />
    </div>
  );
};

export default BookmarksPage;


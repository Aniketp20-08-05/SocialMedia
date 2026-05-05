import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Flame, Loader2 } from 'lucide-react';
import axios from 'axios';
import PostCard from '../components/PostCard';

const TrendingPage = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  const trendingTopics = [
    { title: 'Global Tech Trends', tag: '#AI #Web3', posts: '45.2K', color: '#6366f1' },
    { title: 'Design Community', tag: '#UIUX #Figma', posts: '28.1K', color: '#ec4899' },
    { title: 'JavaScript Ecosystem', tag: '#React #Vite', posts: '15.9K', color: '#f59e0b' },
  ];

  useEffect(() => {
    fetchTrending();
  }, []);

  const fetchTrending = async () => {
    try {
      const res = await axios.get('/api/posts/trending');
      setPosts(res.data);
    } catch (err) {
      console.error('Error fetching trending:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="trending-page animate-fade-in">
      <div className="page-header glass">
        <TrendingUp className="header-icon" />
        <h1>Trending</h1>
      </div>

      <div className="trending-grid">
        {trendingTopics.map((item, i) => (
          <motion.div 
            key={i} 
            className="trending-card glass"
            whileHover={{ y: -5 }}
          >
            <div className="card-accent" style={{ background: item.color }}></div>
            <div className="card-content">
              <span className="tag">{item.tag}</span>
              <h3>{item.title}</h3>
              <div className="card-footer">
                 <Flame size={14} className="flame-icon" />
                 <span>{item.posts} posts today</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="trending-feed-section">
        <div className="section-header">
          <Flame size={20} className="flame-icon" />
          <h2>Popular Posts</h2>
        </div>

        {loading ? (
          <div className="loading-state">
            <Loader2 className="spinner" size={40} />
            <p>Gathering the hottest posts...</p>
          </div>
        ) : posts.length > 0 ? (
          <div className="trending-feed">
            {posts.map(post => (
              <PostCard key={post._id} post={post} />
            ))}
          </div>
        ) : (
          <div className="empty-state glass">
            <p>No trending posts right now. Check back later!</p>
          </div>
        )}
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .trending-page {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .page-header {
          border-radius: 20px;
          padding: 1.5rem;
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .header-icon {
          color: #f59e0b;
        }

        .trending-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
          gap: 1rem;
        }

        .trending-card {
          border-radius: 20px;
          overflow: hidden;
          position: relative;
          height: 150px;
          display: flex;
          flex-direction: column;
        }

        .card-accent {
          height: 4px;
          width: 100%;
        }

        .card-content {
          padding: 1.25rem;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          height: 100%;
        }

        .tag {
          font-size: 0.7rem;
          color: #94a3b8;
          font-weight: 600;
        }

        .trending-card h3 {
          font-size: 1.1rem;
          margin: 0.25rem 0;
        }

        .card-footer {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: #94a3b8;
          font-size: 0.8rem;
        }

        .flame-icon {
          color: #ef4444;
        }

        .trending-feed-section {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .section-header {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .section-header h2 {
          font-size: 1.5rem;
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
          padding: 3rem;
          text-align: center;
          border-radius: 20px;
          color: #94a3b8;
        }
      ` }} />
    </div>
  );
};

export default TrendingPage;


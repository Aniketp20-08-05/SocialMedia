import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, TrendingUp, Loader2, UserPlus } from 'lucide-react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const ExplorePage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const categories = ['For You', 'Trending', 'News', 'Sports', 'Entertainment'];
  
  const trendingTopics = [
    { category: 'Technology · Trending', topic: '#ReactJS', posts: '12.5K' },
    { category: 'Design · Trending', topic: 'Glassmorphism', posts: '8.2K' },
    { category: 'Programming · Trending', topic: '#JavaScript', posts: '25.1K' },
    { category: 'Vite · Trending', topic: 'Vite 5.0', posts: '5.4K' },
    { category: 'Web Development · Trending', topic: 'Tailwind CSS', posts: '15.9K' },
  ];

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      if (searchQuery.trim()) {
        performSearch();
      } else {
        setSearchResults([]);
      }
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [searchQuery]);

  const performSearch = async () => {
    setIsSearching(true);
    try {
      const res = await axios.get(`/api/users/search?q=${searchQuery}`);
      setSearchResults(res.data);
    } catch (err) {
      console.error('Search error:', err);
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <div className="explore-page animate-fade-in">
      <div className="explore-header glass">
        <div className="search-box">
          <Search size={20} className="search-icon" />
          <input 
            type="text" 
            placeholder="Search people by name or handle..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        
        {!searchQuery && (
          <div className="category-tabs">
            {categories.map((cat, i) => (
              <div key={i} className={`tab ${i === 0 ? 'active' : ''}`}>{cat}</div>
            ))}
          </div>
        )}
      </div>

      <AnimatePresence mode="wait">
        {searchQuery ? (
          <motion.div 
            key="search-results"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="search-results-section"
          >
            <div className="section-title">
              <h2>Search Results</h2>
            </div>
            
            {isSearching ? (
              <div className="loading-state">
                <Loader2 className="spinner" size={30} />
              </div>
            ) : searchResults.length > 0 ? (
              <div className="user-results">
                {searchResults.map((user) => (
                  <Link key={user._id} to={`/profile/${user.handle}`} className="user-card glass">
                    <img src={user.avatar} alt={user.name} />
                    <div className="user-meta">
                      <h3>{user.name}</h3>
                      <span>@{user.handle}</span>
                    </div>
                    <UserPlus size={20} className="add-icon" />
                  </Link>
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <p>No users found matching "{searchQuery}"</p>
              </div>
            )}
          </motion.div>
        ) : (
          <motion.div 
            key="trending-default"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="trending-section glass"
          >
            <div className="section-title">
              <TrendingUp size={20} />
              <h2>Trending for you</h2>
            </div>
            
            <div className="trending-list">
              {trendingTopics.map((item, i) => (
                <div key={i} className="trending-card">
                  <div className="topic-info">
                    <span className="category">{item.category}</span>
                    <p className="topic">{item.topic}</p>
                    <span className="posts-count">{item.posts} Posts</span>
                  </div>
                  <button className="more-btn">...</button>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>


      <style dangerouslySetInnerHTML={{ __html: `
        .explore-page {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .explore-header {
          border-radius: 20px;
          padding: 1.25rem 1.25rem 0;
          overflow: hidden;
        }

        .search-box {
          display: flex;
          align-items: center;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 99px;
          padding: 0.75rem 1.25rem;
          margin-bottom: 1.25rem;
        }

        .search-icon {
          color: #94a3b8;
          margin-right: 0.75rem;
        }

        .search-box input {
          background: transparent;
          border: none;
          color: white;
          width: 100%;
          outline: none;
          font-size: 1rem;
        }

        .category-tabs {
          display: flex;
          gap: 2rem;
        }

        .tab {
          padding: 1rem 0;
          color: #94a3b8;
          font-weight: 600;
          cursor: pointer;
          position: relative;
        }

        .tab.active {
          color: white;
        }

        .tab.active::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 3px;
          background: #6366f1;
        }

        .trending-section {
          border-radius: 20px;
          padding: 1.5rem;
        }

        .section-title {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 1.5rem;
        }

        .section-title h2 {
          font-size: 1.25rem;
        }

        .trending-list {
          display: flex;
          flex-direction: column;
        }

        .trending-card {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1rem;
          border-radius: 12px;
          cursor: pointer;
          transition: all 0.2s;
        }

        .trending-card:hover {
          background: rgba(255, 255, 255, 0.03);
        }

        .category {
          font-size: 0.75rem;
          color: #94a3b8;
        }

        .topic {
          font-weight: 700;
          font-size: 1.1rem;
          margin: 0.25rem 0;
        }

        .posts-count {
          font-size: 0.875rem;
          color: #94a3b8;
        }

        .search-results-section {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .user-results {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 1rem;
        }

        .user-card {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1rem;
          border-radius: 16px;
          text-decoration: none;
          color: white;
          transition: all 0.2s;
        }

        .user-card:hover {
          background: rgba(255, 255, 255, 0.05);
          transform: translateY(-2px);
        }

        .user-card img {
          width: 50px;
          height: 50px;
          border-radius: 50%;
          object-fit: cover;
        }

        .user-meta {
          flex: 1;
        }

        .user-meta h3 {
          font-size: 1rem;
          margin-bottom: 0.1rem;
        }

        .user-meta span {
          font-size: 0.85rem;
          color: #94a3b8;
        }

        .add-icon {
          color: #6366f1;
          opacity: 0.6;
        }

        .loading-state {
          display: flex;
          justify-content: center;
          padding: 3rem;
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
          text-align: center;
          padding: 3rem;
          color: #94a3b8;
        }
      ` }} />
    </div>
  );
};

export default ExplorePage;

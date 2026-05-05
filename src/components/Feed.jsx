import React, { useState, useEffect } from 'react';
import PostCard from './PostCard';
import CreatePost from './CreatePost';
import axios from 'axios';

const API_URL = '/api';

const Feed = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        // Seed if empty
        await axios.get(`${API_URL}/seed`);
        const response = await axios.get(`${API_URL}/posts`);
        setPosts(response.data);
      } catch (err) {
        console.error('Error fetching posts:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  const handleNewPost = async (content) => {
    try {
      const response = await axios.post(`${API_URL}/posts`, { content });
      setPosts([response.data, ...posts]);
    } catch (err) {
      console.error('Error creating post:', err);
    }
  };

  if (loading) {
    return <div className="loading">Loading feed...</div>;
  }

  return (
    <main className="feed">
      <CreatePost onPost={handleNewPost} />
      
      <div className="posts-container">
        {posts.map((post) => (
          <PostCard key={post._id} post={post} />
        ))}
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .feed {
          width: 100%;
          max-width: 600px;
          margin: 0 auto;
        }
        
        .posts-container {
          display: flex;
          flex-direction: column;
        }
      ` }} />
    </main>
  );
};

export default Feed;

import React, { useState } from 'react';
import { Image, Film, BarChart2, Smile, MapPin } from 'lucide-react';
import { useToast } from '../context/ToastContext';
import { useAuth } from '../context/AuthContext';

const CreatePost = ({ onPost }) => {
  const { addToast } = useToast();
  const { user } = useAuth();
  const [content, setContent] = useState('');

  const handleSubmit = () => {
    if (!content.trim()) return;
    onPost(content);
    setContent('');
  };

  const handleToolClick = (tool) => {
    addToast(`${tool} upload coming soon!`, 'info');
  };

  return (
    <div className="create-post glass">
      <div className="input-area">
        <img src={user?.avatar} alt="Me" className="avatar" />
        <textarea 
          placeholder="What's happening?" 
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
      </div>
      
      <div className="divider"></div>
      
      <div className="actions-area">
        <div className="tool-icons">
          <button title="Image" onClick={() => handleToolClick('Image')}><Image size={20} /></button>
          <button title="Video" onClick={() => handleToolClick('Video')}><Film size={20} /></button>
          <button title="Poll" onClick={() => handleToolClick('Poll')}><BarChart2 size={20} /></button>
          <button title="Emoji" onClick={() => handleToolClick('Emoji')}><Smile size={20} /></button>
          <button title="Location" onClick={() => handleToolClick('Location')}><MapPin size={20} /></button>
        </div>
        
        <button 
          className={`post-submit ${content.trim() ? 'active' : ''}`}
          disabled={!content.trim()}
          onClick={handleSubmit}
        >
          Post
        </button>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .create-post {
          border-radius: 20px;
          padding: 1.25rem;
          margin-bottom: 1.5rem;
        }
        
        .input-area {
          display: flex;
          gap: 1rem;
        }
        
        .input-area .avatar {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          object-fit: cover;
        }
        
        .input-area textarea {
          flex: 1;
          background: transparent;
          border: none;
          color: var(--text-primary);
          font-size: 1.1rem;
          padding-top: 0.5rem;
          resize: none;
          min-height: 80px;
          outline: none;
          font-family: inherit;
        }
        
        .divider {
          height: 1px;
          background: var(--border-color);
          margin: 1rem 0;
        }
        
        .actions-area {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        
        .tool-icons {
          display: flex;
          gap: 0.5rem;
        }
        
        .tool-icons button {
          background: transparent;
          color: var(--primary-color);
          padding: 0.5rem;
          border-radius: 50%;
        }
        
        .tool-icons button:hover {
          background: rgba(99, 102, 241, 0.1);
        }
        
        .post-submit {
          background: var(--primary-color);
          color: white;
          padding: 0.6rem 1.5rem;
          border-radius: 25px;
          font-weight: 600;
          opacity: 0.5;
          cursor: not-allowed;
        }
        
        .post-submit.active {
          opacity: 1;
          cursor: pointer;
        }
        
        .post-submit.active:hover {
          background: var(--primary-hover);
          transform: translateY(-1px);
        }
      ` }} />
    </div>
  );
};

export default CreatePost;

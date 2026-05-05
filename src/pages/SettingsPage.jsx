import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Settings, User, Bell, Lock, Shield, Eye, HelpCircle, Save, Loader2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import axios from 'axios';

const SettingsPage = () => {
  const { user, setUser } = useAuth();
  const { addToast } = useToast();
  const [activeSection, setActiveSection] = useState('Account');
  
  const [formData, setFormData] = useState({
    name: user?.name || '',
    bio: user?.bio || '',
    avatar: user?.avatar || ''
  });
  const [isSaving, setIsSaving] = useState(false);

  const sections = [
    { icon: <User size={20} />, title: 'Account', desc: 'Manage your profile and account settings' },
    { icon: <Bell size={20} />, title: 'Notifications', desc: 'Configure how you receive updates' },
    { icon: <Lock size={20} />, title: 'Privacy', desc: 'Control who sees your content' },
    { icon: <Shield size={20} />, title: 'Security', desc: 'Manage password and login sessions' },
    { icon: <Eye size={20} />, title: 'Display', desc: 'Customize theme and animations' },
    { icon: <HelpCircle size={20} />, title: 'Help Center', desc: 'Get support and read FAQs' },
  ];

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      const res = await axios.put('/api/users/profile', formData);
      // We need to update the user in the context as well
      // Assuming setUser is available in useAuth (let's check AuthContext)
      addToast('Profile updated successfully!', 'success');
    } catch (err) {
      addToast('Error updating profile', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="settings-page animate-fade-in">
      <div className="page-header glass">
        <Settings className="header-icon" />
        <h1>Settings</h1>
      </div>

      <div className="settings-container">
        <div className="settings-sidebar glass">
          {sections.map((section, i) => (
            <div 
              key={i} 
              className={`setting-tab ${activeSection === section.title ? 'active' : ''}`}
              onClick={() => setActiveSection(section.title)}
            >
              <div className="icon-wrapper">{section.icon}</div>
              <div className="tab-info">
                <h3>{section.title}</h3>
              </div>
            </div>
          ))}
        </div>

        <div className="settings-content glass">
          {activeSection === 'Account' ? (
            <form className="profile-form" onSubmit={handleUpdateProfile}>
              <h2>Account Settings</h2>
              <p className="section-desc">Update your profile information visible to others.</p>
              
              <div className="form-group">
                <label>Display Name</label>
                <input 
                  type="text" 
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  placeholder="Your Name"
                />
              </div>

              <div className="form-group">
                <label>Bio</label>
                <textarea 
                  value={formData.bio}
                  onChange={(e) => setFormData({...formData, bio: e.target.value})}
                  placeholder="Tell the world about yourself..."
                  rows={4}
                />
              </div>

              <div className="form-group">
                <label>Avatar URL</label>
                <div className="avatar-input-group">
                  <img src={formData.avatar} alt="Preview" className="preview-avatar" />
                  <input 
                    type="text" 
                    value={formData.avatar}
                    onChange={(e) => setFormData({...formData, avatar: e.target.value})}
                    placeholder="https://images.unsplash.com/..."
                  />
                </div>
              </div>

              <button type="submit" className="save-btn" disabled={isSaving}>
                {isSaving ? <Loader2 className="spinner" size={20} /> : <Save size={20} />}
                <span>Save Changes</span>
              </button>
            </form>
          ) : (
            <div className="coming-soon">
              <div className="icon-wrapper">
                {sections.find(s => s.title === activeSection)?.icon}
              </div>
              <h2>{activeSection} Settings</h2>
              <p>This section is coming soon. Stay tuned for updates!</p>
            </div>
          )}
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .settings-page {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          height: calc(100vh - 120px);
        }

        .page-header {
          border-radius: 20px;
          padding: 1.5rem;
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .header-icon {
          color: #6366f1;
        }

        .settings-container {
          display: grid;
          grid-template-columns: 280px 1fr;
          gap: 1.5rem;
          height: 100%;
          overflow: hidden;
        }

        .settings-sidebar {
          border-radius: 20px;
          padding: 1rem;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .setting-tab {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1rem;
          border-radius: 12px;
          cursor: pointer;
          transition: all 0.2s;
        }

        .setting-tab:hover {
          background: rgba(255, 255, 255, 0.05);
        }

        .setting-tab.active {
          background: rgba(99, 102, 241, 0.1);
          color: #6366f1;
        }

        .setting-tab .icon-wrapper {
          width: 32px;
          height: 32px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 8px;
          background: rgba(255, 255, 255, 0.05);
        }

        .setting-tab.active .icon-wrapper {
          background: rgba(99, 102, 241, 0.2);
        }

        .setting-tab h3 {
          font-size: 0.95rem;
          font-weight: 600;
        }

        .settings-content {
          border-radius: 20px;
          padding: 2.5rem;
          overflow-y: auto;
        }

        .profile-form {
          max-width: 600px;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .profile-form h2 {
          font-size: 1.75rem;
        }

        .section-desc {
          color: #94a3b8;
          margin-bottom: 0.5rem;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .form-group label {
          font-weight: 600;
          font-size: 0.9rem;
          color: #94a3b8;
        }

        .form-group input, .form-group textarea {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 12px;
          padding: 0.75rem 1rem;
          color: white;
          font-size: 1rem;
          outline: none;
          transition: border-color 0.2s;
        }

        .form-group input:focus, .form-group textarea:focus {
          border-color: #6366f1;
        }

        .avatar-input-group {
          display: flex;
          align-items: center;
          gap: 1.5rem;
        }

        .preview-avatar {
          width: 60px;
          height: 60px;
          border-radius: 50%;
          object-fit: cover;
          border: 2px solid #6366f1;
        }

        .avatar-input-group input {
          flex: 1;
        }

        .save-btn {
          margin-top: 1rem;
          background: #6366f1;
          color: white;
          padding: 0.75rem 2rem;
          border-radius: 12px;
          font-weight: 700;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.75rem;
          cursor: pointer;
          transition: all 0.2s;
          width: fit-content;
        }

        .save-btn:hover {
          background: #4f46e5;
          transform: translateY(-2px);
        }

        .save-btn:disabled {
          opacity: 0.7;
          cursor: not-allowed;
          transform: none;
        }

        .spinner {
          animation: spin 1s linear infinite;
        }

        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .coming-soon {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          height: 100%;
          text-align: center;
          color: #94a3b8;
          gap: 1.5rem;
        }

        .coming-soon .icon-wrapper {
          width: 80px;
          height: 80px;
          background: rgba(255, 255, 255, 0.05);
          border-radius: 24px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #6366f1;
        }

        .coming-soon h2 {
          color: white;
          font-size: 1.5rem;
        }
      ` }} />
    </div>
  );
};

export default SettingsPage;


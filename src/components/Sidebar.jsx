import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { Home, Compass, User, Bookmark, Settings, LogOut, TrendingUp } from 'lucide-react';
import { useToast } from '../context/ToastContext';
import { useAuth } from '../context/AuthContext';

const Sidebar = () => {
  const { addToast } = useToast();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const menuItems = [
    { icon: <Home size={20} />, label: 'Home', path: '/' },
    { icon: <Compass size={20} />, label: 'Explore', path: '/explore' },
    { icon: <TrendingUp size={20} />, label: 'Trending', path: '/trending' },
    { icon: <Bookmark size={20} />, label: 'Bookmarks', path: '/bookmarks' },
    { icon: <User size={20} />, label: 'Profile', path: `/profile/${user?.handle}` },
    { icon: <Settings size={20} />, label: 'Settings', path: '/settings' },
  ];

  const handleLogout = () => {
    logout();
    addToast('Logged out successfully', 'success');
    navigate('/login');
  };

  return (
    <aside className="sidebar">
      <div className="user-card glass">
        <div className="user-cover"></div>
        <div className="user-info">
          <img src={user?.avatar} alt={user?.name} className="user-avatar" />
          <h3>{user?.name}</h3>
          <p>@{user?.handle}</p>
        </div>
        <div className="user-stats">
          <div className="stat">
            <span>{user?.postsCount || 0}</span>
            <label>Posts</label>
          </div>
          <div className="stat">
            <span>{user?.followers?.length || 0}</span>
            <label>Followers</label>
          </div>
          <div className="stat">
            <span>{user?.following?.length || 0}</span>
            <label>Following</label>
          </div>
        </div>
      </div>

      <nav className="side-nav glass">
        {menuItems.map((item, index) => (
          <NavLink 
            key={index} 
            to={item.path} 
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          >
            {item.icon}
            <span>{item.label}</span>
          </NavLink>
        ))}
        <button className="nav-item logout" onClick={handleLogout}>
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </nav>

      <style dangerouslySetInnerHTML={{ __html: `
        .sidebar {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          position: sticky;
          top: 90px;
          height: fit-content;
        }
        
        .user-card {
          border-radius: 20px;
          overflow: hidden;
          padding-bottom: 1.5rem;
        }
        
        .user-cover {
          height: 80px;
          background: linear-gradient(135deg, var(--primary-color), var(--accent-color));
        }
        
        .user-info {
          text-align: center;
          margin-top: -40px;
          padding: 0 1rem;
        }
        
        .user-avatar {
          width: 80px;
          height: 80px;
          border-radius: 50%;
          border: 4px solid var(--surface-color);
          margin-bottom: 0.5rem;
          object-fit: cover;
        }
        
        .user-info h3 {
          font-size: 1.1rem;
          color: var(--text-primary);
        }
        
        .user-info p {
          font-size: 0.85rem;
          color: var(--text-secondary);
        }
        
        .user-stats {
          display: flex;
          justify-content: space-around;
          margin-top: 1.5rem;
          padding: 0 1rem;
        }
        
        .stat {
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        
        .stat span {
          font-weight: 700;
          font-size: 1rem;
          color: var(--text-primary);
        }
        
        .stat label {
          font-size: 0.75rem;
          color: var(--text-secondary);
        }
        
        .side-nav {
          border-radius: 20px;
          padding: 0.75rem;
        }
        
        .nav-item {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 0.8rem 1rem;
          color: var(--text-secondary);
          border-radius: 12px;
          transition: all 0.2s;
        }
        
        .nav-item:hover {
          background: var(--surface-hover);
          color: var(--text-primary);
        }
        
        .nav-item.active {
          background: rgba(99, 102, 241, 0.1);
          color: var(--primary-color);
        }
        
        .nav-item.logout:hover {
          color: var(--error);
          background: rgba(239, 68, 68, 0.1);
        }
      ` }} />
    </aside>
  );
};

export default Sidebar;

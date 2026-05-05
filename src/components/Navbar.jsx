import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Bell, Mail, User, Home, PlusSquare, LogOut } from 'lucide-react';
import { useToast } from '../context/ToastContext';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { addToast } = useToast();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [search, setSearch] = useState('');

  const handleSearch = (e) => {
    if (e.key === 'Enter') {
      addToast(`Searching for: ${search}`, 'info');
      setSearch('');
    }
  };

  const handleLogout = () => {
    logout();
    addToast('Logged out successfully', 'success');
    navigate('/login');
  };

  return (
    <nav className="navbar glass">
      <div className="navbar-container container">
        <Link to="/" className="logo">
          <span className="logo-text">Prodigy<span>Social</span></span>
        </Link>
        
        <div className="search-bar">
          <Search size={18} className="search-icon" />
          <input 
            type="text" 
            placeholder="Search Prodigy..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={handleSearch}
          />
        </div>
        
        <div className="nav-actions">
          <Link to="/" className="nav-btn" title="Home"><Home size={22} /></Link>
          <button className="nav-btn" title="Messages" onClick={() => addToast('Coming soon!', 'info')}><Mail size={22} /></button>
          <button className="nav-btn" title="Notifications" onClick={() => addToast('Coming soon!', 'info')}>
            <Bell size={22} /><span className="badge"></span>
          </button>
          <Link to={`/profile/${user?.handle}`} className="nav-btn profile-btn" title="Profile">
            <img src={user?.avatar} alt="Profile" />
          </Link>
          <button className="nav-btn logout-btn" title="Logout" onClick={handleLogout}>
            <LogOut size={22} />
          </button>
        </div>
      </div>
      
      <style dangerouslySetInnerHTML={{ __html: `
        .navbar {
          position: sticky;
          top: 0;
          z-index: 1000;
          height: 70px;
          display: flex;
          align-items: center;
          margin-bottom: 2rem;
        }
        
        .navbar-container {
          display: flex;
          justify-content: space-between;
          align-items: center;
          width: 100%;
        }
        
        .logo-text {
          font-family: var(--font-heading);
          font-size: 1.5rem;
          font-weight: 700;
          letter-spacing: -0.5px;
        }
        
        .logo-text span {
          color: var(--primary-color);
        }
        
        .search-bar {
          flex: 0 1 400px;
          position: relative;
          display: flex;
          align-items: center;
          background: var(--surface-color);
          border: 1px solid var(--border-color);
          border-radius: 20px;
          padding: 0.5rem 1rem;
          margin: 0 2rem;
        }
        
        .search-icon {
          color: var(--text-secondary);
          margin-right: 0.5rem;
        }
        
        .search-bar input {
          background: transparent;
          border: none;
          color: var(--text-primary);
          width: 100%;
          outline: none;
          font-size: 0.9rem;
        }
        
        .nav-actions {
          display: flex;
          align-items: center;
          gap: 1rem;
        }
        
        .nav-btn {
          background: transparent;
          color: var(--text-secondary);
          padding: 0.5rem;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
        }
        
        .nav-btn:hover {
          color: var(--primary-color);
          background: var(--surface-hover);
        }
        
        .badge {
          position: absolute;
          top: 5px;
          right: 5px;
          width: 8px;
          height: 8px;
          background: var(--accent-color);
          border-radius: 50%;
          border: 2px solid var(--bg-color);
        }
        
        .profile-btn {
          padding: 2px;
          border: 2px solid transparent;
        }
        
        .profile-btn:hover {
          border-color: var(--primary-color);
        }
        
        .profile-btn img {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          object-fit: crop;
        }
      ` }} />
    </nav>
  );
};

export default Navbar;

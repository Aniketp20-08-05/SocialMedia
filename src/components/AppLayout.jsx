import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import RightSidebar from './RightSidebar';

const AppLayout = () => {
  return (
    <div className="app-layout">
      <Navbar />
      
      <div className="main-content container">
        <Sidebar />
        <Outlet />
        <RightSidebar />
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .app-layout {
          min-height: 100vh;
          background: radial-gradient(circle at top right, rgba(99, 102, 241, 0.05), transparent),
                      radial-gradient(circle at bottom left, rgba(236, 72, 153, 0.05), transparent);
        }
        
        .main-content {
          display: grid;
          grid-template-columns: 280px 1fr 320px;
          gap: 2rem;
          align-items: start;
        }
        
        @media (max-width: 1100px) {
          .main-content {
            grid-template-columns: 80px 1fr 300px;
          }
          
          /* Hide text labels in sidebar for tablet */
          .side-nav span, .user-stats, .user-info h3, .user-info p {
            display: none;
          }
          
          .user-card {
            padding-bottom: 0.5rem;
          }
          
          .user-avatar {
            width: 50px;
            height: 50px;
          }
          
          .nav-item {
            justify-content: center;
            padding: 1rem;
          }
        }
        
        @media (max-width: 900px) {
          .main-content {
            grid-template-columns: 1fr;
          }
          
          .sidebar, .right-sidebar {
            display: none;
          }
          
          .feed {
            max-width: 100%;
          }
        }
      ` }} />
    </div>
  );
};

export default AppLayout;

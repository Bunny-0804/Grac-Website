import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import './DashboardLayout.css';
import AnimatedBackground from './AnimatedBackground.jsx';

const DashboardLayout = () => {
  return (
    <>
    <AnimatedBackground variant="blurred" />
    <div className="dashboard-container">
      
      {/* Sidebar Wrapper for pure CSS hover */}
      <div className="sidebar-wrapper">
        <div className="sidebar-trigger-zone">
            <div className="trigger-logo">GR<span>A</span>C</div>
        </div>

        {/* Hideable Sidebar */}
        <aside className="dashboard-sidebar glass-panel">
          <div className="sidebar-header">
            <h2>Club Hub</h2>
          </div>
          <nav className="sidebar-nav">
            <Link to="/dashboard">Home</Link>
            <Link to="/dashboard/projects">Projects & Tasks</Link>
            <Link to="/dashboard/events">Events</Link>
            <Link to="/dashboard/discussions">Discussions</Link>
            <Link to="/dashboard/resources">Resources</Link>
            <Link to="/dashboard/profile" className="profile-link">My Profile & Settings</Link>
          </nav>
        </aside>
      </div>

      {/* Main Content Area */}
      <main className="dashboard-main">
        <header className="dashboard-header glass-panel">
          <div className="header-spacer"></div>
          <div className="header-right">
            <span>Welcome, Member</span>
          </div>
        </header>

        {/* Scrollable View for Features */}
        <div className="dashboard-scrollable-content">
          <Outlet />
        </div>
      </main>
    </div>
    </>
  );
};

export default DashboardLayout;

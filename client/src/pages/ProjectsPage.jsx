import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/StudentHomePage.css';

function ProjectsPage() {
  const navigate = useNavigate();
  const [activeProjects, setActiveProjects] = useState([
    { id: 1, title: 'Autonomous Drone', progress: 70, icon: '🤖', description: 'Building a drone that can navigate autonomously using SLAM.', tasks: ['Integrate LIDAR', 'Write pathfinding algorithm'] },
  ]);

  const [allProjects, setAllProjects] = useState([
    { id: 1, title: 'Autonomous Drone', status: 'Active', description: 'Building a drone that can navigate autonomously using SLAM.', startDate: 'Jan 10, 2026', endDate: 'Dec 15, 2026' },
    { id: 2, title: 'AI Chatbot', status: 'Upcoming', description: 'NLP based chatbot for answering student queries.', startDate: 'Aug 01, 2026', endDate: 'Nov 30, 2026' },
    { id: 3, title: 'Smart Mirror', status: 'Past', description: 'Magic mirror with weather and calendar overlay.', startDate: 'Sep 10, 2025', endDate: 'Dec 20, 2025' }
  ]);

  return (
    <div className="dashboard-content" style={{ padding: '20px' }}>
      <button className="outline-btn" style={{ width: 'fit-content', marginBottom: '10px' }} onClick={() => navigate(-1)}>⬅️ Back</button>
      
      {/* ACTIVE PROJECTS (DETAILED VIEW) */}
      <div className="section-header">
        <h2>Active Projects & Tasks</h2>
        <div className="section-actions">
          <button className="action-btn">Request Assignment</button>
        </div>
      </div>
      
      <div className="grid-container" style={{ gridTemplateColumns: '1fr', marginBottom: '40px' }}>
        {activeProjects.map(proj => (
          <div key={proj.id} className="dash-card glass-panel">
            <div className="card-header" style={{ borderBottom: '1px solid var(--glass-border)', paddingBottom: '15px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                <div className="item-icon">{proj.icon}</div>
                <div>
                  <h3 className="item-title" style={{ fontSize: '1.5rem' }}>{proj.title}</h3>
                  <span className="progress-text">{proj.progress}% Complete</span>
                </div>
              </div>
              <button className="icon-btn">Update Task</button>
            </div>
            <div className="card-body" style={{ marginTop: '15px' }}>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '15px' }}>{proj.description}</p>
              
              <div className="progress-bar" style={{ marginBottom: '20px' }}>
                <div className="fill" style={{ width: `${proj.progress}%` }}></div>
              </div>

              <h4 style={{ color: 'var(--text-primary)', marginBottom: '10px' }}>Current Tasks:</h4>
              <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {proj.tasks.map((task, idx) => (
                  <li key={idx} className="list-item glass-panel" style={{ padding: '10px 15px' }}>
                    <span style={{ color: 'var(--text-secondary)' }}>{task}</span>
                    <button className="outline-btn" style={{ fontSize: '0.8rem', padding: '4px 8px' }}>Mark Done</button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>

      {/* ALL PROJECTS (SUMMARY VIEW) */}
      <div className="section-header">
        <h2>All Projects</h2>
      </div>
      <div className="grid-container">
         {allProjects.map(proj => (
           <div key={proj.id} className="dash-card glass-panel card-hover" style={{ padding: '20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '15px' }}>
                 <h3 className="item-title">{proj.title}</h3>
                 <span className={`status-badge ${proj.status === 'Active' ? 'status-green' : 'status-gray'}`}>
                    {proj.status}
                 </span>
              </div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '15px', flex: 1 }}>{proj.description}</p>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid var(--glass-border)', paddingTop: '10px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                 <span><strong>Start:</strong> {proj.startDate}</span>
                 <span><strong>End:</strong> {proj.endDate}</span>
              </div>
           </div>
         ))}
      </div>
    </div>
  );
}

export default ProjectsPage;

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/StudentHomePage.css';

function AdminProjectsPage() {
  const navigate = useNavigate();
  const [projects, setProjects] = useState([
    { id: 1, title: 'Autonomous Drone', status: 'Active' },
    { id: 2, title: 'AI Chatbot', status: 'Upcoming' },
  ]);

  return (
    <div className="dashboard-content" style={{ padding: '20px' }}>
      <button className="outline-btn" style={{ width: 'fit-content', marginBottom: '10px' }} onClick={() => navigate(-1)}>⬅️ Back</button>
      
      <div className="section-header" style={{ marginBottom: '20px' }}>
        <h2>Admin Project Management</h2>
      </div>

      <div className="grid-container" style={{ gridTemplateColumns: '1fr', gap: '40px' }}>
         
         {/* ADD PROJECT SECTION */}
         <div className="dash-card glass-panel" style={{ padding: '30px' }}>
            <h3 style={{ marginBottom: '20px' }}>Create New Project</h3>
            <div style={{ display: 'grid', gap: '15px', gridTemplateColumns: '1fr 1fr' }}>
               <input type="text" placeholder="Project Title" style={{ padding: '12px', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'var(--bg-dark-solid)', color: 'white' }} />
               <select style={{ padding: '12px', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'var(--bg-dark-solid)', color: 'white' }}>
                  <option value="Active">Active</option>
                  <option value="Upcoming">Upcoming</option>
                  <option value="Past">Past</option>
               </select>
               <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                  <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Start Date</label>
                  <input type="date" style={{ padding: '12px', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'var(--bg-dark-solid)', color: 'white' }} />
               </div>
               <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                  <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>End Date</label>
                  <input type="date" style={{ padding: '12px', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'var(--bg-dark-solid)', color: 'white' }} />
               </div>
            </div>
            <textarea placeholder="Project Description" rows="4" style={{ padding: '12px', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'var(--bg-dark-solid)', color: 'white', width: '100%', marginTop: '15px' }}></textarea>
            <button className="action-btn" style={{ marginTop: '20px', width: 'fit-content' }}>Publish Project</button>
         </div>

         {/* MANAGE TASKS SECTION */}
         <div className="dash-card glass-panel" style={{ padding: '30px' }}>
            <h3 style={{ marginBottom: '20px' }}>Add Tasks to Project</h3>
            <div className="list-container">
               {projects.map(proj => (
                 <div key={proj.id} className="list-item glass-panel" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '15px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                       <strong style={{ fontSize: '1.2rem' }}>{proj.title} <span className="status-badge status-green" style={{ marginLeft: '10px', fontSize: '0.7rem' }}>{proj.status}</span></strong>
                    </div>
                    <div style={{ display: 'flex', gap: '10px', width: '100%' }}>
                       <input type="text" placeholder="Task Description" style={{ flex: 1, padding: '10px', borderRadius: '6px', border: '1px solid var(--glass-border)', background: 'var(--bg-dark-solid)', color: 'white' }} />
                       <input type="text" placeholder="Assignee ID (Optional)" style={{ width: '200px', padding: '10px', borderRadius: '6px', border: '1px solid var(--glass-border)', background: 'var(--bg-dark-solid)', color: 'white' }} />
                       <button className="outline-btn">Add Task</button>
                    </div>
                 </div>
               ))}
            </div>
         </div>

      </div>
    </div>
  );
}

export default AdminProjectsPage;

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/StudentHomePage.css';

function ManageMembersPage() {
  const navigate = useNavigate();
  const [members, setMembers] = useState([
    { id: 1, name: 'Jeevan', role: 'Admin', status: 'Active' },
    { id: 2, name: 'Alice', role: 'Lead', status: 'Active' },
    { id: 3, name: 'Bob', role: 'Member', status: 'Inactive' },
  ]);

  return (
    <div className="dashboard-content" style={{ padding: '20px' }}>
      <button className="outline-btn" style={{ width: 'fit-content', marginBottom: '10px' }} onClick={() => navigate(-1)}>⬅️ Back</button>
      <div className="section-header">
        <h2>Manage Members</h2>
        <div className="section-actions">
           <button className="action-btn">Export Member List</button>
        </div>
      </div>
      
      <div className="list-container">
        {members.map(member => (
          <div key={member.id} className="list-item glass-panel card-hover" style={{ alignItems: 'center' }}>
            <div style={{ display: 'flex', gap: '20px', alignItems: 'center', flex: 1 }}>
               <div style={{ width: '50px', height: '50px', borderRadius: '50%', backgroundColor: 'var(--glass-highlight)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', color: 'white', fontWeight: 'bold', border: '1px solid var(--glass-border)' }}>
                  {member.name[0]}
               </div>
               <div>
                  <h3 className="item-title" style={{ fontSize: '1.2rem' }}>{member.name}</h3>
                  <div className="post-meta" style={{ margin: '5px 0 0 0' }}>
                     Role: <strong style={{ color: 'var(--accent-blue-hover)' }}>{member.role}</strong>
                  </div>
               </div>
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
               <span className={`status-badge ${member.status === 'Active' ? 'status-green' : 'status-gray'}`}>
                  {member.status}
               </span>
               <select className="outline-btn" style={{ background: 'var(--bg-dark-solid)', cursor: 'pointer' }} defaultValue={member.role}>
                  <option value="Member">Member</option>
                  <option value="Lead">Lead</option>
                  <option value="Admin">Admin</option>
               </select>
               <button className="outline-btn" style={{ borderColor: 'rgba(255, 50, 50, 0.5)', color: 'rgba(255, 100, 100, 0.9)' }}>Remove</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ManageMembersPage;

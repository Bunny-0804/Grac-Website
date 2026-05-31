import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/StudentHomePage.css';

function ApplicantsPage() {
  const navigate = useNavigate();
  const [applicants, setApplicants] = useState([
    { id: 1, name: 'Sarah Connor', email: 'sarah@example.com', major: 'Robotics', status: 'Pending' },
    { id: 2, name: 'John Doe', email: 'john@example.com', major: 'Computer Science', status: 'Reviewed' },
  ]);

  return (
    <div className="dashboard-content" style={{ padding: '20px' }}>
      <button className="outline-btn" style={{ width: 'fit-content', marginBottom: '10px' }} onClick={() => navigate(-1)}>⬅️ Back</button>
      <div className="section-header">
        <h2>Applicant Review & Selection</h2>
      </div>
      
      <div className="list-container">
        {applicants.map(app => (
          <div key={app.id} className="list-item glass-panel card-hover" style={{ alignItems: 'center' }}>
            <div style={{ display: 'flex', gap: '20px', alignItems: 'center', flex: 1 }}>
               <div style={{ width: '50px', height: '50px', borderRadius: '50%', backgroundColor: 'var(--accent-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', color: 'white', fontWeight: 'bold' }}>
                  {app.name[0]}
               </div>
               <div>
                  <h3 className="item-title" style={{ fontSize: '1.2rem' }}>{app.name}</h3>
                  <div className="post-meta" style={{ margin: '5px 0 0 0' }}>
                     {app.email} • <span style={{ color: 'var(--accent-blue-hover)' }}>{app.major}</span>
                  </div>
               </div>
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
               <span className={`status-badge ${app.status === 'Reviewed' ? 'status-green' : 'status-gray'}`}>
                  {app.status}
               </span>
               <button className="action-btn">Admit</button>
               <button className="outline-btn" style={{ borderColor: 'rgba(255, 50, 50, 0.5)', color: 'rgba(255, 100, 100, 0.9)' }}>Reject</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ApplicantsPage;

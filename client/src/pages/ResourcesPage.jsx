import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/StudentHomePage.css';

function ResourcesPage() {
  const navigate = useNavigate();
  const [resources, setResources] = useState([
    { id: 1, name: 'Raspberry Pi 4', status: 'Available', type: 'Hardware', details: '4GB RAM model, comes with power supply.' },
    { id: 2, name: 'Arduino Uno', status: 'Checked Out', type: 'Hardware', details: 'Rev 3 board. Currently with Team Alpha.' },
    { id: 3, name: 'Python Guide.pdf', status: 'Available', type: 'Document', details: 'Comprehensive guide for beginners.' },
  ]);

  // Uncomment when backend is ready
  // useEffect(() => {
  //   const fetchResources = async () => {
  //     const res = await fetch('/api/member/AvailableResources');
  //     const data = await res.json();
  //     setResources(data);
  //   };
  //   fetchResources();
  // }, []);

  return (
    <div className="dashboard-content" style={{ padding: '20px' }}>
      <button className="outline-btn" style={{ width: 'fit-content', marginBottom: '10px' }} onClick={() => navigate(-1)}>⬅️ Back</button>
      <div className="section-header">
        <h2>Club Resources & Equipment</h2>
      </div>
      
      <div className="grid-container" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>
        {resources.map(resource => (
          <div key={resource.id} className="dash-card glass-panel card-hover" style={{ justifyContent: 'space-between' }}>
            <div className="card-body">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px' }}>
                 <div className="resource-type" style={{ fontSize: '1.5rem' }}>{resource.type === 'Hardware' ? '🔧' : '📄'}</div>
                 <span className={`status-badge ${resource.status === 'Available' ? 'status-green' : 'status-gray'}`}>
                   {resource.status}
                 </span>
              </div>
              <h3 className="item-title" style={{ fontSize: '1.2rem', marginBottom: '10px' }}>{resource.name}</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{resource.details}</p>
            </div>
            
            <div style={{ marginTop: '20px', paddingTop: '15px', borderTop: '1px solid var(--glass-border)' }}>
               {resource.status === 'Available' ? (
                 <button className="action-btn" style={{ width: '100%' }}>Request Checkout</button>
               ) : (
                 <button className="outline-btn" style={{ width: '100%' }} disabled>Unavailable</button>
               )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ResourcesPage;

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/StudentHomePage.css';

function AdminResourcesPage() {
  const navigate = useNavigate();
  const [resources, setResources] = useState([
    { id: 1, name: 'Raspberry Pi 4', status: 'Checked Out', assignee: 'Alice', type: 'Hardware' },
    { id: 2, name: 'Arduino Uno', status: 'Available', type: 'Hardware' },
  ]);

  return (
    <div className="dashboard-content" style={{ padding: '20px' }}>
      <button className="outline-btn" style={{ width: 'fit-content', marginBottom: '10px' }} onClick={() => navigate(-1)}>⬅️ Back</button>
      
      <div className="section-header" style={{ marginBottom: '20px' }}>
        <h2>Admin Resource Management</h2>
      </div>

      <div className="grid-container" style={{ gridTemplateColumns: '1fr', gap: '40px' }}>
         
         {/* ADD RESOURCE SECTION */}
         <div className="dash-card glass-panel" style={{ padding: '30px' }}>
            <h3 style={{ marginBottom: '20px' }}>Add New Resource</h3>
            <div style={{ display: 'grid', gap: '15px', gridTemplateColumns: '1fr 1fr' }}>
               <input type="text" placeholder="Resource Name" style={{ padding: '12px', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'var(--bg-dark-solid)', color: 'white' }} />
               <select style={{ padding: '12px', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'var(--bg-dark-solid)', color: 'white' }}>
                  <option value="Hardware">Hardware</option>
                  <option value="Document">Document</option>
                  <option value="Software">Software</option>
               </select>
            </div>
            <textarea placeholder="Description / Specs" rows="3" style={{ padding: '12px', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'var(--bg-dark-solid)', color: 'white', width: '100%', marginTop: '15px' }}></textarea>
            <button className="action-btn" style={{ marginTop: '20px', width: 'fit-content' }}>Add Resource</button>
         </div>

         {/* ASSIGN / RETRIEVE SECTION */}
         <div className="dash-card glass-panel" style={{ padding: '30px' }}>
            <h3 style={{ marginBottom: '20px' }}>Manage Existing Resources</h3>
            <div className="list-container">
               {resources.map(res => (
                 <div key={res.id} className="list-item glass-panel" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                       <strong style={{ display: 'block', fontSize: '1.2rem' }}>{res.name}</strong>
                       <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Type: {res.type}</span>
                       {res.status === 'Checked Out' && <span style={{ display: 'block', fontSize: '0.9rem', color: 'var(--accent-blue-hover)', marginTop: '5px' }}>Currently with: {res.assignee}</span>}
                    </div>
                    <div>
                       {res.status === 'Available' ? (
                          <div style={{ display: 'flex', gap: '10px' }}>
                             <input type="text" placeholder="Member ID/Name" style={{ padding: '8px', borderRadius: '6px', border: '1px solid var(--glass-border)', background: 'var(--bg-dark-solid)', color: 'white' }} />
                             <button className="action-btn">Assign</button>
                          </div>
                       ) : (
                          <button className="outline-btn" style={{ borderColor: 'var(--accent-blue-hover)', color: 'var(--accent-blue-hover)' }}>Retrieve Resource</button>
                       )}
                    </div>
                 </div>
               ))}
            </div>
         </div>

      </div>
    </div>
  );
}

export default AdminResourcesPage;

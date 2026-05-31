import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/StudentHomePage.css';

function AdminUploadsPage() {
  const navigate = useNavigate();
  const [uploads, setUploads] = useState([
    { id: 1, uploader: 'John Doe', fileName: 'drone_schematics.pdf', taskName: 'Integrate LIDAR', submittedAt: 'May 18, 2026' },
    { id: 2, uploader: 'Jane Smith', fileName: 'chatbot_v2.zip', taskName: 'Train model on club FAQ', submittedAt: 'May 19, 2026' },
  ]);

  return (
    <div className="dashboard-content" style={{ padding: '20px' }}>
      <button className="outline-btn" style={{ width: 'fit-content', marginBottom: '10px' }} onClick={() => navigate(-1)}>⬅️ Back</button>
      
      <div className="section-header" style={{ marginBottom: '20px' }}>
        <h2>Approve Uploads</h2>
      </div>

      <div className="list-container">
         {uploads.map(upload => (
           <div key={upload.id} className="list-item glass-panel card-hover" style={{ alignItems: 'center' }}>
              <div style={{ flex: 1 }}>
                 <strong style={{ display: 'block', fontSize: '1.2rem', marginBottom: '5px' }}>{upload.fileName}</strong>
                 <div className="post-meta" style={{ margin: 0 }}>
                    Uploaded by <span style={{ color: 'var(--accent-blue-hover)' }}>{upload.uploader}</span> for task: <strong>{upload.taskName}</strong>
                 </div>
                 <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Submitted on {upload.submittedAt}</span>
              </div>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                 <button className="action-btn">Approve</button>
                 <button className="outline-btn" style={{ borderColor: 'rgba(255, 50, 50, 0.5)', color: 'rgba(255, 100, 100, 0.9)' }}>Reject</button>
                 <button className="icon-btn">View File</button>
              </div>
           </div>
         ))}
      </div>
    </div>
  );
}

export default AdminUploadsPage;

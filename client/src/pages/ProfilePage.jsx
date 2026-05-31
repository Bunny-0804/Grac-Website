import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/StudentHomePage.css'; // Reusing base styles

function ProfilePage() {
  const navigate = useNavigate();
  // Mock user state (In a real app, this comes from context/API)
  const [user, setUser] = useState({
    name: "Jeevan",
    role: "Admin", // Switch to 'Member' or 'Lead' to test conditionals
    email: "jeevan@example.com",
    status: "Active"
  });

  const [assignedProjects, setAssignedProjects] = useState([
    { id: 1, title: 'Autonomous Drone' }
  ]);

  const [assignedResources, setAssignedResources] = useState([
    { id: 1, name: 'Raspberry Pi 4', checkoutDate: 'May 10, 2026' }
  ]);

  // Uncomment and implement API calls later when backend is ready
  useEffect(() => {
    /*
    const fetchProfileData = async () => {
      try {
        // Fetch User Info (from token context usually, but if needed from API)
        // ...

        // Fetch User's Projects
        // const projRes = await fetch('/api/member/MemberProjects');
        // const projData = await projRes.json();
        // setAssignedProjects(projData);

        // Fetch User's Resources
        // const resRes = await fetch('/api/member/StudentResources');
        // const resData = await resRes.json();
        // setAssignedResources(resData);
      } catch (error) {
        console.error("Error fetching profile data:", error);
      }
    };
    fetchProfileData();
    */
  }, []);

  return (
    <div className="profile-container dashboard-content" style={{ width: '100%', maxWidth: '1000px', margin: '0 auto', paddingTop: '20px' }}>
      
      {/* --- HEADER INFO --- */}
      <div className="dash-hero glass-panel" style={{ padding: '30px', display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '25px', justifyContent: 'flex-start' }}>
        <div style={{ width: '90px', height: '90px', borderRadius: '50%', backgroundColor: 'var(--accent-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.5rem', color: 'white', boxShadow: '0 0 20px rgba(11, 132, 186, 0.4)' }}>
          {user.name[0]}
        </div>
        <div style={{ zIndex: 2 }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '5px', fontWeight: '700' }}>{user.name}</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>
            {user.email} • <strong style={{color: 'var(--accent-blue-hover)'}}>{user.role}</strong>
          </p>
          <span className="status-badge status-green" style={{ marginTop: '10px' }}>{user.status}</span>
        </div>
        <div className="hero-graphic" style={{ right: '-20px', opacity: 0.5 }}>
           <div className="pulsing-core" style={{ width: '40px', height: '40px' }}></div>
        </div>
      </div>

      {/* --- MEMBER DETAILS & HELD RESOURCES --- */}
      <section className="dashboard-section">
        <div className="section-header">
          <h2>My Assigned Projects & Resources</h2>
        </div>
        <div className="grid-container">
          
          <div className="dash-card glass-panel card-hover">
             <div className="card-header">
                <h3 className="item-title">Assigned Projects</h3>
             </div>
             <div className="card-body">
                {assignedProjects.length > 0 ? (
                  assignedProjects.map(proj => (
                    <div key={proj.id} className="list-item glass-panel" style={{ padding: '12px' }}>
                      <span className="item-title">{proj.title}</span>
                      <button className="icon-btn">View</button>
                    </div>
                  ))
                ) : (
                  <p style={{ color: 'var(--text-secondary)' }}>No projects assigned.</p>
                )}
             </div>
          </div>

          <div className="dash-card glass-panel card-hover">
             <div className="card-header">
                <h3 className="item-title">Held Resources</h3>
             </div>
             <div className="card-body">
                {assignedResources.length > 0 ? (
                  assignedResources.map(res => (
                    <div key={res.id} className="list-item glass-panel" style={{ padding: '12px', alignItems: 'flex-start', flexDirection: 'column', gap: '5px' }}>
                      <span className="item-title">{res.name}</span>
                      <span style={{fontSize: '0.8rem', color: 'var(--text-secondary)'}}>Checked out: {res.checkoutDate}</span>
                    </div>
                  ))
                ) : (
                  <p style={{ color: 'var(--text-secondary)' }}>No resources held.</p>
                )}
             </div>
          </div>

        </div>
      </section>

      {/* --- ADMIN / LEAD SPECIFIC ROLES SECTION --- */}
      {(user.role === 'Admin' || user.role === 'Lead') && (
        <section className="dashboard-section">
          <div className="section-header">
            <h2 style={{ color: 'var(--accent-blue-hover)' }}>{user.role} Control Panel</h2>
          </div>
          <div className="grid-container" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' }}>
             
             {user.role === 'Admin' && (
                 <>
                   <div className="dash-card glass-panel card-hover" style={{ alignItems: 'center', textAlign: 'center' }}>
                     <div className="item-icon" style={{ marginBottom: '15px' }}>👥</div>
                     <button className="outline-btn" style={{ width: '100%' }} onClick={() => navigate('/dashboard/members')}>Manage Members</button>
                   </div>
                   <div className="dash-card glass-panel card-hover" style={{ alignItems: 'center', textAlign: 'center' }}>
                     <div className="item-icon" style={{ marginBottom: '15px' }}>🔧</div>
                     <button className="outline-btn" style={{ width: '100%' }} onClick={() => navigate('/dashboard/admin/resources')}>Resource Management</button>
                   </div>
                   <div className="dash-card glass-panel card-hover" style={{ alignItems: 'center', textAlign: 'center' }}>
                     <div className="item-icon" style={{ marginBottom: '15px' }}>📁</div>
                     <button className="outline-btn" style={{ width: '100%' }} onClick={() => navigate('/dashboard/admin/uploads')}>Approve Uploads</button>
                   </div>
                 </>
             )}
             
             <div className="dash-card glass-panel card-hover" style={{ alignItems: 'center', textAlign: 'center' }}>
                <div className="item-icon" style={{ marginBottom: '15px' }}>📝</div>
                <button className="outline-btn" style={{ width: '100%' }} onClick={() => navigate('/dashboard/applicants')}>Review Applicants</button>
             </div>
             <div className="dash-card glass-panel card-hover" style={{ alignItems: 'center', textAlign: 'center' }}>
                <div className="item-icon" style={{ marginBottom: '15px' }}>📊</div>
                <button className="outline-btn" style={{ width: '100%' }} onClick={() => navigate('/dashboard/admin/projects')}>Manage Projects</button>
             </div>

          </div>
        </section>
      )}

    </div>
  );
}

export default ProfilePage;

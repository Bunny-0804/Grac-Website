import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/StudentHomePage.css';

function StudentHome() {
  const navigate = useNavigate();
  // State for dummy data
  const [projects, setProjects] = useState([
    { id: 1, title: 'Autonomous Drone', progress: 70, icon: '🤖' },
    { id: 2, title: 'AI Chatbot', progress: 30, icon: '🧠' },
  ]);

  const [events, setEvents] = useState([
    { id: 1, title: 'Robotics Workshop', date: 'May 20, 2026', time: '5:00 PM', location: 'Lab A' },
    { id: 2, title: 'Guest Lecture: AI Trends', date: 'May 22, 2026', time: '3:00 PM', location: 'Main Hall' },
  ]);

  const [discussions, setDiscussions] = useState([
    { id: 1, title: 'Best ML libraries for C++?', author: 'Alex', replies: 12, tags: ['ML', 'C++'] },
    { id: 2, title: 'Drone chassis 3D print specs', author: 'Jamie', replies: 4, tags: ['Hardware', '3D Printing'] },
  ]);

  const [resources, setResources] = useState([
    { id: 1, name: 'Raspberry Pi 4', status: 'Available', type: 'Hardware' },
    { id: 2, name: 'Arduino Uno', status: 'Checked Out', type: 'Hardware' },
    { id: 3, name: 'Python Guide.pdf', status: 'Available', type: 'Document' },
  ]);

  // Uncomment and implement API calls later when backend is ready
  useEffect(() => {
    /*
    const fetchDashboardData = async () => {
      try {
        // Example commented API calls:
        // const projectsRes = await fetch('/api/member/ActiveProjects');
        // const projectsData = await projectsRes.json();
        // setProjects(projectsData);
        
        // const eventsRes = await fetch('/api/member/ActiveEvents');
        // const eventsData = await eventsRes.json();
        // setEvents(eventsData);

        // const discussionsRes = await fetch('/api/member/getTopPosts');
        // const discussionsData = await discussionsRes.json();
        // setDiscussions(discussionsData);

        // const resourcesRes = await fetch('/api/member/AvailableResources');
        // const resourcesData = await resourcesRes.json();
        // setResources(resourcesData);
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
      }
    };
    fetchDashboardData();
    */
  }, []);

  return (
    <div className="student-home-container" id="home">

      {/* --- DASHBOARD HERO --- */}
      <div className="dash-hero glass-panel">
        <div className="hero-text-content">
          <h1 className="hero-greeting">Welcome back to the Lab.</h1>
          <p className="hero-subtext">The future belongs to those who build it. Here are your latest active modules and resources.</p>
        </div>
        <div className="hero-graphic">
          <div className="pulsing-core"></div>
        </div>
      </div>

      {/* --- MAIN DASHBOARD CONTENT --- */}
      <main className="dashboard-content">

        {/* --- PROJECTS & TASKS SECTION --- */}
        <section id="projects" className="dashboard-section">
          <div className="section-header">
            <h2>Active Projects & Tasks</h2>
            <div className="section-actions" style={{ display: 'flex', gap: '10px' }}>
              <button className="outline-btn" onClick={() => navigate('/dashboard/projects')}>View All</button>
              <button className="action-btn">Request Assignment</button>
            </div>
          </div>

          <div className="grid-container">
            {projects.map(proj => (
              <div key={proj.id} className="dash-card glass-panel card-hover">
                <div className="card-header">
                  <div className="item-icon">{proj.icon}</div>
                  <button className="icon-btn">Update Task</button>
                </div>
                <div className="card-body">
                  <h3 className="item-title">{proj.title}</h3>
                  <div className="progress-container">
                    <span className="progress-text">{proj.progress}% Complete</span>
                    <div className="progress-bar">
                      <div className="fill" style={{ width: `${proj.progress}%` }}></div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* --- EVENTS SECTION --- */}
        <section id="events" className="dashboard-section">
          <div className="section-header">
            <h2>Upcoming Events</h2>
            <div className="section-actions">
              <button className="outline-btn" onClick={() => navigate('/dashboard/events')}>View All Events</button>
            </div>
          </div>

          <div className="grid-container">
            {events.map(event => (
              <div key={event.id} className="dash-card glass-panel card-hover">
                <div className="card-body event-body">
                  <h3 className="item-title">{event.title}</h3>
                  <p className="event-detail">📅 {event.date} at {event.time}</p>
                  <p className="event-detail">📍 {event.location}</p>
                  <button className="outline-btn mt-auto">RSVP</button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* --- DISCUSSION BOARD SECTION --- */}
        <section id="discussions" className="dashboard-section">
          <div className="section-header">
            <h2>Discussion Board</h2>
            <div className="section-actions" style={{ display: 'flex', gap: '10px' }}>
              <button className="outline-btn" onClick={() => navigate('/dashboard/discussions')}>View Board</button>
              <button className="action-btn">New Post</button>
            </div>
          </div>

          <div className="list-container">
            {discussions.map(post => (
              <div key={post.id} className="list-item glass-panel card-hover">
                <div className="item-details">
                  <span className="item-title">{post.title}</span>
                  <div className="post-meta">
                    <span className="post-author">By {post.author}</span> •
                    <span className="post-replies">{post.replies} Replies</span>
                  </div>
                  <div className="tag-container">
                    {post.tags.map(tag => (
                      <span key={tag} className="tag">{tag}</span>
                    ))}
                  </div>
                </div>
                <button className="icon-btn">View</button>
              </div>
            ))}
          </div>
        </section>

        {/* --- RESOURCES SECTION --- */}
        <section id="resources" className="dashboard-section">
          <div className="section-header">
            <h2>Available Resources</h2>
            <div className="section-actions">
              <button className="outline-btn" onClick={() => navigate('/dashboard/resources')}>Browse All</button>
            </div>
          </div>

          <div className="grid-container resource-grid">
            {resources.map(resource => (
              <div key={resource.id} className="dash-card glass-panel card-hover">
                <div className="card-body">
                  <div className="resource-type">{resource.type === 'Hardware' ? '🔧' : '📄'} {resource.type}</div>
                  <h3 className="item-title">{resource.name}</h3>
                  <span className={`status-badge ${resource.status === 'Available' ? 'status-green' : 'status-gray'}`}>
                    {resource.status}
                  </span>
                  {resource.status === 'Available' && (
                    <button className="outline-btn mt-auto">Request Checkout</button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

      </main>
    </div>
  );
}

export default StudentHome;
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/StudentHomePage.css';

function EventsPage() {
  const navigate = useNavigate();
  const [events, setEvents] = useState([
    { id: 1, title: 'Robotics Workshop', date: 'May 20, 2026', time: '5:00 PM', location: 'Lab A', description: 'Hands-on workshop for building basic robots.' },
    { id: 2, title: 'Guest Lecture: AI Trends', date: 'May 22, 2026', time: '3:00 PM', location: 'Main Hall', description: 'Industry experts talk about the future of AI.' },
  ]);

  // Uncomment when backend is ready
  // useEffect(() => {
  //   const fetchEvents = async () => {
  //     const res = await fetch('/api/member/ActiveEvents');
  //     const data = await res.json();
  //     setEvents(data);
  //   };
  //   fetchEvents();
  // }, []);

  return (
    <div className="dashboard-content" style={{ padding: '20px' }}>
      <button className="outline-btn" style={{ width: 'fit-content', marginBottom: '10px' }} onClick={() => navigate(-1)}>⬅️ Back</button>
      <div className="section-header">
        <h2>Upcoming Events & Tasks</h2>
      </div>
      
      <div className="grid-container" style={{ gridTemplateColumns: '1fr' }}>
        {events.map(event => (
          <div key={event.id} className="dash-card glass-panel">
             <div className="card-header" style={{ borderBottom: '1px solid var(--glass-border)', paddingBottom: '15px' }}>
                <h3 className="item-title" style={{ fontSize: '1.5rem' }}>{event.title}</h3>
                <span className="status-badge status-green">Upcoming</span>
             </div>
             <div className="card-body" style={{ marginTop: '15px' }}>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '15px' }}>{event.description}</p>
                <div style={{ display: 'flex', gap: '20px', color: 'var(--text-secondary)', marginBottom: '20px' }}>
                   <span>📅 {event.date}</span>
                   <span>⏰ {event.time}</span>
                   <span>📍 {event.location}</span>
                </div>
                <div style={{ display: 'flex', gap: '15px' }}>
                   <button className="action-btn">RSVP</button>
                   <button className="outline-btn">View Event Tasks</button>
                </div>
             </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default EventsPage;

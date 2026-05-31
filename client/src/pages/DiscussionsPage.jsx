import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/StudentHomePage.css';

function DiscussionsPage() {
  const navigate = useNavigate();
  const [discussions, setDiscussions] = useState([
    { id: 1, title: 'Best ML libraries for C++?', author: 'Alex', replies: 2, tags: ['ML', 'C++'], content: 'I am starting a new project and wanted to know what the best libraries are.' },
    { id: 2, title: 'Drone chassis 3D print specs', author: 'Jamie', replies: 0, tags: ['Hardware', '3D Printing'], content: 'Does anyone have the exact specs for the drone chassis we used last semester?' },
  ]);

  const [activeThread, setActiveThread] = useState(null);
  const [isCreatingPost, setIsCreatingPost] = useState(false);

  // Example comments
  const comments = [
    { id: 1, author: 'Sam', text: 'You should check out mlpack!' },
    { id: 2, author: 'Taylor', text: 'TensorFlow C++ API is also good, but harder to setup.' }
  ];

  if (activeThread) {
    return (
      <div className="dashboard-content" style={{ padding: '20px' }}>
        <button className="outline-btn" style={{ width: 'fit-content', marginBottom: '20px' }} onClick={() => setActiveThread(null)}>⬅️ Back to Board</button>
        
        <div className="dash-card glass-panel" style={{ padding: '30px' }}>
           <h2 style={{ fontSize: '2rem', marginBottom: '10px' }}>{activeThread.title}</h2>
           <div className="post-meta" style={{ marginBottom: '20px' }}>
              <span className="post-author">By {activeThread.author}</span>
              <div className="tag-container" style={{ marginTop: '10px' }}>
                {activeThread.tags.map(tag => (
                  <span key={tag} className="tag">{tag}</span>
                ))}
              </div>
           </div>
           <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', lineHeight: 1.6, paddingBottom: '30px', borderBottom: '1px solid var(--glass-border)' }}>
             {activeThread.content}
           </p>

           <h3 style={{ marginTop: '30px', marginBottom: '20px' }}>Replies</h3>
           <div className="list-container">
             {activeThread.replies > 0 ? comments.map(c => (
               <div key={c.id} className="list-item glass-panel" style={{ flexDirection: 'column', alignItems: 'flex-start', padding: '15px' }}>
                 <strong className="post-author" style={{ marginBottom: '5px' }}>{c.author}</strong>
                 <p style={{ color: 'var(--text-secondary)' }}>{c.text}</p>
               </div>
             )) : <p style={{ color: 'var(--text-secondary)' }}>No replies yet.</p>}
           </div>

           <div style={{ marginTop: '30px', display: 'flex', gap: '15px' }}>
             <input type="text" placeholder="Write a reply..." style={{ flex: 1, padding: '10px', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'var(--bg-dark-solid)', color: 'white' }} />
             <button className="action-btn">Reply</button>
           </div>
        </div>
      </div>
    );
  }

  if (isCreatingPost) {
    return (
      <div className="dashboard-content" style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
        <button className="outline-btn" style={{ width: 'fit-content', marginBottom: '20px' }} onClick={() => setIsCreatingPost(false)}>⬅️ Cancel</button>
        <div className="dash-card glass-panel" style={{ padding: '30px' }}>
          <h2 style={{ marginBottom: '20px' }}>Create New Post</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <input type="text" placeholder="Post Title" style={{ padding: '12px', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'var(--bg-dark-solid)', color: 'white' }} />
            <input type="text" placeholder="Tags (comma separated)" style={{ padding: '12px', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'var(--bg-dark-solid)', color: 'white' }} />
            <textarea placeholder="Write your post content here..." rows="6" style={{ padding: '12px', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'var(--bg-dark-solid)', color: 'white', resize: 'vertical' }}></textarea>
            <button className="action-btn" style={{ alignSelf: 'flex-end', marginTop: '10px' }} onClick={() => setIsCreatingPost(false)}>Publish Post</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-content" style={{ padding: '20px' }}>
      <button className="outline-btn" style={{ width: 'fit-content', marginBottom: '10px' }} onClick={() => navigate(-1)}>⬅️ Back</button>
      <div className="section-header">
        <h2>Discussion Board</h2>
        <div className="section-actions">
          <button className="action-btn" onClick={() => setIsCreatingPost(true)}>Create New Post</button>
        </div>
      </div>
      
      <div className="list-container">
        {discussions.map(post => (
          <div key={post.id} className="list-item glass-panel card-hover" style={{ padding: '25px', cursor: 'pointer' }} onClick={() => setActiveThread(post)}>
            <div className="item-details" style={{ width: '100%' }}>
              <h3 className="item-title" style={{ fontSize: '1.3rem', marginBottom: '10px' }}>{post.title}</h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '15px' }}>{post.content}</p>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div className="post-meta" style={{ margin: 0 }}>
                  <span className="post-author">By {post.author}</span> • 
                  <span className="post-replies" style={{ marginLeft: '5px' }}>{post.replies} Replies</span>
                </div>
                <div className="tag-container">
                  {post.tags.map(tag => (
                    <span key={tag} className="tag">{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default DiscussionsPage;

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/LoginPage.css'; // Reusing the login glass styling for consistency
import AnimatedBackground from '../components/AnimatedBackground.jsx';

function ApplyPage() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        applicant_name: '',
        applicant_roll_no: '',
        applicant_email: '',
        domain: '',
        application_url: '',
        password: ''
    });

    const handleChange = (e) => {
        setFormData({...formData, [e.target.name]: e.target.value});
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        // Placeholder for API call
        // const response = await fetch('/apply', { method: 'POST', body: JSON.stringify(formData) });
        console.log("Submitting Application:", formData);
        alert("Application submitted successfully!");
        navigate('/login');
    };

    return (
        <>
        <AnimatedBackground variant="sharp" />
        <div className="login-page-container" style={{ alignItems: 'flex-start', paddingTop: '5vh' }}>
            {/* Extended Glass Box for Application */}
            <div className="glass-login-box" style={{ maxWidth: '500px', padding: '40px' }}>
                <h2 className="login-title">Join The Club</h2>
                <p className="login-subtitle">Fill out the details below to apply.</p>

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                    <div className="input-wrapper" style={{ marginBottom: '0' }}>
                        <input type="text" name="applicant_name" placeholder="Full Name" className="liquid-glass-input" required onChange={handleChange} />
                    </div>
                    <div className="input-wrapper" style={{ marginBottom: '0' }}>
                        <input type="text" name="applicant_roll_no" placeholder="Roll No." className="liquid-glass-input" required onChange={handleChange} />
                    </div>
                    <div className="input-wrapper" style={{ marginBottom: '0' }}>
                        <input type="email" name="applicant_email" placeholder="Email Address" className="liquid-glass-input" required onChange={handleChange} />
                    </div>
                    <div className="input-wrapper" style={{ marginBottom: '0' }}>
                        <input type="text" name="domain" placeholder="Domain (e.g. AI, Web, Robotics)" className="liquid-glass-input" required onChange={handleChange} />
                    </div>
                    <div className="input-wrapper" style={{ marginBottom: '0' }}>
                        <input type="url" name="application_url" placeholder="Portfolio/GitHub URL" className="liquid-glass-input" required onChange={handleChange} />
                    </div>
                    <div className="input-wrapper" style={{ marginBottom: '20px' }}>
                        <input type="password" name="password" placeholder="Create a Password" className="liquid-glass-input" required onChange={handleChange} />
                    </div>

                    <button type="submit" className="blue-pill-btn">
                        Submit Application
                    </button>
                    
                    <button type="button" className="blue-pill-btn" style={{ background: 'transparent', border: '1px solid var(--accent-blue)', color: 'var(--text-primary)' }} onClick={() => navigate('/')}>
                        Back to Home
                    </button>
                </form>
            </div>
        </div>
        </>
    );
}

export default ApplyPage;

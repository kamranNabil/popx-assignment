import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/landing.css';

const Landing = ({ children }) => {
    const navigate = useNavigate();

    const handleCreateAccount = () => {
        navigate('/account');
    };

    const handleLogin = () => {
        navigate('/login');
    };

    if (children) {
        return (
            <div className="container">
                <div className="card">{children}</div>
            </div>
        );
    }

    return (
        <div className="container">
            <div className="card">
                <h1>Welcome to PopX</h1>
                <div className="button-container">
                    <button className="btn" onClick={handleCreateAccount}>Create Account</button>
                    <button className="btn" onClick={handleLogin}>Login</button>
                </div>
            </div>
        </div>
    );
};

export default Landing;
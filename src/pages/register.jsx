import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/register.css';

const Register = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        username: '',
        phone: '',
        email: '',
        password: '',
        companyname: '',
        isAgency: ''
    });
    const [passwordError, setPasswordError] = useState('');

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });

        if (name === 'password') {
            validatePassword(value);
        }
    };

    const validatePassword = (password) => {
        const hasMinLength = password.length >= 8;
        const hasSpecialChar = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password);

        if (password.length === 0) {
            setPasswordError('');
        } else if (!hasMinLength) {
            setPasswordError('Password must be at least 8 characters');
        } else if (!hasSpecialChar) {
            setPasswordError('Password must contain at least 1 special character (!@#$%^&*)');
        } else {
            setPasswordError('');
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Validate all fields
        if (!formData.password) {
            setPasswordError('Password is required');
            return;
        }

        const hasMinLength = formData.password.length >= 8;
        const hasSpecialChar = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(formData.password);

        if (!hasMinLength) {
            setPasswordError('Password must be at least 8 characters');
            return;
        }

        if (!hasSpecialChar) {
            setPasswordError('Password must contain at least 1 special character');
            return;
        }

        setPasswordError('');
        console.log('Registration submitted:', formData);
        navigate('/account');
    };
    return (
        <div className="register-container">
            <div className="register-card">
                <div className="card-head">
                    <h2>Create your</h2>
                    <h2>PopX account</h2>
                </div>
                <form onSubmit={handleSubmit}>
                    <input
                        type="text"
                        name="username"
                        placeholder="Username *"
                        value={formData.username}
                        onChange={handleChange}
                        required
                    />
                    <input
                        type="number"
                        name="phone"
                        placeholder="Phone Number *"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                    />
                    <input
                        type="email"
                        name="email"
                        placeholder="Email address *"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />
                    <input
                        type="password"
                        name="password"
                        placeholder="Password *"
                        value={formData.password}
                        onChange={handleChange}
                        required
                    />
                    {passwordError && <p className="error-message">{passwordError}</p>}
                    <input
                        type="text"
                        name="companyname"
                        placeholder="Company Name *"
                        value={formData.companyname}
                        onChange={handleChange}
                        required
                    />
                    <div className="radio-group">
                        <label className="radio-label">Are you an Agency?*</label>
                        <div className="radio-options">
                            <label className="radio-item">
                                <input
                                    type="radio"
                                    name="isAgency"
                                    value="yes"
                                    onChange={handleChange}
                                />
                                <span>Yes</span>
                            </label>
                            <label className="radio-item">
                                <input
                                    type="radio"
                                    name="isAgency"
                                    value="no"
                                    onChange={handleChange}
                                />
                                <span>No</span>
                            </label>
                        </div>
                    </div>
                    <button type="submit" className="register-btn">Register</button>
                </form>
                <p className="login-link">
                    Already have an account? <a href="#" onClick={() => navigate('/login')}>Login here</a>
                </p>
            </div>
        </div>
    );
};

export default Register;

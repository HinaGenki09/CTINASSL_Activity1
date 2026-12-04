
import { useState } from 'react';

function Auth({ onLoginSuccess }) {
    const [isRegister, setIsRegister] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [message, setMessage] = useState('');

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        course: '',
        section: ''
    });

    const handleChange = (event) => {
        setFormData({
            ...formData,
            [event.target.name]: event.target.value
        });
    };

   
const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage('');

    if (!formData.email || !formData.password) {
        setMessage('Please enter your email and password.');
        return;
    }

    if (isRegister) {
        if (!formData.name || !formData.course || !formData.section) {
            setMessage('Please complete all fields.');
            return;
        }

        if (formData.password.length < 8) {
            setMessage('Password must be at least 8 characters.');
            return;
        }
    }

    try {
        const endpoint = isRegister ? 'register' : 'login';

        const response = await fetch(
            `http://localhost:8000/api/users/${endpoint}`,
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(
                    isRegister
                        ? formData
                        : {
                            email: formData.email,
                            password: formData.password
                        }
                )
            }
        );

        const data = await response.json();

        if (!response.ok) {
            setMessage(data.message || 'Something went wrong.');
            return;
        }

       localStorage.setItem('token', data.token);
localStorage.setItem('user', JSON.stringify(data.user));

onLoginSuccess(data.user);

    } catch (error) {
        setMessage('Unable to connect to the server.');
    }
};

    return (
        <div className="auth-page">
            <div className="auth-card">
                <div className="auth-logo">
                    <span className="auth-logo-icon">⚗</span>
                    <h2>Chem<span>AR</span></h2>
                </div>

                <p className="auth-subtitle">
                    Explore Chemistry Beyond the Classroom.
                </p>

                <h1>{isRegister ? 'Create an Account' : 'Welcome Back!'}</h1>

                <p className="auth-description">
                    {isRegister
                        ? 'Register to start exploring chemistry.'
                        : 'Log in to continue exploring ChemAR.'}
                </p>

                <form onSubmit={handleSubmit} className="auth-form">

                    {isRegister && (
                        <>
                            <div className="auth-form-group">
                                <label>Full Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    placeholder="Enter your full name"
                                    value={formData.name}
                                    onChange={handleChange}
                                />
                            </div>
                        </>
                    )}

                    <div className="auth-form-group">
                        <label>Email Address</label>
                        <input
                            type="email"
                            name="email"
                            placeholder="Enter your email"
                            value={formData.email}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="auth-form-group">
                        <label>Password</label>
                        <div className="password-input">
                            <input
                                type={showPassword ? 'text' : 'password'}
                                name="password"
                                placeholder="Enter your password"
                                value={formData.password}
                                onChange={handleChange}
                            />

                            <button
                                type="button"
                                className="password-toggle"
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? 'Hide' : 'Show'}
                            </button>
                        </div>
                    </div>

                    {isRegister && (
                        <>
                            <div className="auth-form-group">
                                <label>Course</label>
                                <input
                                    type="text"
                                    name="course"
                                    placeholder="e.g. BSIT"
                                    value={formData.course}
                                    onChange={handleChange}
                                />
                            </div>

                            <div className="auth-form-group">
                                <label>Section</label>
                                <input
                                    type="text"
                                    name="section"
                                    placeholder="e.g. 2A"
                                    value={formData.section}
                                    onChange={handleChange}
                                />
                            </div>
                        </>
                    )}

                    {message && (
                        <p className="auth-message">{message}</p>
                    )}

                    <button type="submit" className="auth-submit">
                        {isRegister ? 'Create Account' : 'Log In'}
                    </button>
                </form>

                <p className="auth-switch">
                    {isRegister
                        ? 'Already have an account?'
                        : "Don't have an account?"}

                    <button
                        type="button"
                        onClick={() => {
                            setIsRegister(!isRegister);
                            setMessage('');
                        }}
                    >
                        {isRegister ? 'Log In' : 'Register'}
                    </button>
                </p>

                <p className="auth-footer">
                    © 2026 ChemAR. All rights reserved.
                </p>
            </div>
        </div>
    );
}

export default Auth;

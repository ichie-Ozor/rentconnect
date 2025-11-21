import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { postApi } from '../../util/helper';
import { toast } from 'react-toastify';
import { motion } from 'framer-motion';

const DashboardHeader = () => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [showLoginModal, setShowLoginModal] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [formData, setFormData] = useState({
        phone: '',
        password: ''
    });
    const [errors, setErrors] = useState({});
    
    const navigate = useNavigate();

    // Check authentication status on component mount
    useEffect(() => {
        const token = localStorage.getItem('myToken');
        setIsAuthenticated(!!token);
    }, []);

    const handleLogout = async () => {
        try {
            // Call logout API endpoint
            const response = await fetch('http://localhost:8000/auth/logout', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${localStorage.getItem('myToken')}`
                }
            });

            if (response.ok) {
                // Clear tokens from localStorage
                localStorage.removeItem('myToken');
                localStorage.removeItem('refreshToken');
                setIsAuthenticated(false);
                toast.success('Logged out successfully');
            } else {
                // Even if backend logout fails, clear local tokens
                localStorage.removeItem('myToken');
                localStorage.removeItem('refreshToken');
                setIsAuthenticated(false);
                toast.warning('Logged out locally');
            }
        } catch (error) {
            console.error('Logout error:', error);
            // Clear local tokens even if there's a network error
            localStorage.removeItem('myToken');
            localStorage.removeItem('refreshToken');
            setIsAuthenticated(false);
            toast.warning('Logged out locally');
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const validateForm = () => {
        const newErrors = {};

        if (!formData.phone.trim()) {
            newErrors.phone = 'Phone number is required';
        }

        if (!formData.password.trim()) {
            newErrors.password = 'Password is required';
        } else if (formData.password.length < 6) {
            newErrors.password = 'Password must be at least 6 characters';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        
        if (!validateForm()) return;

        setIsLoading(true);

        try {
            const response = await fetch('http://localhost:8000/auth/signin', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    phone: formData.phone, // Using phone instead of email
                    password: formData.password
                })
            });

            const data = await response.json();

            if (response.ok) {
                // Store tokens
                localStorage.setItem('myToken', data.assessToken);
                if (data.refreshToken) {
                    localStorage.setItem('refreshToken', data.refreshToken);
                }

                setIsAuthenticated(true);
                setShowLoginModal(false);
                toast.success(data.message || 'Login successful!');
                
                // Navigate based on user role
                if (data.role) {
                    navigate(`/${data.role.toLowerCase()}`);
                } else {
                    // Default to home if role is not provided
                    navigate('/home');
                }
            } else {
                toast.error(data.message || 'Login failed. Please try again.');
            }
        } catch (error) {
            console.error('Login error:', error);
            toast.error('An error occurred during login. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleLoginClick = () => {
        setIsAuthenticated(false);
        setShowLoginModal(true);
    };

    return (
        <>
            <header className="bg-white shadow-md py-4 px-6">
                <div className="flex justify-between items-center">
                    <div className="text-xl font-bold text-gray-800">
                        RentKonnet Dashboard
                    </div>
                    
                    <div>
                        {isAuthenticated ? (
                            <button
                                onClick={handleLogout}
                                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md transition-colors"
                            >
                                Logout
                            </button>
                        ) : (
                            <button
                                onClick={handleLoginClick}
                                className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md transition-colors"
                            >
                                Login
                            </button>
                        )}
                    </div>
                </div>
            </header>

            {/* Login Modal */}
            {showLoginModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-[9999]">
                    <motion.div
                        initial={{ scale: 0.5, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.3 }}
                        className="bg-white w-[400px] p-6 rounded-xl shadow-xl"
                    >
                        <h2 className="text-2xl font-bold mb-4 text-center">Login</h2>

                        <form onSubmit={handleLogin} className="space-y-3">
                            <div>
                                <input
                                    type="text"
                                    placeholder="Phone Number"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    className="w-full p-2 border rounded"
                                />
                                {errors.phone && (
                                    <p className="text-red-500 text-xs mt-1">{errors.phone}</p>
                                )}
                            </div>

                            <div>
                                <input
                                    type="password"
                                    placeholder="Password"
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    className="w-full p-2 border rounded"
                                />
                                {errors.password && (
                                    <p className="text-red-500 text-xs mt-1">{errors.password}</p>
                                )}
                            </div>

                            <button
                                type="submit"
                                disabled={isLoading}
                                className={`w-full text-white p-2 rounded mt-4 ${
                                    isLoading 
                                        ? 'bg-gray-400 cursor-not-allowed' 
                                        : 'bg-blue-500 hover:bg-blue-600'
                                }`}
                            >
                                {isLoading ? 'Logging in...' : 'Login'}
                            </button>
                        </form>

                        <button
                            className="mt-4 w-full text-gray-700 underline"
                            onClick={() => setShowLoginModal(false)}
                        >
                            Close
                        </button>
                    </motion.div>
                </div>
            )}
        </>
    );
};

export default DashboardHeader;
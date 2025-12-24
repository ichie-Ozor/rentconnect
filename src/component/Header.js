import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useUser } from '../util/Context';
import icon from '../assets/logo-2.png';
import { toast } from 'react-toastify';
import { postApi } from '../util/helper';

function Header() {
    const [scrolled, setScrolled] = useState(false);
    const [openModal, setOpenModal] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const navigate = useNavigate();

    const { user, login, logout } = useUser();
    console.log(user, "userrrrrrr")
    // Check if user is authenticated based on user data
    const isAuthenticated = user && user.isAuthenticated;

    // Modal form state
    const [formData, setFormData] = useState({ phone: "", password: "" });
    const [errors, setErrors] = useState({});
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        if (error || success) {
            const timer = setTimeout(() => {
                setError('');
                setSuccess('');
            }, 3000);
            return () => clearTimeout(timer);
        }
    }, [error, success]);

    // Validate fields
    const validate = () => {
        const newErrors = {};

        // Phone: allow 10+ digits (e.g., +1234567890)
        const phoneRegex = /^\+?\d{10,15}$/;
        if (!formData.phone) {
            newErrors.phone = "Phone number is required";
        } else if (!phoneRegex.test(formData.phone.replace(/\s+/g, ''))) {
            newErrors.phone = "Invalid phone number (10–15 digits, optional +)";
        }

        if (!formData.password) {
            newErrors.password = "Password is required";
        } else if (formData.password.length < 6) {
            newErrors.password = "Password must be at least 6 characters";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });

        // Clear error on change (UX improvement)
        if (errors[name]) {
            setErrors((prev) => ({ ...prev, [name]: "" }));
        }
    };

    const handleLogin = (e) => {
        console.log("here")
        e.preventDefault();

        if (!validate()) return;

        setIsLoading(true);
        console.log(formData, "data to backend")

        postApi(
            "/auth/signin",
            formData,
            (res) => {
                const { user, assessToken, refreshToken } = res.data;
                console.log(user, "user response")
                login(user, assessToken);
                localStorage.setItem("refreshToken", refreshToken);

                setSuccess("Logged in successfully!");
                setOpenModal(false);
                setFormData({ phone: "", password: "" });

                setIsLoading(false);
                navigate("/dashboard");
            },
            (err) => {
                console.error(err);
                toast.error("Invalid login credentials");
                setIsLoading(false);
            }
        );
    };

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll, { passive: true });

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToSection = (id) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        } else {
            navigate('/home');
        }
    };

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleLogout = () => {
        postApi(
            "/auth/logout",
            {},
            () => {
                logout();
                navigate("/home");
                toast.success("Logged out successfully");
            },
            (err) => {
                console.error('Logout API error:', err);
                logout();
                navigate("/home");
            }
        );
    };

    const handleCloseModal = () => {
        setOpenModal(false);
        setErrors({});
        setFormData({ phone: "", password: "" });
    };

    if (success) {
        setTimeout(() => setSuccess(''), 3000);
    }

    if (error) {
        setTimeout(() => setError(''), 3000);
    }

    return (
        <header
            className={`fixed top-0 left-0 right-0 h-[17vh] w-full transition-all duration-500 ease-in-out z-50
        ${scrolled ? 'bg-white/80 backdrop-blur-sm shadow-md' : 'bg-transparent'}`}
        >
            <div className="grid col-span-2 sm:flex justify-between items-center h-full px-4 sm:px-6 text-sm sm:text-base">
                {error && (
                    <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
                        {error}
                    </div>
                )}
                {success && (
                    <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">
                        {success}
                    </div>
                )}

                {/* Logo */}
                <img
                    src={icon}
                    alt="Company Logo"
                    className="h-12 sm:h-16 cursor-pointer col-span-1"
                    onClick={scrollToTop}
                />

                {/* Nav Links */}
                <nav className="hidden sm:flex flex-wrap justify-center gap-1 sm:gap-4 font-semibold">
                    {[
                        { text: "Home", action: scrollToTop },
                        { text: "Menu", action: () => scrollToSection('menu') },
                        { text: "About", action: () => scrollToSection('about') },
                        { text: "Contact Us", action: () => scrollToSection('contact') },
                    ].map(({ text, action }) => (
                        <NavItem key={text} text={text} scrolled={scrolled} onClick={action} />
                    ))}
                </nav>

                {/* Auth Button */}
                {/* {isAuthenticated ? (
                    <>
                        <button
                            onClick={() => navigate('/dashboard',)}
                        >
                            Dashboard
                        </button>
                        <button
                            onClick={handleLogout}
                            className={`px-4 py-2 rounded font-bold transition-colors col-span-1
              ${scrolled
                                    ? 'text-gray-800 hover:bg-gray-200'
                                    : 'text-white hover:bg-white/20'}`}
                        >
                            Logout
                        </button>
                    </>
                ) : (
                    <button
                        onClick={() => setOpenModal(true)}
                        className={`px-4 py-2 rounded font-bold transition-colors col-span-1
              ${scrolled
                                ? 'text-gray-800 hover:bg-gray-200'
                                : 'text-white hover:bg-white/20'}`}
                    >
                        Login
                    </button>
                )} */}
                {isAuthenticated ? (
                    <div className="flex items-center gap-0">   {/* no space between buttons */}
                        <button
                            onClick={() => navigate('/dashboard')}
                            className={`px-4 py-2 rounded-l-lg font-bold border-r
                ${scrolled ? 'text-gray-800 bg-gray-200' : 'text-white bg-white/20'}
            `}
                        >
                            Dashboard
                        </button>

                        <button
                            onClick={handleLogout}
                            className={`px-4 py-2 rounded-r-lg font-bold
                ${scrolled ? 'text-gray-800 bg-gray-200 hover:bg-gray-300' : 'text-white bg-white/20 hover:bg-white/30'}
            `}
                        >
                            Logout
                        </button>
                    </div>
                ) : (
                    <button
                        onClick={() => setOpenModal(true)}
                        className={`px-4 py-2 rounded-lg font-bold transition-colors
            ${scrolled ? 'text-gray-800 hover:bg-gray-200' : 'text-white hover:bg-white/20'}
        `}
                    >
                        Login
                    </button>
                )}

                <nav className="col-span-2 sm:hidden  flex-wrap justify-center gap-1 sm:gap-4 font-semibold">
                    {[
                        { text: "Home", action: scrollToTop },
                        { text: "Menu", action: () => scrollToSection('menu') },
                        { text: "About", action: () => scrollToSection('about') },
                        { text: "Contact Us", action: () => scrollToSection('contact') },
                    ].map(({ text, action }) => (
                        <NavItem key={text} text={text} scrolled={scrolled} onClick={action} />
                    ))}
                </nav>
            </div>

            {/* LOGIN MODAL */}
            {openModal && (
                <div
                    className="fixed inset-0 bg-black bg-opacity-60 z-[9999] flex items-center justify-center p-4 h-screen"
                    onClick={handleCloseModal}
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="login-modal-title"
                >
                    <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.8, opacity: 0 }}
                        transition={{ type: "spring", damping: 20 }}
                        className="bg-lime-900/70 backdrop-blur-sm rounded-xl w-full max-w-md p-6 border-2 border-purple-700 shadow-2xl"
                        onClick={(e) => e.stopPropagation()} // Prevent closing on inner click
                    >
                        <div className="flex justify-between items-center mb-4">
                            <h2 id="login-modal-title" className="text-2xl font-bold text-center text-white">
                                Login
                            </h2>
                            <button
                                onClick={handleCloseModal}
                                className="text-gray-300 hover:text-white text-2xl font-bold"
                                aria-label="Close modal"
                            >
                                &times;
                            </button>
                        </div>

                        <form onSubmit={handleLogin} className="space-y-4">
                            <InputField
                                label="Phone Number"
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                error={errors.phone}
                                placeholder="+1234567890"
                            />

                            <InputField
                                label="Password"
                                type="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                error={errors.password}
                                placeholder="••••••••"
                            />

                            <div className="text-right">
                                <button
                                    type="button"
                                    className="text-sm text-amber-300 hover:underline"
                                    onClick={() => alert("Forgot password flow not implemented yet")}
                                >
                                    Forgot Password?
                                </button>
                            </div>

                            <div className="flex gap-3 pt-2">
                                <button
                                    type="submit"
                                    disabled={isLoading}
                                    className="flex-1 bg-lime-700 hover:bg-lime-600 text-white py-2.5 font-bold rounded-lg transition disabled:opacity-70"
                                >
                                    {isLoading ? "Logging in..." : "Login"}
                                </button>
                                <button
                                    type="button"
                                    onClick={handleCloseModal}
                                    className="flex-1 bg-gray-600 hover:bg-gray-500 text-white py-2.5 font-bold rounded-lg"
                                >
                                    Cancel
                                </button>
                            </div>

                            <p className="text-center text-sm text-gray-300 mt-4">
                                Don’t have an account?{" "}
                                <button
                                    type="button"
                                    className="text-amber-400 hover:underline"
                                    onClick={() => {
                                        handleCloseModal();
                                        navigate('/signup');
                                    }}
                                >
                                    Sign up
                                </button>
                            </p>
                        </form>
                    </motion.div>
                </div>
            )}
        </header>
    );
}

// Reusable Components
function NavItem({ text, scrolled, onClick }) {
    return (
        <button
            onClick={onClick}
            className={`px-3 py-2 rounded-lg font-medium transition-all duration-300
        ${scrolled
                    ? 'text-gray-800 hover:bg-gray-200 hover:text-gray-900'
                    : 'text-neutral-300 hover:bg-white/20 hover:text-white'}
        focus:outline-none focus:ring-2 focus:ring-purple-500`}
            aria-label={text}
        >
            {text}
        </button>
    );
}

function InputField({ label, name, value, onChange, error, type = "text", placeholder = "" }) {
    return (
        <div>
            <label htmlFor={name} className="block text-amber-500 font-bold mb-1">
                {label}
            </label>
            <input
                id={name}
                type={type}
                name={name}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                className={`w-full p-3 rounded-lg border transition
          ${error
                        ? 'border-red-500 bg-red-50/10'
                        : 'border-gray-600 bg-gray-800/30 text-white'}
          focus:outline-none focus:ring-2 focus:ring-amber-500`}
            />
            {error && <p className="text-red-400 text-xs mt-1 ml-1">{error}</p>}
        </div>
    );
}

export default Header;
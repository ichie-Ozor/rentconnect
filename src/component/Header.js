// import React, { useEffect, useState } from 'react'
// import { useNavigate } from 'react-router-dom'
// import icon from '../assets/logo-2.png'
// import { toast } from 'react-toastify'

// function Header() {
//     const [scrolled, setScrolled] = useState(false)
//     const [openModal, setOpenModal] = useState(false)
//     const [isAuthenticated, setIsAuthenticated] = useState(false)
//     const navigate = useNavigate()

//     useEffect(() => {
//         const handleScroll = () => {
//             if (window.scrollY > 20) {
//                 setScrolled(true)
//             } else {
//                 setScrolled(false)
//             }
//         }

//         // Check authentication status on mount
//         const token = localStorage.getItem('myToken');
//         setIsAuthenticated(!!token);

//         window.addEventListener('scroll', handleScroll, { passive: true })

//         return () => window.removeEventListener('scroll', handleScroll)
//     }, [])

//     const scrollToSection = (sectionId) => {
//         const element = document.getElementById(sectionId)
//         if (element) {
//             element.scrollIntoView({ behavior: 'smooth' })
//         } else {
//             // If element not found, navigate to home and let it handle scrolling
//             navigate('/home')
//         }
//     }

//     const scrollToTop = () => {
//         window.scrollTo({
//             top: 0,
//             behavior: 'smooth'
//         });
//     }

//     const handleLogout = async () => {
//         try {
//             // Call logout API endpoint
//             const response = await fetch('http://localhost:8000/auth/logout', {
//                 method: 'POST',
//                 headers: {
//                     'Content-Type': 'application/json',
//                     'Authorization': `Bearer ${localStorage.getItem('myToken')}`
//                 }
//             });

//             if (response.ok) {
//                 // Clear tokens from localStorage
//                 localStorage.removeItem('myToken');
//                 localStorage.removeItem('refreshToken');
//                 setIsAuthenticated(false);
//                 toast.success('Logged out successfully');
//                 navigate('/home');
//             } else {
//                 // Even if backend logout fails, clear local tokens
//                 localStorage.removeItem('myToken');
//                 localStorage.removeItem('refreshToken');
//                 setIsAuthenticated(false);
//                 toast.warning('Logged out locally');
//                 navigate('/home');
//             }
//         } catch (error) {
//             console.error('Logout error:', error);
//             // Clear local tokens even if there's a network error
//             localStorage.removeItem('myToken');
//             localStorage.removeItem('refreshToken');
//             setIsAuthenticated(false);
//             toast.warning('Logged out locally');
//             navigate('/home');
//         }
//     };



//     return (
//         <div className={`fixed top-0 left-0 right-0 h-[17vh] w-full transition-all duration-500 ease-in-out z-20 ${scrolled
//             ? 'bg-white/80 backdrop-blur-sm'
//             : 'bg-transparent'
//             }`}>
//             <div className='flex space-x-2 sm:space-x-4 text-white font-bold justify-between items-center mr-2 sm:mr-5 h-full text-sm sm:text-lg'>
//                 <img src={icon} alt='logo' className='h-fit w-[120px]' />
//                 <div className='flex'>
//                     <div
//                         onClick={scrollToTop}
//                         className={`cursor-pointer m-2 px-3 py-2 rounded hover:scale-110 transition duration-300 ease-in-out ${scrolled
//                             ? 'text-gray-800 hover:bg-gray-200/50'
//                             : 'text-neutral-400 hover:bg-white/20'
//                             }`}
//                     >
//                         Home
//                     </div>
//                     <div
//                         onClick={() => scrollToSection('menu')}
//                         className={`cursor-pointer m-2 px-3 py-2 rounded hover:scale-110 transition duration-300 ease-in-out ${scrolled
//                             ? 'text-gray-800 hover:bg-gray-200/50'
//                             : 'text-neutral-400 hover:bg-white/20'
//                             }`}
//                     >
//                         Menu
//                     </div>
//                     <div
//                         onClick={() => scrollToSection('about')}
//                         className={`cursor-pointer m-2 px-3 py-2 rounded hover:scale-110 transition duration-300 ease-in-out ${scrolled
//                             ? 'text-gray-800 hover:bg-gray-200/50'
//                             : 'text-neutral-400 hover:bg-white/20'
//                             }`}
//                     >
//                         About
//                     </div>
//                     <div
//                         onClick={() => scrollToSection('contact')}
//                         className={`cursor-pointer m-2 px-3 py-2 rounded hover:scale-110 transition duration-300 ease-in-out relative ${scrolled
//                             ? 'text-gray-800 hover:bg-gray-200/50'
//                             : 'text-neutral-400 hover:bg-white/20'
//                             }`}
//                     >
//                         Contact Us
//                     </div>

//                 </div>
//             </div>

//             {isAuthenticated ? (
//                 <div
//                     className={`cursor-pointer m-2 px-3 py-2 rounded hover:scale-110 transition duration-300 ease-in-out relative
//         ${scrolled ? "text-gray-800 hover:bg-gray-200/50" : "text-neutral-400 hover:bg-white/20"}`}
//                     onClick={handleLogout}
//                 >
//                     Logout
//                 </div>
//             ) : (
//                 <div
//                     className={`cursor-pointer m-2 px-3 py-2 rounded hover:scale-110 transition duration-300 ease-in-out relative
//         ${scrolled ? "text-gray-800 hover:bg-gray-200/50" : "text-neutral-400 hover:bg-white/20"}`}
//                     onClick={() => setOpenModal(true)}
//                 >
//                     Login
//                 </div>
//             )}

//             {openModal && (
//                 <div className="grid justify-center items-center w-full h-screen bg-black bg-opacity-50 inset-0 z-[9999]">
//                     <motion.div
//                         initial={{ scale: 0.5, opacity: 0 }}
//                         animate={{ scale: 1, opacity: 1 }}
//                         transition={{ duration: 0.3 }}
//                         className="bg-lime-900/50 rounded-[10px] w-[50vh] max-w-[90vw] p-6 border-2 border-purple-800 shadow-2xl shadow-blue-700"
//                     >
//                         <h2 className="text-2xl font-bold mb-4 text-center text-white">
//                             Login
//                         </h2>

//                         <form className="grid items-center space-y-4" onSubmit={handleLogin}>

//                             {/* PHONE NUMBER */}
//                             <div>
//                                 <label htmlFor="phone" className="block text-amber-500 font-bold mb-1">
//                                     Phone Number
//                                 </label>
//                                 <input
//                                     type="text"
//                                     id="phone"
//                                     name="phone"
//                                     value={formData.phone}
//                                     onChange={handleChange}
//                                     className="w-full p-2 h-8 rounded-[10px] border border-gray-300"
//                                 />
//                                 {errors.phone && (
//                                     <p className="text-red-500 text-xs mt-1">{errors.phone}</p>
//                                 )}
//                             </div>

//                             {/* PASSWORD */}
//                             <div>
//                                 <label htmlFor="password" className="block text-amber-500 font-bold mb-1">
//                                     Password
//                                 </label>
//                                 <input
//                                     type="password"
//                                     id="password"
//                                     name="password"
//                                     value={formData.password}
//                                     onChange={handleChange}
//                                     className="w-full p-2 h-8 rounded-[10px] border border-gray-300"
//                                 />
//                                 {errors.password && (
//                                     <p className="text-red-500 text-xs mt-1">{errors.password}</p>
//                                 )}
//                             </div>

//                             {/* BUTTONS */}
//                             <div className="flex space-x-3">
//                                 <button
//                                     type="submit"
//                                     disabled={isLoading}
//                                     className="flex-1 bg-lime-800 text-white py-2 font-bold rounded-[10px] hover:bg-lime-700 transition-colors"
//                                 >
//                                     {isLoading ? "Logging in..." : "Login"}
//                                 </button>

//                                 <button
//                                     type="button"
//                                     onClick={() => setOpenModal(false)}
//                                     className="flex-1 bg-gray-500 text-white py-2 font-bold rounded-[10px] hover:bg-gray-600 transition-colors"
//                                 >
//                                     Close
//                                 </button>
//                             </div>
//                         </form>
//                     </motion.div>
//                 </div>
//             )}

//         </div>
//     )
// }

// export default Header

//  <div>
//                          {isAuthenticated ?
//                             (<div
//                                 className={`cursor-pointer m-2 px-3 py-2 rounded hover:scale-110 transition duration-300 ease-in-out relative ${scrolled
//                                     ? 'text-gray-800 hover:bg-gray-200/50'
//                                     : 'text-neutral-400 hover:bg-white/20'
//                                     }`}
//                                     onClick={handleLogout}
//                             >Logout</div>) :
//                             (<div
//                                 className={`cursor-pointer m-2 px-3 py-2 rounded hover:scale-110 transition duration-300 ease-in-out relative ${scrolled
//                                     ? 'text-gray-800 hover:bg-gray-200/50'
//                                     : 'text-neutral-400 hover:bg-white/20'
//                                     }`}
//                                 onClick={() => setOpenModal(true)}
//                             >
//                                 Login</div>)}
//                     </div> 

// {openModal &&
//                 <div className='grid justify-center items-start w-full h-screen bg-transparent backdrop-blur-sm inset-0'>
//                     <div className='grid justify-center bg-lime-900/50 rounded-[10px] w-[50vh] h-[40vh] border-2 border-purple-800 shadow-2xl shadow-blue-700 p-4'>
//                         <form className='grid items-center' onSubmit={onLoginHandler}>
//                             <div>
//                                 <label for="phone" className='text-amber-500 font-bold'>Phone</label>
//                                 <input
//                                     className='w-full focus:bg-none h-8 rounded-[10px]'
//                                 />
//                             </div>
//                             <div>
//                                 <label for="password" className='text-amber-500 font-bold'>Password</label>
//                                 <input
//                                     className='w-full focus:bg-none h-8 rounded-[10px]'
//                                 />
//                             </div>
//                             <button className='w-full bg-lime-800 text-white py-1 font-bold rounded-[10px]'>Submit</button>
//                         </form>
//                     </div>
//                 </div>
//             } 

// import React, { useEffect, useState } from 'react'
// import { useNavigate } from 'react-router-dom'
// import { motion } from 'framer-motion'
// import icon from '../assets/logo-2.png'
// import { toast } from 'react-toastify'

// function Header() {
//     const [scrolled, setScrolled] = useState(false)
//     const [openModal, setOpenModal] = useState(false)
//     const [isAuthenticated, setIsAuthenticated] = useState(false)
//     const navigate = useNavigate()

//     // Modal form state (you should have these in parent or context)
//     const [formData, setFormData] = useState({ phone: "", password: "" })
//     const [error, setError] = useState(false)
//     const [success, setSuccess] = useState(false)
//     const [isLoading, setIsLoading] = useState(false)

//     // Handle login input changes
//     const handleChange = (e) => {
//         setFormData({ ...formData, [e.target.name]: e.target.value })
//     }

//     // Login handler (dummy — replace with your real logic)
//     const handleLogin = async (e) => {
//         e.preventDefault()
//         console.log("Logging in...")
//     }

//     useEffect(() => {
//         const handleScroll = () => setScrolled(window.scrollY > 20)
//         window.addEventListener('scroll', handleScroll, { passive: true })

//         // Check authentication
//         const token = localStorage.getItem('myToken')
//         setIsAuthenticated(!!token)

//         return () => window.removeEventListener('scroll', handleScroll)
//     }, [])

//     const scrollToSection = (id) => {
//         const element = document.getElementById(id)
//         if (element) element.scrollIntoView({ behavior: 'smooth' })
//         else navigate('/home')
//     }

//     const scrollToTop = () => {
//         window.scrollTo({ top: 0, behavior: 'smooth' })
//     }

//     const handleLogout = async () => {
//         try {
//             const response = await fetch('http://localhost:8000/auth/logout', {
//                 method: 'POST',
//                 headers: {
//                     'Content-Type': 'application/json',
//                     'Authorization': `Bearer ${localStorage.getItem('myToken')}`
//                 }
//             })
//             console.log(response, "logout response")
//             // Clear tokens anyway
//             localStorage.removeItem('myToken')
//             localStorage.removeItem('refreshToken')

//             setIsAuthenticated(false)
//             toast.success('Logged out successfully')
//             navigate('/home')
//         } catch (error) {
//             console.error(error)
//             alert('Logged out locally')
//         }
//     }

//     if (success) {
//         setTimeout(() => setSuccess(''), 3000);
//     }

//     if (error) {
//         setTimeout(() => setError(''), 3000);
//     }

//     return (
//         <div
//             className={`fixed top-0 left-0 right-0 h-[17vh] w-full transition-all duration-500 ease-in-out z-20 ${scrolled ? 'bg-white/80 backdrop-blur-sm' : 'bg-transparent'
//                 }`}
//         >
//             <div className="flex justify-between items-center mr-5 h-full px-4 text-sm sm:text-lg">

//                 {/* Logo */}
//                 <img src={icon} alt="logo" className="h-fit w-[120px]" />

//                 {/* NAV LINKS */}
//                 <div className="flex space-x-2 sm:space-x-4 font-bold">
//                     <NavItem text="Home" scrolled={scrolled} onClick={scrollToTop} />
//                     <NavItem text="Menu" scrolled={scrolled} onClick={() => scrollToSection('menu')} />
//                     <NavItem text="About" scrolled={scrolled} onClick={() => scrollToSection('about')} />
//                     <NavItem text="Contact Us" scrolled={scrolled} onClick={() => scrollToSection('contact')} />
//                 </div>

//                 {/* AUTH BUTTON */}
//                 {isAuthenticated ? (
//                     <NavItem text="Logout" scrolled={scrolled} onClick={handleLogout} />
//                 ) : (
//                     <NavItem text="Login" scrolled={scrolled} onClick={() => setOpenModal(true)} />
//                 )}
//             </div>
//             {error && (
//                 <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
//                     {error}
//                 </div>
//             )}
//             {success && (
//                 <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">
//                     {success}
//                 </div>
//             )}

//             {/* LOGIN MODAL */}
//             {openModal && (
//                 <div className="fixed top-0 left-0 w-full h-screen bg-black bg-opacity-50 z-[9999] grid place-items-center">

//                     <motion.div
//                         initial={{ scale: 0.5, opacity: 0 }}
//                         animate={{ scale: 1, opacity: 1 }}
//                         transition={{ duration: 0.3 }}
//                         className="bg-lime-900/50 rounded-[10px] w-[50vh] max-w-[90vw] p-6 border-2 border-purple-800 shadow-2xl shadow-blue-700"
//                     >
//                         <h2 className="text-2xl font-bold mb-4 text-center text-white">Login</h2>

//                         <form className="grid space-y-4" onSubmit={handleLogin}>

//                             {/* PHONE */}
//                             <InputField
//                                 label="Phone Number"
//                                 name="phone"
//                                 value={formData.phone}
//                                 onChange={handleChange}
//                                 error={errors.phone}
//                             />

//                             {/* PASSWORD */}
//                             <InputField
//                                 label="Password"
//                                 type="password"
//                                 name="password"
//                                 value={formData.password}
//                                 onChange={handleChange}
//                                 error={errors.password}
//                             />

//                             {/* BUTTONS */}
//                             <div className="flex space-x-3">
//                                 <button
//                                     type="submit"
//                                     disabled={isLoading}
//                                     className="flex-1 bg-lime-800 text-white py-2 font-bold rounded-[10px] hover:bg-lime-700"
//                                 >
//                                     {isLoading ? "Logging in..." : "Login"}
//                                 </button>

//                                 <button
//                                     type="button"
//                                     onClick={() => setOpenModal(false)}
//                                     className="flex-1 bg-gray-500 text-white py-2 font-bold rounded-[10px] hover:bg-gray-600"
//                                 >
//                                     Close
//                                 </button>
//                             </div>

//                         </form>
//                     </motion.div>
//                 </div>
//             )}
//         </div>
//     )
// }

// export default Header

// /* ---------- Reusable Components ---------- */

// function NavItem({ text, scrolled, onClick }) {
//     return (
//         <div
//             onClick={onClick}
//             className={`cursor-pointer m-2 px-3 py-2 rounded hover:scale-110 transition duration-300 ease-in-out
//             ${scrolled ? 'text-gray-800 hover:bg-gray-200/50' : 'text-neutral-400 hover:bg-white/20'}`}
//         >
//             {text}
//         </div>
//     )
// }

// function InputField({ label, name, value, onChange, error, type = "text" }) {
//     return (
//         <div>
//             <label className="block text-amber-500 font-bold mb-1">{label}</label>
//             <input
//                 type={type}
//                 name={name}
//                 value={value}
//                 onChange={onChange}
//                 className="w-full p-2 h-8 rounded-[10px] border border-gray-300"
//             />
//             {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
//         </div>
//     )
// }

import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import icon from '../assets/logo-2.png';
import { toast } from 'react-toastify';

function Header() {
    const [scrolled, setScrolled] = useState(false);
    const [openModal, setOpenModal] = useState(false);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const navigate = useNavigate();

    // Modal form state
    const [formData, setFormData] = useState({ phone: "", password: "" });
    const [errors, setErrors] = useState({}); // 👈 ADDED: track field errors
    const [isLoading, setIsLoading] = useState(false);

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

    const handleLogin = async (e) => {
        e.preventDefault();

        if (!validate()) return;

        setIsLoading(true);
        try {
            // TODO: Replace with real API call
            const response = await fetch('http://localhost:8000/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            const data = await response.json();

            if (!response.ok) {
                toast.error(data.message || "Login failed");
                return;
            }

            // Save tokens
            localStorage.setItem('myToken', data.token);
            if (data.refreshToken) {
                localStorage.setItem('refreshToken', data.refreshToken);
            }

            setIsAuthenticated(true);
            setOpenModal(false);
            setFormData({ phone: "", password: "" });
            toast.success("Logged in successfully!");
        } catch (err) {
            console.error(err);
            toast.error("Network error. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll, { passive: true });

        // Check auth on mount
        const token = localStorage.getItem('myToken');
        setIsAuthenticated(!!token);

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToSection = (id) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        } else {
            navigate('/home'); // fallback
        }
    };

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleLogout = async () => {
        try {
            const token = localStorage.getItem('myToken');
            if (token) {
                await fetch('http://localhost:8000/auth/logout', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`,
                    },
                });
            }
        } catch (error) {
            console.warn("Logout API failed — clearing tokens locally", error);
        } finally {
            // Always clear tokens
            localStorage.removeItem('myToken');
            localStorage.removeItem('refreshToken');
            setIsAuthenticated(false);
            toast.success('Logged out successfully');
            navigate('/home');
        }
    };

    const handleCloseModal = () => {
        setOpenModal(false);
        setErrors({});
        setFormData({ phone: "", password: "" });
    };

    return (
        <header
            className={`fixed top-0 left-0 right-0 h-[17vh] w-full transition-all duration-500 ease-in-out z-50 
        ${scrolled ? 'bg-white/80 backdrop-blur-sm shadow-md' : 'bg-transparent'}`}
        >
            <div className="grid col-span-2 sm:flex justify-between items-center h-full px-4 sm:px-6 text-sm sm:text-base">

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
                {isAuthenticated ? (
                    <button
                        onClick={handleLogout}
                        className={`px-4 py-2 rounded font-bold transition-colors col-span-1
              ${scrolled
                                ? 'text-gray-800 hover:bg-gray-200'
                                : 'text-white hover:bg-white/20'}`}
                    >
                        Logout
                    </button>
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
                    className="fixed inset-0 bg-black bg-opacity-60 z-[9999] flex items-center justify-center p-4"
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
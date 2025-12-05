import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { postApi } from '../../util/helper';
import icon from '../../assets/logo-2.png'
import { useUser } from '../../util/Context';
import Landlord from './Landlord';
import Tenant from './Tenant';
// import { motion } from 'framer-motion';


const DashboardHeader = () => {
    const [scrolled, setScrolled] = useState(false);
    const { user, logout } = useUser()

    console.log(user, "User from login:");
    // Only log user info in development mode or when user changes to prevent infinite logs
    // useEffect(() => {
    //     console.log(user, "User from login:");
    // }, [user]);

    const navigate = useNavigate();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll, { passive: true });

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleLogout = async () => {
        try {
            // Try to call the logout API
            await postApi(
                '/auth/logout',
                {},
                () => {
                    // API call succeeded, call context logout
                    logout();
                    navigate('/home');
                },
                (err) => {
                    console.error('Logout API error:', err);
                    // Even if API fails, still clear local state
                    logout();
                    navigate('/home');
                }
            );
        } catch (error) {
            console.error('Logout error:', error);
            // Clear auth state even if API fails
            logout();
            navigate('/home');
        }
    };

    return (
        <div>
            <header
                className={`fixed top-0 left-0 px-2 py-4 right-0 h-[17vh] w-full transition-all duration-500 ease-in-out z-50
        ${scrolled ? 'bg-white/80 backdrop-blur-sm shadow-md' : 'bg-transparent'}`}
            >
                <div className="sm:flex justify-between items-center">
                    <div className="text-xl font-bold text-gray-800">
                        <img src={icon} alt='' className='w-16 sm:w-[100%]' />
                    </div>
                    <div className='font-bold text-[12px] sm:text-2xl '>
                        Welcome {user?.name || user.user.name}, the{" "}
                        {user?.role &&
                            user?.role.charAt(0).toUpperCase() +
                            user?.role.slice(1).toLowerCase()}!
                    </div>
                    <div className='font-bold'>
                        <button
                            onClick={() => navigate('/')}
                            className='bg-green-800/50 rounded p-2 w-fit'
                        >

                            Back To Home</button>
                        <button
                            onClick={handleLogout}
                            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded transition-colors"
                        >
                            Logout
                        </button>
                    </div>
                </div>
            </header>

            {user?.role === "landlord" && <Landlord />}
            {/* {user?.role === "agent" && <Agent />} */}
            {user?.role === "tenant" && <Tenant />}
            {/* {user?.role === "property" && <Property />} */}

        </div>
    );
};

export default DashboardHeader;
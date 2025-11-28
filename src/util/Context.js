// import React, { createContext, useState, useContext, useEffect } from 'react';

// // Initial user state
// const initialState = {
//     id: null,
//     name: '',
//     email: '',
//     phone: '',
//     role: '',
//     token: '',
//     isVerified: false,
//     isAuthenticated: false
// };

// const UserContext = createContext();

// export const UserProvider = ({ children }) => {
//     const [user, setUser] = useState(initialState);

//     // Load user from localStorage on initial render
//     useEffect(() => {
//         const token = localStorage.getItem('myToken');
//         if (token) {
//             // Token is just a string; we need to fetch user info separately
//             // Since we can't extract user info from the token directly
//             // We'll set a basic authenticated state and let components fetch user details as needed
//             // Or we can fetch the user data from an API endpoint
//             fetch(`${process.env.REACT_APP_API_URL || 'http://localhost:8000'}/auth/user`, {
//                 headers: {
//                     'Authorization': `Bearer ${token}`
//                 }
//             })
//             .then(response => {
//                 if (response.ok) {
//                     return response.json();
//                 }
//                 throw new Error('Failed to fetch user data');
//             })
//             .then(userData => {
//                 setUser({
//                     ...userData,
//                     token: token,
//                     isAuthenticated: true
//                 });
//             })
//             .catch(error => {
//                 console.error('Failed to load user data from API:', error);
//                 // Set a minimal user state with just the token to indicate authenticated state
//                 setUser({
//                     ...initialState,
//                     token: token,
//                     isAuthenticated: true
//                 });
//             });
//         }
//     }, []);

//     // Login function - saves user details to context and localStorage
//     const login = (userData, token) => {
//         const userWithAuth = {
//             ...userData,
//             token: token || '',
//             isAuthenticated: true,
//             isVerified: userData.role || ""
//         };

//         setUser(userWithAuth);
//         localStorage.setItem('myToken', token);
//     };

//     // Logout function - clears user details from context and localStorage
//     const logout = () => {
//         setUser(initialState);
//         localStorage.removeItem('myToken');
//         localStorage.removeItem('refreshToken');
//     };

//     const value = {
//         user,
//         login,
//         logout
//     };

//     return (
//         <UserContext.Provider value={value}>
//             {children}
//         </UserContext.Provider>
//     );
// };

// export const useUser = () => {
//     const context = useContext(UserContext);
//     if (!context) {
//         throw new Error('useUser must be used within a UserProvider');
//     }
//     return context;
// };

import React, { createContext, useState, useContext, useEffect } from 'react';

const initialState = {
    id: null,
    name: '',
    email: '',
    phone: '',
    role: '',
    token: '',
    isVerified: false,
    isAuthenticated: false
};

const UserContext = createContext();

export const UserProvider = ({ children }) => {
    const [user, setUser] = useState(initialState);

    useEffect(() => {
        const token = localStorage.getItem('myToken');
        if (!token) return;

        fetch(`${process.env.REACT_APP_API_URL || 'http://localhost:8000'}/auth/user`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        })
            .then(res => res.ok ? res.json() : Promise.reject("Failed"))
            .then(userData => {
                setUser({
                    ...userData,
                    token,
                    isAuthenticated: true
                });
            })
            .catch(() => {
                // Token exists but user data failed — keep token but no user info
                setUser(prev => ({
                    ...prev,
                    token,
                    isAuthenticated: true
                }));
            });
    }, []);

    // FIXED login
    const login = (userData, token) => {
        console.log(userData, "login context")
        setUser({
            ...userData,
            token: token,
            isAuthenticated: true,
            isVerified: userData && Object.keys(userData).length > 0 ? true : false

        });

        localStorage.setItem('myToken', token);
    };

    const logout = () => {
        setUser(initialState);
        localStorage.removeItem('myToken');
        localStorage.removeItem('refreshToken');
    };

    return (
        <UserContext.Provider value={{ user, login, logout }}>
            {children}
        </UserContext.Provider>
    );
};

export const useUser = () => useContext(UserContext);

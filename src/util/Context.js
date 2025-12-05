// import React, { createContext, useState, useContext, useEffect } from 'react';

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

//     useEffect(() => {
//         const token = localStorage.getItem('myToken');
//         if (!token) return;

//         fetch(`${process.env.REACT_APP_API_URL || 'http://localhost:8000'}/auth/user`, {
//             headers: {
//                 'Authorization': `Bearer ${token}`
//             }
//         })
//             // .then(res => res.ok ? res.json() : Promise.reject("Failed"))
//             .then(res => console.log(res, "response"))
//             .then(userData => {
//                 setUser({
//                     ...userData,
//                     token,
//                     isAuthenticated: true
//                 });
//             })
//             .catch(() => {
//                 // Token exists but user data failed — keep token but no user info
//                 setUser(prev => ({
//                     ...prev,
//                     token,
//                     isAuthenticated: true
//                 }));
//             });
//     }, []);

//     // FIXED login
//     const login = (userData, token) => {
//         console.log(userData, "login context")
//         setUser({
//             ...userData,
//             token: token,
//             isAuthenticated: true,
//             isVerified: userData && Object.keys(userData).length > 0 ? true : false

//         });

//         localStorage.setItem('myToken', token);
//     };

//     const logout = () => {
//         setUser(initialState);
//         localStorage.removeItem('myToken');
//         localStorage.removeItem('refreshToken');
//     };

//     return (
//         <UserContext.Provider value={{ user, login, logout }}>
//             {children}
//         </UserContext.Provider>
//     );
// };

// export const useUser = () => useContext(UserContext);
/////////////////////////////////////////////////////////////////////
import React, { createContext, useState, useContext, useEffect } from 'react';
import { getApi } from './helper';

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
    // Load user from localStorage if available
    const [user, setUser] = useState(() => {
        const savedUser = localStorage.getItem("userData");
        if (!savedUser) return initialState;
        try {
            return JSON.parse(savedUser);
        } catch (error) {
            console.error('Error parsing user data from localStorage:', error);
            return initialState;
        }
    });
    console.log(user, "user context")

    // Fetch user info only if token exists but user is not loaded yet
    useEffect(() => {
        const fetchUserData = async () => {
            const savedUser = localStorage.getItem("userData");
            if (!savedUser) return;

            try {
                const userData = JSON.parse(savedUser);
                if (!userData.token) return;

                // Use getApi helper function to fetch user data with authorization header
                getApi(
                    '/auth/user',
                    (response) => {
                        const fetchedUserData = response.data;
                        const updatedUser = {
                            ...fetchedUserData,
                            token: userData.token,
                            isAuthenticated: true,
                            isVerified: true
                        };
                        console.log(updatedUser, "update userrrrrrrrr", fetchedUserData)
                        setUser(fetchedUserData.user);
                        localStorage.setItem("userData", JSON.stringify(updatedUser));
                    },
                    (error) => {
                        console.error('Error fetching user data:', error);

                        if (error?.response?.status === 401 || error?.response?.status === 403) {
                            logout();
                            return;
                        }

                        const fallbackUser = {
                            ...initialState,
                            token: userData.token,
                            isAuthenticated: false
                        };
                        setUser(fallbackUser);
                        localStorage.setItem("userData", JSON.stringify(fallbackUser));
                    },

                    () => {
                        console.log('Empty response from fetch user data');

                        const fallbackUser = {
                            ...initialState,
                            token: userData.token,
                            isAuthenticated: false
                        };
                        setUser(fallbackUser);
                        localStorage.setItem("userData", JSON.stringify(fallbackUser));
                    },

                    { 'Authorization': `Bearer ${userData.token}` }
                );
            } catch (error) {
                console.error('Error fetching user data:', error);
                // Keep existing user data if fetch fails
            }
        };

        fetchUserData();
    }, []); // Only run once on mount

    // FIXED login (stores full data)
    const login = (userData, token) => {
        const loggedUser = {
            ...userData,
            token,
            isAuthenticated: true,
            isVerified: true
        };

        setUser(loggedUser);
        localStorage.setItem("userData", JSON.stringify(loggedUser));
    };

    const logout = () => {
        setUser(initialState);
        localStorage.removeItem('myToken');
        localStorage.removeItem('userData');
        localStorage.removeItem('refreshToken');
    };

    return (
        <UserContext.Provider value={{ user, login, logout }}>
            {children}
        </UserContext.Provider>
    );
};

export const useUser = () => useContext(UserContext);

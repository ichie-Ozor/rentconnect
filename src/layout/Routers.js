import React, { lazy, Suspense } from 'react';
import {
    createBrowserRouter,
    RouterProvider,
    Navigate,
    redirect
} from 'react-router-dom';
import PageLoader from '../component/loader/PageLoader';
import ErrorBoundary from './ErrorBoundary';
import HomeLayout from './HomeLayout';
import Signin from '../component/Signin';
import { URL } from '../util/helper';
import DashboardHeader from '../component/Dashboard/DashboardHeader';

const Home = lazy(() => import('../component/Home'));

// Function to refresh token
const refreshAuthToken = async () => {
    const refreshToken = localStorage.getItem('refreshToken');

    if (!refreshToken) {
        return false;
    }

    try {
        const response = await fetch(`${URL}/auth/refresh`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ refreshToken })
        });

        if (response.ok) {
            const data = await response.json();
            localStorage.setItem('myToken', data.accessToken);
            return true;
        } else {
            // If refresh fails, remove tokens and return false
            localStorage.removeItem('myToken');
            localStorage.removeItem('refreshToken');
            return false;
        }
    } catch (error) {
        console.error('Token refresh failed:', error);
        localStorage.removeItem('myToken');
        localStorage.removeItem('refreshToken');
        return false;
    }
};

const checkAuth = async () => {
    // const token = localStorage.getItem('myToken');
    const userDataString = localStorage.getItem('userData');

    if (!userDataString) {
        return false;
    }

    try {
        const userData = JSON.parse(userDataString);
        const token = userData.token;

        if (!token) {
            return false;
        }
        console.log(token, "token")
        try {
            const response = await fetch(`${URL}/auth/verifyToken`, {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            console.log(response, "response", URL)
            // If token is expired, try to refresh it
            if (response.status === 401 || response.status === 403) {
                const refreshed = await refreshAuthToken();
                if (refreshed) {
                    // Retry the verification with the new token
                    const newToken = localStorage.getItem('myToken');
                    const retryResponse = await fetch(`${URL}/auth/verifyToken`, {
                        headers: { 'Authorization': `Bearer ${newToken}` }
                    });
                    console.log(newToken, "token", response, "response", retryResponse)
                    return retryResponse.ok;
                }
                return false;
            }

            return response.ok;
        } catch {
            return false;
        }
    } catch (error) {
        console.error('Error parsing user data:', error);
        return false;
    }
};

const protectedLoader = async () => {
    const isAuthenticated = await checkAuth();
    console.log(isAuthenticated, "authenticated")
    if (!isAuthenticated) {
        console.log("object router proted loader")
        throw redirect('/home');
    }
    console.log(isAuthenticated, "protected loaded")
    return null;
};

const router = createBrowserRouter([
    {
        path: '/',
        element: <Navigate to="/home" replace />
    },

    {
        path: '/home',
        element: <HomeLayout />,
        errorElement: <ErrorBoundary />,
        children: [
            {
                index: true,
                element: <Home />
            },
            {
                path: '*',
                element: <Navigate to='/home' replace />
            }
        ]
    },

    {
        path: '/signin',
        element: <Signin />,
        errorElement: <ErrorBoundary />
    },

    {
        path: '/dashboard',
        element: <DashboardHeader />,
        loader: protectedLoader,
        errorElement: <ErrorBoundary />
    }
]);


const AppRouters = () => {
    return (
        <Suspense fallback={<PageLoader />}>
            <RouterProvider router={router} />
        </Suspense>
    );
};

export default AppRouters;
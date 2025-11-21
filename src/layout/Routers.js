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

// Lazy-loaded components
const Home = lazy(() => import('../component/Home'));
// const Dashboard = lazy(() => import('../component/Dashboard'));
const Agent = lazy(() => import('../component/Dashboard/Agent'))
const Landlord = lazy(() => import('../component/Dashboard/Landlord'))
const Tenant = lazy(() => import('../component/Dashboard/Tenant'))
const Property = lazy(() => import('../component/Dashboard/Property'))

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
    const token = localStorage.getItem('myToken');
    if (!token) {
        return false;
    }

    try {
        const response = await fetch(`${URL}/auth/verifyToken`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });

        // If token is expired, try to refresh it
        if (response.status === 401 || response.status === 403) {
            const refreshed = await refreshAuthToken();
            if (refreshed) {
                // Retry the verification with the new token
                const newToken = localStorage.getItem('myToken');
                const retryResponse = await fetch(`${URL}/auth/verifyToken`, {
                    headers: { 'Authorization': `Bearer ${newToken}` }
                });
                return retryResponse.ok;
            }
            return false;
        }

        return response.ok;
    } catch {
        return false;
    }
};

const protectedLoader = async () => {
    const isAuthenticated = await checkAuth();
    if (!isAuthenticated) {
        console.log("object router proted loader")
        return redirect('/home');
    }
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
        path: 'agent',
        element: <Agent />,
        loader: protectedLoader
    },
    {
        path: 'tenant',
        element: <Tenant />,
        loader: protectedLoader
    },
    {
        path: 'landlord',
        element: <Landlord />,
        loader: protectedLoader
    },
    {
        path: 'property',
        element: <Property />,
        loader: protectedLoader
    },
    {
        path: '*',
        element: <Navigate to='/home' replace />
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
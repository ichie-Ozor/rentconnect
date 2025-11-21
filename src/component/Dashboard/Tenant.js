import React from 'react';
import DashboardHeader from './DashboardHeader';

function Tenant() {
    return (
        <div className="min-h-screen bg-gray-50">
            <DashboardHeader />
            <div className="container mx-auto py-8 px-4">
                <h1 className="text-3xl font-bold text-gray-800 mb-6">Tenant Dashboard</h1>
                <div className="bg-white rounded-lg shadow p-6">
                    <p className="text-gray-600">Welcome to your tenant dashboard. Here you can view your rental agreements and properties.</p>
                </div>
            </div>
        </div>
    )
}

export default Tenant

import React from 'react';
import DashboardHeader from './DashboardHeader';

function Property() {
    return (
        <div className="min-h-screen bg-gray-50">
            <DashboardHeader />
            <div className="container mx-auto py-8 px-4">
                <h1 className="text-3xl font-bold text-gray-800 mb-6">Property Dashboard</h1>
                <div className="bg-white rounded-lg shadow p-6">
                    <p className="text-gray-600">Welcome to the property dashboard. Here you can manage all rental properties.</p>
                </div>
            </div>
        </div>
    )
}

export default Property

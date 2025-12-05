import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getApi } from '../../util/helper';
import { useUser } from '../../util/Context';

function Display() {
    const { user } = useUser();
    const [properties, setProperties] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    console.log(user, "user in displauy pae")

    const fetchUserProperties = useCallback(() => {
        setLoading(true);

        getApi(
            `/property/user?userId=${user.id}`,
            (response) => {
                console.log(response, "response")
                setProperties(response.data.properties || []);
                setLoading(false);
            },
            (error) => {
                console.error("Error fetching properties:", error);
                setError("Failed to fetch properties");
                setLoading(false);
            },
            () => {
                setLoading(false);
            }
        );
    }, []);

    useEffect(() => {
        if (user?.id) {
            fetchUserProperties();
        }
    }, [user, fetchUserProperties]);


    if (loading) {
        return (
            <div className="flex justify-center items-center h-screen">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex justify-center items-center h-screen">
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
                    <strong className="font-bold">Error! </strong>
                    <span className="block sm:inline">{error}</span>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
            <div className="max-w-7xl mx-auto">
                <motion.h1
                    className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-8"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    Your Properties
                </motion.h1>

                {properties.length === 0 ? (
                    <motion.div
                        className="text-center py-12"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                    >
                        <div className="text-5xl text-gray-400 mb-4">🏠</div>
                        <h3 className="text-xl font-medium text-gray-700">No properties found</h3>
                        <p className="text-gray-500 mt-2">You haven't added any properties yet.</p>
                    </motion.div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <AnimatePresence>
                            {properties.map((property, index) => (
                                <motion.div
                                    key={property._id || index}
                                    className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200"
                                    initial={{ opacity: 0, y: 50 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.8 }}
                                    transition={{
                                        duration: 0.5,
                                        delay: index * 0.1,
                                        type: "spring",
                                        stiffness: 100
                                    }}
                                    whileHover={{ y: -10, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" }}
                                >
                                    <div className="relative">
                                        {property.uploadedUrl && property.uploadedUrl.length > 0 ? (
                                            <div className="h-48 overflow-hidden">
                                                <img
                                                    src={property.uploadedUrl[0]?.url || '/placeholder-image.jpg'}
                                                    alt={property.name || 'Property'}
                                                    className="w-full h-full object-cover"
                                                />
                                            </div>
                                        ) : property.uploadedVideoUrl && property.uploadedVideoUrl.length > 0 ? (
                                            <div className="h-48 overflow-hidden">
                                                {property.uploadedVideoUrl.slice(0, 1).map((video, idx) => (
                                                    <div key={idx} className="bg-gray-100 rounded-lg overflow-hidden">
                                                        <video
                                                            src={video.url}
                                                            controls
                                                            className="w-full h-auto rounded-lg"
                                                            onError={(e) => {
                                                                e.target.style.display = 'none';
                                                                e.target.nextSibling.style.display = 'block';
                                                            }}
                                                        />
                                                        <div className="p-2 text-center text-gray-500 hidden">
                                                            <div className="flex flex-col items-center">
                                                                <span className="text-xl mb-1">📹</span>
                                                                <div>Video unavailable</div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        ) : (
                                            <div className="h-48 bg-gray-200 flex items-center justify-center">
                                                <div className="text-gray-400 text-4xl">🖼️</div>
                                            </div>
                                        )}
                                        <div className="absolute top-4 right-4 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                                            {property.numberOfRooms} {property.numberOfRooms === 1 ? 'Room' : 'Rooms'}
                                        </div>
                                    </div>

                                    <div className="p-6">
                                        <div className="flex justify-between items-start">
                                            <div>
                                                <h3 className="text-xl font-bold text-gray-800 mb-1">
                                                    {property.name || 'Property'}
                                                </h3>
                                                <div className="flex items-center text-gray-600 text-sm mb-3">
                                                    <span className="mr-1">👤</span>
                                                    <span>{property.userDetail?.name || user?.name}</span>
                                                </div>
                                            </div>
                                            <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full font-medium">
                                                {property.rentType === 'yearly' ? 'Yearly' : 'Monthly'}
                                            </span>
                                        </div>

                                        <div className="flex items-center justify-between mb-4">
                                            <div className="flex items-center">
                                                <span className="mr-1">💰</span>
                                                <span className="font-bold text-lg text-gray-800">
                                                    ₦{property.rentAmount?.toLocaleString()}
                                                    <span className="text-sm text-gray-500 font-normal">
                                                        {property.rentType === 'yearly' ? '/yr' : '/mo'}
                                                    </span>
                                                </span>
                                            </div>
                                            <div className="flex items-center text-sm text-gray-600">
                                                <span className="mr-1">🕒</span>
                                                <span>Updated recently</span>
                                            </div>
                                        </div>

                                        <div className="mb-4">
                                            <h4 className="font-medium text-gray-700 mb-2">Amenities:</h4>
                                            <div className="flex flex-wrap gap-2">
                                                {property.amenities?.map((amenity, idx) => (
                                                    <span
                                                        key={idx}
                                                        className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full"
                                                    >
                                                        {amenity}
                                                    </span>
                                                ))}
                                                {(!property.amenities || property.amenities.length === 0) && (
                                                    <span className="text-gray-500 text-sm">No amenities listed</span>
                                                )}
                                            </div>
                                        </div>

                                        <div className="mb-4">
                                            <h4 className="font-medium text-gray-700 mb-2">Fees:</h4>
                                            <div className="flex space-x-4">
                                                <div className="flex items-center">
                                                    <span className="text-sm text-gray-600">Lawyer: </span>
                                                    <span className="font-medium ml-1">
                                                        ₦{property.lawyerFee || 0}
                                                    </span>
                                                </div>
                                                <div className="flex items-center">
                                                    <span className="text-sm text-gray-600">Agent: </span>
                                                    <span className="font-medium ml-1">
                                                        ₦{property.agentFee || 0}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Display uploaded images (if any) */}
                                        {property.uploadedUrl && property.uploadedUrl.length > 0 && (
                                            <div className="mt-4">
                                                <h4 className="font-medium text-gray-700 mb-2">Images:</h4>
                                                <div className="grid grid-cols-3 gap-2">
                                                    {property.uploadedUrl.slice(0, 3).map((img, idx) => (
                                                        <div key={idx} className="aspect-square overflow-hidden rounded-lg">
                                                            <img
                                                                src={img.url}
                                                                alt={`Property ₦{idx + 1}`}
                                                                className="w-full h-full object-cover"
                                                            />
                                                        </div>
                                                    ))}
                                                    {property.uploadedUrl.length > 3 && (
                                                        <div className="flex items-center justify-center bg-gray-100 rounded-lg">
                                                            <span className="text-gray-500">+{property.uploadedUrl.length - 3}</span>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        )}

                                        {/* Display uploaded videos (if any) */}
                                        {property.uploadedVideoUrl && property.uploadedVideoUrl.length > 0 && (
                                            <div className="mt-4">
                                                <h4 className="font-medium text-gray-700 mb-2">Videos:</h4>
                                                <div className="grid grid-cols-2 gap-2">
                                                    {property.uploadedVideoUrl.slice(0, 2).map((video, idx) => (
                                                        <div key={idx} className="bg-gray-100 rounded-lg overflow-hidden">
                                                            <video
                                                                src={video.url}
                                                                controls
                                                                className="w-full h-auto rounded-lg"
                                                                onError={(e) => {
                                                                    e.target.style.display = 'none';
                                                                    e.target.nextSibling.style.display = 'block';
                                                                }}
                                                            />
                                                            <div className="p-2 text-center text-gray-500 hidden">
                                                                <div className="flex flex-col items-center">
                                                                    <span className="text-xl mb-1">📹</span>
                                                                    <div>Video unavailable</div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        )}

                                        <div className="mt-6 flex justify-between">
                                            <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors">
                                                View Details
                                            </button>
                                            <button className="border border-gray-300 hover:bg-gray-100 text-gray-700 px-4 py-2 rounded-lg transition-colors">
                                                Edit
                                            </button>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Display;

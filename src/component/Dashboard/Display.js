import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getApi, deleteItemAPI } from '../../util/helper';
import { useUser } from '../../util/Context';

function Display() {
    const { user } = useUser();
    const [properties, setProperties] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [errors, setErrors] = useState('');
    const [success, setSuccess] = useState('');
    const [isLoading, setIsloading] = useState(false)
    const [selectedProperty, setSelectedProperty] = useState(null);
    const [showModal, setShowModal] = useState(false);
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
    }, [user.id]);

    useEffect(() => {
        if (errors || success) {
            const timer = setTimeout(() => {
                setErrors('');
                setSuccess('');
            }, 3000);
            return () => clearTimeout(timer);
        }
    }, [errors, success]);

    useEffect(() => {
        if (user?.id) {
            fetchUserProperties();
        }
    }, [user, fetchUserProperties]);

    // Function to delete an image by ID
    const handleDeleteImage = async (publicId, imageIndex, id) => {
        console.log(publicId, imageIndex, "delete item")
        setIsloading(true)
        if (!window.confirm("Are you sure you want to delete this image?")) {
            return; // User cancelled the deletion
        }

        try {
            // Using the deleteItemAPI helper to make the request
            deleteItemAPI(
                `/image/delete?publicId=${publicId}&propertyId=${id}`,
                // {
                //     propertyId: selectedProperty._id,
                //     publicId
                // },
                null,
                (response) => {
                    // Success callback: update the state
                    // Update the property in the state by removing the deleted image
                    setIsloading(false)
                    const updatedProperties = properties.map(property => {
                        if (property._id === selectedProperty._id) {
                            const updatedImages = property.uploadedUrl.filter((_, idx) => idx !== imageIndex);
                            return {
                                ...property,
                                uploadedUrl: updatedImages
                            };
                        }
                        return property;
                    });

                    setProperties(updatedProperties);

                    // Also update the selected property in modal view
                    const updatedSelectedProperty = {
                        ...selectedProperty,
                        uploadedUrl: selectedProperty.uploadedUrl.filter((_, idx) => idx !== imageIndex)
                    };
                    setSelectedProperty(updatedSelectedProperty);

                    setSuccess('Image deleted successfully');
                },
                (error) => {
                    // Error callback
                    setIsloading(false)
                    console.error('Error deleting image:', error);
                    setErrors('Failed to delete image: ' + (error.response?.data?.message || error.message || 'Unknown error'));
                }
            );
        } catch (error) {
            console.error('Error deleting image:', error);
            setErrors('An error occurred while deleting the image');
        }
    };

    const handleDeleteVideo = async (publicId, videoIndex, propertyId) => {
        console.log(publicId, videoIndex, "delete video item")
        if (!window.confirm("Are you sure you want to delete this video?")) {
            return; // User cancelled the deletion
        }

        try {
            // Using the deleteItemAPI helper to make the request
            deleteItemAPI(
                `/video/delete?publicId=${publicId}`,
                null,
                (response) => {
                    // Success callback: update the state
                    // Update the property in the state by removing the deleted video
                    const updatedProperties = properties.map(property => {
                        if (property._id === propertyId) {
                            const updatedVideos = property.uploadedVideoUrl.filter((_, idx) => idx !== videoIndex);
                            return {
                                ...property,
                                uploadedVideoUrl: updatedVideos
                            };
                        }
                        return property;
                    });

                    setProperties(updatedProperties);

                    // Also update the selected property in modal view if it's the one being viewed
                    if (selectedProperty && selectedProperty._id === propertyId) {
                        const updatedSelectedProperty = {
                            ...selectedProperty,
                            uploadedVideoUrl: selectedProperty.uploadedVideoUrl.filter((_, idx) => idx !== videoIndex)
                        };
                        setSelectedProperty(updatedSelectedProperty);
                    }

                    setSuccess('Video deleted successfully');
                },
                (error) => {
                    // Error callback
                    console.error('Error deleting video:', error);
                    setErrors('Failed to delete video: ' + (error.response?.data?.message || error.message || 'Unknown error'));
                }
            );
        } catch (error) {
            console.error('Error deleting video:', error);
            setErrors('An error occurred while deleting the video');
        }
    }

    const deleteItemHandler = async (id) => {
        if (!window.confirm("Are you sure you want to delete this item?")) {
            return;
        }
        console.log(id, "id from delete")
        try {
            deleteItemAPI(
                `/property/${id}`,
                null,
                (res) => {
                    setSuccess("Item deleted successfully");
                    // Remove the deleted property from the local state
                    setProperties(prevProperties => prevProperties.filter(property => property._id !== id));
                },
                (error) => {
                    setIsloading(false)
                    console.error('Error deleting item:', error);
                    setErrors('Failed to delete item: ' + (error.response?.data?.message || error.message || 'Unknown error'));
                }
            )
        } catch (error) {
            console.error('Error deleting item:', error);
            setErrors('An error occurred while deleting the item');
        }
    }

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

    if (success) {
        setTimeout(() => setSuccess(''), 3000);
    }

    if (errors) {
        setTimeout(() => setErrors(''), 3000);
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
            {errors && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
                    {errors}
                </div>
            )}
            {success && (
                <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">
                    {success}
                </div>
            )}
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
                                                        <div key={idx} className="relative group bg-gray-100 rounded-lg overflow-hidden">
                                                            <video
                                                                src={video.url}
                                                                controls
                                                                className="w-full h-auto rounded-lg"
                                                                onError={(e) => {
                                                                    e.target.style.display = 'none';
                                                                    e.target.nextSibling.style.display = 'block';
                                                                }}
                                                            />
                                                            <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                                <button
                                                                    className="bg-gradient-to-r from-red-500 to-red-600 text-white p-2 rounded-full shadow-lg hover:scale-110 transition-transform"
                                                                    onClick={() => handleDeleteVideo(video.public_id, idx, property._id)}
                                                                    title="Delete Video"
                                                                >
                                                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                                                    </svg>
                                                                </button>
                                                            </div>
                                                            <div className="p-2 text-center text-gray-500 hidden">
                                                                <div className="flex flex-col items-center">
                                                                    <span className="text-xl mb-1">📹</span>
                                                                    <div>Video unavailable</div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    ))}
                                                    {property.uploadedVideoUrl.length > 2 && (
                                                        <div className="flex items-center justify-center bg-gray-100 rounded-lg">
                                                            <span className="text-gray-500">+{property.uploadedVideoUrl.length - 2}</span>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        )}

                                        <div className="mt-6 flex justify-between font-bold">
                                            <button
                                                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
                                                onClick={() => {
                                                    setSelectedProperty(property);
                                                    setShowModal(true);
                                                }}
                                            >
                                                View Details
                                            </button>
                                            <button
                                                className="border border-gray-300 bg-red-600 hover:bg-red-800 text-white px-4 py-2 rounded-lg transition-colors"
                                                onClick={() => deleteItemHandler(property._id)}
                                            >
                                                Delete
                                            </button>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>
                )}
            </div>

            {/* Property Detail Modal */}
            <AnimatePresence>
                {showModal && selectedProperty && (
                    <motion.div
                        className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setShowModal(false)}
                    >
                        <motion.div
                            className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
                            initial={{ scale: 0.7, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.7, opacity: 0 }}
                            onClick={(e) => e.stopPropagation()}
                            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                        >
                            {/* Modal Header */}
                            <div className="flex justify-between items-center p-6 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-t-2xl">
                                <h2 className="text-2xl font-bold text-gray-800">{selectedProperty.name || 'Property'}</h2>
                                <button
                                    onClick={() => setShowModal(false)}
                                    className="text-gray-500 hover:text-gray-700 text-2xl transition-all duration-200 hover:scale-110"
                                >
                                    &times;
                                </button>
                            </div>

                            {/* Modal Content */}
                            <div className="p-6">
                                {/* Property Details */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                                    <div className="bg-gray-50 p-4 rounded-xl">
                                        <h3 className="text-lg font-semibold text-gray-700 mb-3 flex items-center">
                                            <span className="mr-2">🏠</span>
                                            Property Information
                                        </h3>
                                        <div className="space-y-2">
                                            <p><span className="font-medium text-gray-600">Address:</span> <span className="text-gray-800">{selectedProperty.address}</span></p>
                                            <p><span className="font-medium text-gray-600">LGA:</span> <span className="text-gray-800">{selectedProperty.lga}</span></p>
                                            <p><span className="font-medium text-gray-600">State:</span> <span className="text-gray-800">{selectedProperty.state}</span></p>
                                            <p><span className="font-medium text-gray-600">Number of Rooms:</span> <span className="text-gray-800">{selectedProperty.numberOfRooms}</span></p>
                                            <p><span className="font-medium text-gray-600">Rent Amount:</span> <span className="text-gray-800 font-bold">₦{selectedProperty.rentAmount?.toLocaleString()} {selectedProperty.rentType === 'yearly' ? '/year' : '/month'}</span></p>
                                            <p><span className="font-medium text-gray-600">Rent Type:</span> <span className="text-gray-800">{selectedProperty.rentType === 'yearly' ? 'Yearly' : 'Monthly'}</span></p>
                                            <p><span className="font-medium text-gray-600">Lawyer Fee:</span> <span className="text-gray-800">₦{selectedProperty.lawyerFee || 0}</span></p>
                                            <p><span className="font-medium text-gray-600">Agent Fee:</span> <span className="text-gray-800">₦{selectedProperty.agentFee || 0}</span></p>
                                            <p><span className="font-medium text-gray-600">Owner:</span> <span className="text-gray-800">{selectedProperty.owner || user.name}</span></p>
                                        </div>
                                    </div>

                                    <div className="bg-gray-50 p-4 rounded-xl">
                                        <h3 className="text-lg font-semibold text-gray-700 mb-3 flex items-center">
                                            <span className="mr-2">✅</span>
                                            Amenities
                                        </h3>
                                        <div className="flex flex-wrap gap-2">
                                            {selectedProperty.amenities?.map((amenity, idx) => (
                                                <span
                                                    key={idx}
                                                    className="bg-gradient-to-r from-blue-100 to-indigo-100 text-blue-800 text-sm px-3 py-1 rounded-full border border-blue-200 shadow-sm"
                                                >
                                                    {amenity}
                                                </span>
                                            ))}
                                            {(!selectedProperty.amenities || selectedProperty.amenities.length === 0) && (
                                                <span className="text-gray-500 italic">No amenities listed</span>
                                            )}
                                        </div>
                                    </div>
                                </div>
                                <div className='flex'>
                                    {/* Images Section with Delete Functionality */}
                                    {selectedProperty.uploadedUrl && selectedProperty.uploadedUrl.length > 0 && (
                                        <div className="mb-6 flex-1">
                                            <h3 className="text-lg font-semibold text-gray-700 mb-3 flex items-center">
                                                <span className="mr-2">🖼️</span>
                                                Images
                                            </h3>
                                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                                                {selectedProperty.uploadedUrl.map((img, idx) => (
                                                    <motion.div
                                                        key={idx}
                                                        className="relative group rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300"
                                                        whileHover={{ y: -5 }}
                                                        initial={{ opacity: 0, y: 20 }}
                                                        animate={{ opacity: 1, y: 0 }}
                                                        transition={{ delay: idx * 0.1 }}
                                                    >
                                                        {console.log(selectedProperty, "inside")}
                                                        {/* Image container */}
                                                        <div className="relative w-full h-48 overflow-hidden rounded-lg">
                                                            {/* Loading overlay (inside image container) */}
                                                            {isLoading && (
                                                                <div className="absolute inset-0 bg-black/50 flex items-center justify-center z-20">
                                                                    <div className="w-10 h-10 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
                                                                </div>
                                                            )}

                                                            <img
                                                                src={img.url}
                                                                alt={`Property ${idx + 1}`}
                                                                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                                                            />

                                                            {/* Delete button */}
                                                            <motion.button
                                                                className="absolute top-2 right-2 bg-gradient-to-r from-red-500 to-red-600 text-white p-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity z-30"
                                                                whileHover={{ scale: 1.1 }}
                                                                whileTap={{ scale: 0.9 }}
                                                                onClick={() => handleDeleteImage(img.public_id, idx, selectedProperty._id)}
                                                                title="Delete Image"
                                                            >
                                                                <svg
                                                                    xmlns="http://www.w3.org/2000/svg"
                                                                    className="h-4 w-4"
                                                                    fill="none"
                                                                    viewBox="0 0 24 24"
                                                                    stroke="currentColor"
                                                                >
                                                                    <path
                                                                        strokeLinecap="round"
                                                                        strokeLinejoin="round"
                                                                        strokeWidth={2}
                                                                        d="M6 18L18 6M6 6l12 12"
                                                                    />
                                                                </svg>
                                                            </motion.button>
                                                        </div>

                                                        <p className="text-sm text-gray-600 mt-2 text-center">
                                                            Image {idx + 1}
                                                        </p>
                                                    </motion.div>

                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    {/* Videos Section */}
                                    {selectedProperty.uploadedVideoUrl && selectedProperty.uploadedVideoUrl.length > 0 && (
                                        <div className="mb-6 flex-1">
                                            <h3 className="text-lg font-semibold text-gray-700 mb-3 flex items-center">
                                                <span className="mr-2">📹</span>
                                                Videos
                                            </h3>
                                            <div className=" grid-cols-1 md:grid-cols-2 gap-4 inline-grid">
                                                {selectedProperty.uploadedVideoUrl.map((video, idx) => (

                                                    <motion.div
                                                        key={idx}
                                                        className="relative bg-gray-100 rounded-lg overflow-hidden shadow-lg group"
                                                        initial={{ opacity: 0, y: 20 }}
                                                        animate={{ opacity: 1, y: 0 }}
                                                        transition={{ delay: idx * 0.1 }}
                                                    >
                                                        {console.log(video, "isinde vodeo")}
                                                        <video
                                                            src={video.url}
                                                            controls
                                                            // className="w-full h-48 object-cover rounded-lg"
                                                            className="w-full h-48 object-cover rounded-lg transition-transform duration-300 group-hover:scale-105"
                                                            onError={(e) => {
                                                                e.target.style.display = 'none';
                                                                e.target.nextSibling.style.display = 'block';
                                                            }}
                                                        />
                                                        <motion.button
                                                            className="absolute top-2 right-2 bg-gradient-to-r from-red-500 to-red-600 text-white p-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100  transition-all duration-200"
                                                            whileHover={{ scale: 1.1 }}
                                                            whileTap={{ scale: 0.9 }}
                                                            onClick={() => handleDeleteVideo(video.public_id, idx, selectedProperty._id)}
                                                            title="Delete Video"
                                                        >
                                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                                            </svg>
                                                        </motion.button>
                                                        <div className="p-2 text-center text-gray-500 hidden">
                                                            <div className="flex flex-col items-center">
                                                                <span className="text-xl mb-1">📹</span>
                                                                <div>Video unavailable</div>
                                                            </div>
                                                        </div>
                                                        <p className="text-sm text-gray-600 mt-2 text-center">Video {idx + 1}</p>
                                                    </motion.div>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Modal Footer */}
                            <div className="p-4 border-t border-gray-200 bg-gray-50 rounded-b-2xl flex justify-end">
                                <button
                                    onClick={() => setShowModal(false)}
                                    className="px-4 py-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-lg hover:from-blue-600 hover:to-indigo-700 transition-all shadow-md hover:shadow-lg"
                                >
                                    Close
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

export default Display;

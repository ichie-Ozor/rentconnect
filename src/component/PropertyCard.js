import React, { useState } from 'react';
import { motion } from 'framer-motion';
import ViewLocationButton from './ViewLocationButton';

const PropertyCard = ({ property, onViewLocationClick, hasPaid = false }) => {
    const [isHovered, setIsHovered] = useState(false);

    const hasImages = property.uploadedUrl && property.uploadedUrl.length > 0;
    const hasVideos = property.uploadedVideoUrl && property.uploadedVideoUrl.length > 0;
    console.log(isHovered)

    return (
        <motion.div
            className="bg-white rounded-xl shadow-2xl shadow-green-500 overflow-hidden border border-gray-200"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
                duration: 0.5,
                type: "spring",
                stiffness: 100
            }}
            whileHover={{ y: -10, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <div className="relative">
                {hasImages ? (
                    <div className="h-48 overflow-hidden">
                        <img
                            src={property.uploadedUrl[0]?.url || '/placeholder-image.jpg'}
                            alt={property.name || 'Property'}
                            className="w-full h-full object-cover transition-transform duration-500 ease-in-out"
                        />
                        {hasVideos && (
                            <div className="absolute bottom-2 right-2 bg-black bg-opacity-50 text-white px-2 py-1 rounded text-xs">
                                🎥 +{property.uploadedVideoUrl.length}
                            </div>
                        )}
                    </div>
                ) : hasVideos ? (
                    <div className="h-48 overflow-hidden bg-gray-100 relative">
                        <video
                            src={property.uploadedVideoUrl[0]?.url}
                            className="w-full h-full object-cover"
                            muted
                            loop
                            controls
                        />
                    </div>
                ) : (
                    <div className="h-48 bg-gray-200 flex items-center justify-center">
                        <div className="text-gray-400 text-5xl">🏠</div>
                    </div>
                )}

                <div className="absolute top-4 left-4 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                    {property.numberOfRooms} {property.numberOfRooms === 1 ? 'Room' : 'Rooms'}
                </div>
                <div className="absolute top-4 right-4 bg-green-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                    {property.rentType === 'yearly' ? 'Yearly' : 'Monthly'}
                </div>

                {/* Show paid indicator if property has been paid for */}
                {hasPaid && (
                    <div className="absolute top-4 left-1/2 transform -translate-x-1/2 bg-green-600 text-white px-3 py-1 rounded-full text-xs font-medium">
                        Paid Access ✓
                    </div>
                )}
            </div>

            <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                    <div>
                        <h3 className="text-xl font-bold text-gray-800 mb-1">
                            {property.name || 'Property'}
                        </h3>
                    </div>
                </div>

                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center">
                        <span className="mr-2">💰</span>
                        <span className="font-bold text-lg text-gray-800">
                            ₦{property.rentAmount?.toLocaleString()}
                            <span className="text-sm text-gray-500 font-normal">
                                {property.rentType === 'yearly' ? '/yr' : '/mo'}
                            </span>
                        </span>
                    </div>
                </div>

                <div className="mb-4">
                    <h4 className="font-medium text-gray-700 mb-2">Amenities:</h4>
                    <div className="flex flex-wrap gap-2 max-h-20 overflow-y-auto">
                        {property.amenities?.slice(0, 5).map((amenity, idx) => (
                            <span
                                key={idx}
                                className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full"
                            >
                                {amenity}
                            </span>
                        ))}
                        {property.amenities && property.amenities.length > 5 && (
                            <span className="text-gray-500 text-xs px-2 py-1">
                                +{property.amenities.length - 5} more
                            </span>
                        )}
                        {(!property.amenities || property.amenities.length === 0) && (
                            <span className="text-gray-500 text-sm">No amenities listed</span>
                        )}
                    </div>
                </div>
                {(hasImages || hasVideos) && (
                    <div className="mb-4">
                        <h4 className="font-medium text-gray-700 mb-2">Media:</h4>
                        <div className="flex space-x-2 overflow-x-auto pb-1">
                            {hasImages && property.uploadedUrl.slice(0, 3).map((media, idx) => (
                                <div key={`img-${idx}`} className="flex-shrink-0 w-16 h-16 overflow-hidden rounded-lg relative">
                                    <img
                                        src={media.url}
                                        alt={`Property ${idx + 1}`}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                            ))}
                            {hasVideos && property.uploadedVideoUrl.slice(0, hasImages ? Math.max(0, 3 - property.uploadedUrl.length) : 3).map((video, idx) => (
                                <div key={`vid-${idx}`} className="flex-shrink-0 w-16 h-16 overflow-hidden rounded-lg relative">
                                    <video
                                        src={video.url}
                                        className="w-full h-full object-cover"
                                        muted
                                        controls
                                    />
                                </div>
                            ))}
                            {(property.uploadedUrl?.length + (property.uploadedVideoUrl?.length || 0)) > 3 && (
                                <div className="flex-shrink-0 w-16 h-16 flex items-center justify-center bg-gray-100 rounded-lg">
                                    <span className="text-gray-500 text-xs">+{(property.uploadedUrl?.length || 0) + (property.uploadedVideoUrl?.length || 0) - 3}</span>
                                </div>
                            )}
                        </div>
                    </div>
                )}
                {/* xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx */}
                {hasPaid ? (
                    <div className="space-y-3">
                        <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                            <h4 className="font-medium text-gray-700 mb-1 flex items-center text-sm">
                                <span className="mr-1">📍</span>
                                Location
                            </h4>
                            <p className="text-sm text-gray-600">{property.address || 'Address not specified'}</p>
                            <p className="text-sm text-gray-600">{property.lga || 'LGA not specified'}, {property.state || 'State not specified'}</p>
                        </div>

                        <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                            <h4 className="font-medium text-gray-700 mb-1 flex items-center text-sm">
                                <span className="mr-1">👤</span>
                                Owner Info
                            </h4>
                            <p className="text-sm text-gray-600">{property.owner || property.userDetail?.name || 'Owner not specified'}</p>
                            <p className="text-sm text-gray-600">{property.userDetail?.phone || 'Phone not specified'}</p>
                        </div>
                    </div>
                ) : (
                    <ViewLocationButton
                        onClick={() => onViewLocationClick(property)}
                    />
                )}
            </div>
        </motion.div>
    );
};

export default PropertyCard;
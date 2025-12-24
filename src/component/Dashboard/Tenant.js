import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getApi } from '../../util/helper';
import PropertyCard from '../PropertyCard';
import PaymentModal from '../PaymentModal';

function Tenant() {
    // const [active, setActive] = useState(1);
    const [properties, setProperties] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedProperty, setSelectedProperty] = useState(null);
    const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
    const [paymentSuccess, setPaymentSuccess] = useState(false);
    const [paidProperties, setPaidProperties] = useState(new Set());

    useEffect(() => {
        getApi(
            '/property',
            (resp) => {
                setProperties(resp.data.properties || []);
                setLoading(false);
            },
            (err) => {
                console.log(err, "error");
                setError("Failed to load properties");
                setLoading(false);
            },
            () => {
                console.log("Nothing inside");
            }
        );
    }, []);

    //     useEffect(() => {
    // setPaidProperties() //set all the paid ids by the user here
    //     }, [])

    const handleViewLocationClick = (property) => {
        console.log(property, "property selected")
        setSelectedProperty(property);
        setIsPaymentModalOpen(true);
    };

    const handlePaymentSuccess = () => {
        if (selectedProperty) {
            setPaymentSuccess(true);
            setPaidProperties(prev => new Set([...prev, selectedProperty._id]));
        }
        // In a real app, you would store payment records and show property details
        // For now, we'll just track successful payment
    };

    const handleClosePaymentModal = () => {
        setIsPaymentModalOpen(false);
        setSelectedProperty(null);
    };

    // Filter properties based on search term
    const filteredProperties = properties.filter(property =>
        property.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        property.address?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        property.state?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 py-8">
                <div className="container mx-auto px-4">
                    <div className="animate-pulse">
                        <div className="h-12 bg-gray-300 rounded w-1/2 mb-6 mx-auto"></div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {[...Array(6)].map((_, index) => (
                                <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200">
                                    <div className="h-48 bg-gray-300"></div>
                                    <div className="p-6">
                                        <div className="h-6 bg-gray-300 rounded mb-2"></div>
                                        <div className="h-4 bg-gray-300 rounded w-3/4 mb-4"></div>
                                        <div className="h-10 bg-gray-300 rounded"></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen bg-gray-50 py-8">
                <div className="container mx-auto px-4">
                    <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
                        <strong className="font-bold">Error! </strong>
                        <span className="block sm:inline">{error}</span>
                    </div>
                </div>
            </div>
        );
    }
    console.log(properties, "properties")
    return (
        <div className="min-h-screen bg-gray-50 mt-[17vh]">
            <div className="container mx-auto py-8 px-4">
                <motion.h1
                    className="text-3xl font-bold text-gray-800 mb-6 text-center"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    Property Listings
                </motion.h1>

                <motion.div
                    className="bg-white rounded-lg shadow-2xl p-6 mb-8"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                >
                    <p className="text-gray-600 text-center">
                        Browse available properties. Click "View Location & Owner Details" to pay and access more information.
                    </p>
                </motion.div>

                <motion.div
                    className="mb-8"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    <div className="flex flex-col sm:flex-row gap-4 max-w-3xl mx-auto">
                        <input
                            type="text"
                            placeholder="Search properties..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="flex-1 px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm"
                        />
                    </div>
                </motion.div>

                <motion.div
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                >
                    <AnimatePresence>
                        {filteredProperties.length > 0 ? (
                            filteredProperties.map((property, index) => (
                                <PropertyCard
                                    key={property._id || index}
                                    property={property}
                                    onViewLocationClick={handleViewLocationClick}
                                    hasPaid={paidProperties.has(property._id)}
                                />
                            ))
                        ) : (
                            <motion.div
                                className="col-span-full text-center py-12"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6 }}
                            >
                                <div className="text-5xl text-gray-400 mb-4">🏠</div>
                                <h3 className="text-xl font-medium text-gray-700">No properties found</h3>
                                <p className="text-gray-500 mt-2">Try adjusting your search criteria.</p>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </motion.div>
            </div>

            {/* Payment Modal */}
            <AnimatePresence>
                <PaymentModal
                    isOpen={isPaymentModalOpen}
                    onClose={handleClosePaymentModal}
                    property={selectedProperty}
                    onPaymentSuccess={handlePaymentSuccess}
                />
            </AnimatePresence>
        </div>
    );
}

export default Tenant;

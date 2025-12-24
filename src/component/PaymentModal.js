import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useUser } from '../util/Context';
import { postApi } from '../util/helper';

const PaymentModal = ({ isOpen, onClose, property, onPaymentSuccess }) => {

    const { user } = useUser()
    const [paymentMethod, setPaymentMethod] = useState('card');
    const [cardDetails, setCardDetails] = useState({
        cardNumber: '',
        expiryDate: '',
        cvv: '',
        cardholderName: ''
    });
    const [amount] = useState(500); // Fixed amount for viewing property details
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [paymentComplete, setPaymentComplete] = useState(false);
    // const [ids, setIds] = useState([]);

    const hasPaid =
        paymentComplete ||
        user?.paidProperty?.includes(property._id);

    // Check URL for payment reference to verify payment after redirect
    // useEffect(() => {
    //     const urlParams = new URLSearchParams(window.location.search);
    //     const reference = urlParams.get('reference');

    //     if (reference) {
    //         // Verify payment using the reference from URL
    //         postApi(
    //             `/payment/verify?reference=${reference}`,
    //             {},
    //             (verifyResponse) => {
    //                 if (verifyResponse.data && verifyResponse.data.status === true) {
    //                     setIds(prev => [...prev, property._id]);
    //                     setPaymentComplete(true);
    //                     onPaymentSuccess();
    //                 } else {
    //                     setError('Payment verification failed. Please contact support.');
    //                 }
    //             },
    //             (verifyError) => {
    //                 setError('Payment verification failed. Please contact support.');
    //             }
    //         );

    //         // Remove the reference from the URL to avoid verification on every render
    //         const newUrl = window.location.pathname + window.location.hash;
    //         window.history.replaceState({}, document.title, newUrl);
    //     }
    // }, [property, onPaymentSuccess]);

    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        const reference = params.get('reference');

        if (!reference) return;

        postApi(
            `/payment/verify?reference=${reference}`,
            {},
            (res) => {
                if (res.data?.status === true) {
                    setPaymentComplete(true);
                    onPaymentSuccess();
                } else {
                    setError('Payment verification failed');
                }
            },
            () => {
                setError('Payment verification failed');
            }
        );

        window.history.replaceState({}, document.title, window.location.pathname);
    }, [onPaymentSuccess]);


    // const handlePayment = async () => {
    //     if (!property) return;

    //     setIsLoading(true);
    //     setError('');

    //     try {
    //         // Prepare payment data
    //         const propertyPaid = {
    //             userId: user._id,
    //             propertyId: property._id,
    //             amount: amount // Use the amount state variable
    //         };

    //         // Initialize payment with backend
    //         postApi(
    //             '/payment/initialize',
    //             propertyPaid,
    //             (response) => {
    //                 if (response.data && response.data.authorization_url) {
    //                     // Redirect to Paystack payment page
    //                     window.location.href = response.data.authorization_url;
    //                 } else if (response.data && response.data.access_code) {
    //                     // Use the access code to initialize Paystack inline
    //                     const handler = window.PaystackPop.setup({
    //                         key: process.env.REACT_APP_PAYSTACK_PUBLIC_KEY || 'pk_test_XXXXXXXXXXXXXXXXXXXXXXXX', // Replace with your Paystack public key
    //                         access_code: response.data.access_code,
    //                         email: user.email,
    //                         amount: amount * 100, // Paystack expects amount in kobo
    //                         ref: response.data.reference || `${Date.now()}`,
    //                         onClose: () => {
    //                             setError('Payment was cancelled. Please try again.');
    //                             setIsLoading(false);
    //                         },
    //                         callback: (transaction) => {
    //                             // Verify payment with backend after successful transaction
    //                             postApi(
    //                                 `/payment/verify?reference=${transaction.reference}`,
    //                                 {},
    //                                 (verifyResponse) => {
    //                                     if (verifyResponse.data && verifyResponse.data.status === 'success') {
    //                                         setIds(prev => [...prev, property._id]);
    //                                         setPaymentComplete(true);
    //                                         onPaymentSuccess();
    //                                         setIsLoading(false);
    //                                     } else {
    //                                         setError('Payment verification failed. Please contact support.');
    //                                         setIsLoading(false);
    //                                     }
    //                                 },
    //                                 (verifyError) => {
    //                                     setError('Payment verification failed. Please contact support.');
    //                                     setIsLoading(false);
    //                                 }
    //                             );
    //                         }
    //                     });

    //                     handler.openIframe();
    //                 } else {
    //                     setError('Payment initialization failed. Please try again.');
    //                     setIsLoading(false);
    //                 }
    //             },
    //             (error) => {
    //                 setError('Payment initialization failed. Please try again.');
    //                 setIsLoading(false);
    //             }
    //         );
    //     } catch (err) {
    //         setError('Payment failed. Please try again.');
    //         setIsLoading(false);
    //     }
    // };

    const handlePayment = () => {
        if (!property || !user) return;

        setIsLoading(true);
        setError('');

        const propertyData = {
            userId: user.id,
            propertyId: property._id,
            amount
        }
        console.log(propertyData, "data", user)

        postApi(
            '/payment/initialize',
            propertyData,
            (response) => {
                if (response.data?.data?.authorization_url) {
                    window.location.href = response.data.data.authorization_url;
                } else {
                    setError('Unable to initialize payment');
                    setIsLoading(false);
                }
            },
            () => {
                setError('Payment initialization failed');
                setIsLoading(false);
            }
        );
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setCardDetails(prev => ({
            ...prev,
            [name]: value
        }));
    };

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <motion.div
                className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={onClose}
            >
                <motion.div
                    className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden"
                    initial={{ scale: 0.7, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.7, opacity: 0 }}
                    onClick={(e) => e.stopPropagation()}
                    transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                >
                    {/* Modal Header */}
                    <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white p-6">
                        <div className="flex justify-between items-center">
                            <h2 className="text-xl font-bold">View Property Details</h2>
                            <button
                                onClick={onClose}
                                className="text-white hover:text-gray-200 text-2xl transition-all duration-200 hover:scale-110"
                            >
                                &times;
                            </button>
                        </div>
                        <p className="text-blue-100 mt-2">Pay to view location and owner information</p>
                    </div>

                    {/* Modal Body */}
                    <div className="max-h-[70vh] overflow-y-auto p-6">

                        {hasPaid ? (
                            // Show property details after payment
                            <div className="space-y-6">
                                <div className="text-center">
                                    <div className="text-green-500 text-5xl mb-3">✅</div>
                                    <h3 className="text-xl font-bold text-gray-800 mb-2">Payment Successful!</h3>
                                    <p className="text-gray-600">You now have access to view the property details.</p>
                                </div>

                                {/* Property Preview */}
                                <div className="mb-4">
                                    <div className="h-32 bg-gray-200 rounded-lg overflow-hidden mb-4">
                                        {property?.uploadedUrl && property.uploadedUrl.length > 0 ? (
                                            <img
                                                src={property.uploadedUrl[0]?.url}
                                                alt={property.name || 'Property'}
                                                className="w-full h-full object-cover"
                                            />
                                        ) : property.uploadedVideoUrl && property.uploadedVideoUrl.length > 0 ? (
                                            <video
                                                src={property.uploadedVideoUrl[0]?.url}
                                                className="w-full h-full object-cover"
                                                muted
                                                loop
                                                controls
                                            />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center text-gray-500">
                                                🏠 Property Image
                                            </div>
                                        )}
                                    </div>
                                    <h3 className="font-bold text-lg text-gray-800">{property?.name || 'Property Name'}</h3>
                                    <p className="text-gray-600 text-sm">
                                        ₦{(property?.rentAmount || 0)?.toLocaleString()} {property?.rentType === 'yearly' ? '/year' : '/month'}
                                    </p>
                                </div>

                                {/* Property Details */}
                                <div className="space-y-3">
                                    <div className="p-4 bg-blue-50 rounded-lg">
                                        <h4 className="font-bold text-gray-700 mb-2 flex items-center">
                                            <span className="mr-2">📍</span>
                                            Location Details
                                        </h4>
                                        <div className="space-y-1">
                                            <p className="text-sm"><span className="font-medium">Address: </span>{property?.address || 'Not specified'}</p>
                                            <p className="text-sm"><span className="font-medium">LGA: </span>{property?.lga || 'Not specified'}</p>
                                            <p className="text-sm"><span className="font-medium">State: </span>{property?.state || 'Not specified'}</p>
                                        </div>
                                    </div>

                                    <div className="p-4 bg-green-50 rounded-lg">
                                        <h4 className="font-bold text-gray-700 mb-2 flex items-center">
                                            <span className="mr-2">👤</span>
                                            Owner Information
                                        </h4>
                                        <div className="space-y-1">
                                            <p className="text-sm"><span className="font-medium">Owner: </span>{property?.owner || property?.userDetail?.name || 'Not specified'}</p>
                                            <p className="text-sm"><span className="font-medium">Phone: </span>{property?.userDetail?.phone || 'Not specified'}</p>
                                            <p className="text-sm"><span className="font-medium">Email: </span>{property?.userDetail?.email || 'Not specified'}</p>
                                        </div>
                                    </div>
                                </div>

                                <button
                                    onClick={onClose}
                                    className="w-full py-3 px-4 bg-gradient-to-r from-blue-600 to-indigo-700 text-white rounded-lg hover:from-blue-700 hover:to-indigo-800 transition-all font-medium"
                                >
                                    Close & Continue
                                </button>
                            </div>
                        ) : (
                            // Show payment form
                            <div>
                                {/* Property Preview */}
                                <div className="mb-6">
                                    <div className="h-32 bg-gray-200 rounded-lg overflow-hidden mb-4">
                                        {property?.uploadedUrl && property.uploadedUrl.length > 0 ? (
                                            <img
                                                src={property.uploadedUrl[0]?.url}
                                                alt={property.name || 'Property'}
                                                className="w-full h-full object-cover"
                                            />
                                        ) : property.uploadedVideoUrl && property.uploadedVideoUrl.length > 0 ? (
                                            <video
                                                src={property.uploadedVideoUrl[0]?.url}
                                                className="w-full h-full object-cover"
                                                muted
                                                loop
                                                controls
                                            />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center text-gray-500">
                                                🏠 Property Image
                                            </div>
                                        )}
                                    </div>
                                    <h3 className="font-bold text-lg text-gray-800">{property?.name || 'Property Name'}</h3>
                                    <p className="text-gray-600 text-sm">
                                        ₦{(property?.rentAmount || 0)?.toLocaleString()} {property?.rentType === 'yearly' ? '/year' : '/month'}
                                    </p>
                                </div>

                                {/* Payment Info */}
                                <div className="mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                                    <div className="flex justify-between items-center">
                                        <span className="font-medium text-gray-700">Access Fee:</span>
                                        <span className="font-bold text-lg text-blue-600">₦{amount.toLocaleString()}</span>
                                    </div>
                                </div>

                                {/* Payment Method Selection */}
                                <div className="mb-6">
                                    <h3 className="font-medium text-gray-700 mb-3">Select Payment Method</h3>
                                    <div className="space-y-2">
                                        <label className="flex items-center">
                                            <input
                                                type="radio"
                                                name="paymentMethod"
                                                value="card"
                                                checked={paymentMethod === 'card'}
                                                onChange={(e) => setPaymentMethod(e.target.value)}
                                                className="mr-2"
                                            />
                                            <span className="mr-2">💳</span>
                                            <span>Credit/Debit Card</span>
                                        </label>
                                        <label className="flex items-center">
                                            <input
                                                type="radio"
                                                name="paymentMethod"
                                                value="bank"
                                                checked={paymentMethod === 'bank'}
                                                onChange={(e) => setPaymentMethod(e.target.value)}
                                                className="mr-2"
                                            />
                                            <span className="mr-2">🏦</span>
                                            <span>Bank Transfer</span>
                                        </label>
                                        <label className="flex items-center">
                                            <input
                                                type="radio"
                                                name="paymentMethod"
                                                value="paypal"
                                                checked={paymentMethod === 'paypal'}
                                                onChange={(e) => setPaymentMethod(e.target.value)}
                                                className="mr-2"
                                            />
                                            <span className="mr-2">🔵</span>
                                            <span>PayPal</span>
                                        </label>
                                    </div>
                                </div>

                                {/* Card Details Form */}
                                {paymentMethod === 'card' && (
                                    <div className="space-y-4 mb-6">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Card Number</label>
                                            <input
                                                type="text"
                                                name="cardNumber"
                                                placeholder="1234 5678 9012 3456"
                                                value={cardDetails.cardNumber}
                                                onChange={handleInputChange}
                                                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                            />
                                        </div>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">Expiry Date</label>
                                                <input
                                                    type="text"
                                                    name="expiryDate"
                                                    placeholder="MM/YY"
                                                    value={cardDetails.expiryDate}
                                                    onChange={handleInputChange}
                                                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">CVV</label>
                                                <input
                                                    type="text"
                                                    name="cvv"
                                                    placeholder="123"
                                                    value={cardDetails.cvv}
                                                    onChange={handleInputChange}
                                                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                                />
                                            </div>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Cardholder Name</label>
                                            <input
                                                type="text"
                                                name="cardholderName"
                                                placeholder="John Doe"
                                                value={cardDetails.cardholderName}
                                                onChange={handleInputChange}
                                                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                            />
                                        </div>
                                    </div>
                                )}

                                {/* Error Message */}
                                {error && (
                                    <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg text-sm">
                                        {error}
                                    </div>
                                )}

                                {/* Action Buttons */}
                                <div className="flex space-x-3">
                                    <button
                                        onClick={onClose}
                                        className="flex-1 py-3 px-4 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
                                        disabled={isLoading}
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        onClick={handlePayment}
                                        disabled={isLoading}
                                        className="flex-1 py-3 px-4 bg-gradient-to-r from-blue-600 to-indigo-700 text-white rounded-lg hover:from-blue-700 hover:to-indigo-800 transition-all font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                                    >
                                        {isLoading ? (
                                            <>
                                                <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                                </svg>
                                                Processing...
                                            </>
                                        ) : (
                                            `Pay ₦${amount.toLocaleString()}`
                                        )}
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
};

export default PaymentModal;
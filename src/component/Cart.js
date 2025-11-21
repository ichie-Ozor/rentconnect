import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../util/CartContext';
import { motion, AnimatePresence } from 'framer-motion';
import { postApi } from '../util/helper';

function Cart() {
    const { cartItems, removeFromCart, updateQuantity, getCartTotal, getCartCount } = useCart();
    const navigate = useNavigate()
    const [showModal, setShowModal] = useState(false);
    const [userDetails, setUserDetails] = useState({
        name: '',
        email: '',
        phone: '',
        address: '',
        note: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitSuccess, setSubmitSuccess] = useState(false);
    const [submitError, setSubmitError] = useState('');

    const handleRemove = (productId) => {
        removeFromCart(productId);
    };

    const handleQuantityChange = (productId, newQuantity) => {
        if (newQuantity <= 0) {
            removeFromCart(productId);
        } else {
            updateQuantity(productId, newQuantity);
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setUserDetails(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const validateForm = () => {
        if (!userDetails.name.trim()) {
            setSubmitError('Name is required');
            return false;
        }
        if (!userDetails.email.trim()) {
            setSubmitError('Email is required');
            return false;
        }
        if (!/^\S+@\S+\.\S+$/.test(userDetails.email)) {
            setSubmitError('Please enter a valid email address');
            return false;
        }
        if (!userDetails.phone.trim()) {
            setSubmitError('Phone number is required');
            return false;
        }
        if (!userDetails.address.trim()) {
            setSubmitError('Address is required');
            return false;
        }

        setSubmitError('');
        return true;
    };

    const handleSendOrder = () => {
        if (!validateForm()) return;

        setIsSubmitting(true);
        setSubmitError('');

        // Prepare order data with the required structure
        const orderData = {
            ...userDetails,
            items: cartItems
        };
        console.log(orderData, "order data")
        postApi(
            '/order', // Using /order as the endpoint - this should match your backend
            orderData,
            (response) => {
                console.log('Order submitted successfully', response);
                setIsSubmitting(false);
                setSubmitSuccess(true);

                // Clear cart after successful order
                setTimeout(() => {
                    // Clear all items from the cart
                    cartItems.forEach(item => removeFromCart(item._id));

                    setShowModal(false);
                    setSubmitSuccess(false);
                    setUserDetails({
                        name: '',
                        email: '',
                        phone: '',
                        address: '',
                        note: ''
                    });
                }, 2000);
                navigate('/home')
            },
            (error) => {
                console.error('Order submission error:', error);
                setIsSubmitting(false);
                setSubmitError('Failed to submit order. Please try again.');
            },
            () => {
                setIsSubmitting(false);
                setSubmitError('Empty response from server');
            }
        );

    };

    return (
        <div className="container mx-auto px-4 py-8 min-h-[77vh] max-h-auto">
            <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">Your Shopping Cart</h1>

            {cartItems.length === 0 ? (
                <div className="text-center py-12">
                    <div className="text-5xl mb-4">🛒</div>
                    <p className="text-gray-600 text-lg">Your cart is empty</p>
                    <p className="text-gray-500 mt-2">Add some products to your cart!</p>
                </div>
            ) : (
                <div className="max-w-4xl mx-auto">
                    <div className="space-y-4">
                        <AnimatePresence>
                            {cartItems.map((item) => (
                                <motion.div
                                    key={item._id}
                                    layout
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -20 }}
                                    className="bg-white p-6 rounded-xl shadow-md border border-gray-200"
                                >
                                    <div className="flex flex-col md:flex-row items-center">
                                        <div className="w-24 h-24 overflow-hidden rounded-lg mr-4 mb-4 md:mb-0">
                                            {item.images && item.images.length > 0 ? (
                                                <img
                                                    src={Array.isArray(item.images) ? item.images[0] : item.images}
                                                    alt={item.name}
                                                    className="w-full h-full object-cover"
                                                />
                                            ) : (
                                                <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                                                    <span className="text-gray-500 text-xs">No Image</span>
                                                </div>
                                            )}
                                        </div>

                                        <div className="flex-1 text-center md:text-left">
                                            <h3 className="text-lg font-semibold text-gray-800">{item.name}</h3>
                                            <p className="text-gray-600">${item.price}</p>
                                        </div>

                                        <div className="flex items-center space-x-3 my-4 md:my-0">
                                            <button
                                                onClick={() => handleQuantityChange(item._id, item.quantity - 1)}
                                                className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center hover:bg-gray-300 transition-colors"
                                            >
                                                -
                                            </button>
                                            <span className="text-lg font-medium w-8 text-center">{item.quantity}</span>
                                            <button
                                                onClick={() => handleQuantityChange(item._id, item.quantity + 1)}
                                                className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center hover:bg-gray-300 transition-colors"
                                            >
                                                +
                                            </button>
                                        </div>

                                        <div className="text-lg font-semibold text-gray-800">
                                            ${(item.price * item.quantity).toFixed(2)}
                                        </div>

                                        <button
                                            onClick={() => handleRemove(item._id)}
                                            className="ml-4 md:ml-8 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
                                        >
                                            Remove
                                        </button>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>

                    <div className="mt-8 p-6 bg-white rounded-xl shadow-md border border-gray-200">
                        <div className="flex justify-between items-center text-xl font-bold mb-4">
                            <span>Total:</span>
                            <span>${getCartTotal().toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-gray-600 mb-2">
                            <span>Items:</span>
                            <span>{getCartCount()}</span>
                        </div>
                        <button
                            onClick={() => setShowModal(true)}
                            className="mt-4 w-full py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition-colors transform hover:scale-[1.02] active:scale-[0.98]"
                        >
                            Send Your Order
                        </button>
                    </div>
                </div>
            )}

            {/* Order Modal */}
            <AnimatePresence>
                {showModal && (
                    <motion.div
                        className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                    >
                        <motion.div
                            className="bg-white rounded-xl shadow-2xl w-full max-w-md p-6 overflow-y-auto max-h-[90vh]"
                            initial={{ scale: 0.8, y: 20 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.8, y: 20 }}
                        >
                            <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">Order Details</h2>

                            {submitSuccess ? (
                                <div className="text-center py-8">
                                    <div className="text-5xl mb-4 text-green-500">✓</div>
                                    <h3 className="text-xl font-semibold mb-2">Order Submitted Successfully!</h3>
                                    <p className="text-gray-600">Thank you for your order. We will contact you soon.</p>
                                </div>
                            ) : (
                                <form onSubmit={(e) => { e.preventDefault(); handleSendOrder(); }}>
                                    <div className="space-y-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                                            <input
                                                type="text"
                                                name="name"
                                                value={userDetails.name}
                                                onChange={handleInputChange}
                                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                                placeholder="Enter your full name"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Email Address *</label>
                                            <input
                                                type="email"
                                                name="email"
                                                value={userDetails.email}
                                                onChange={handleInputChange}
                                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                                placeholder="Enter your email"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number *</label>
                                            <input
                                                type="tel"
                                                name="phone"
                                                value={userDetails.phone}
                                                onChange={handleInputChange}
                                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                                placeholder="Enter your phone number"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Delivery Address *</label>
                                            <textarea
                                                name="address"
                                                value={userDetails.address}
                                                onChange={handleInputChange}
                                                rows="3"
                                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                                placeholder="Enter your delivery address"
                                            ></textarea>
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Special Instructions (Optional)</label>
                                            <textarea
                                                name="note"
                                                value={userDetails.note}
                                                onChange={handleInputChange}
                                                rows="2"
                                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                                placeholder="Any special instructions for delivery"
                                            ></textarea>
                                        </div>
                                    </div>

                                    {submitError && (
                                        <div className="mt-4 p-3 bg-red-100 text-red-700 rounded-md">
                                            {submitError}
                                        </div>
                                    )}

                                    <div className="mt-6 flex space-x-3">
                                        <button
                                            type="button"
                                            onClick={() => setShowModal(false)}
                                            className="flex-1 py-2 px-4 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-100 transition-colors"
                                        >
                                            Cancel
                                        </button>
                                        <button
                                            type="submit"
                                            disabled={isSubmitting}
                                            className={`flex-1 py-2 px-4 rounded-md text-white font-medium transition-colors ${isSubmitting
                                                ? 'bg-green-400 cursor-not-allowed'
                                                : 'bg-green-600 hover:bg-green-700'
                                                }`}
                                        >
                                            {isSubmitting ? (
                                                <span className="flex items-center justify-center">
                                                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                                    </svg>
                                                    Processing...
                                                </span>
                                            ) : 'Send Order'}
                                        </button>
                                    </div>
                                </form>
                            )}
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

export default Cart;

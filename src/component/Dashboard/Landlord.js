import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { postApi, uploadImageApi, uploadVideoApi } from '../../util/helper';
import { useUser } from '../../util/Context';
import Display from './Display';

function Landlord() {
    const { user } = useUser()
    const [image, setImage] = useState(true);
    const [pix, setPix] = useState(null);
    const [video, setVideo] = useState(null)
    const [loading, setLoading] = useState(false);
    const [openImage, setOpenImage] = useState(false)
    const [openVideo, setOpenVideo] = useState(false)
    const [uploadedVideoUrl, setUploadedVideoUrl] = useState([])
    const [uploadedImageUrl, setUploadedImageUrl] = useState([]);
    const [activeTab, setActiveTab] = useState('upload');
    const fileInputRef = useRef(null);
    const [formData, setFormData] = useState({
        address: "",
        lga: "",
        state: "",
        owner: "",
        numberOfRooms: '',
        amenities: [],
        rentAmount: '',
        rentType: 'yearly',
        lawyerFee: '',
        agentFee: '',
    });


    const onSubmitImageHandler = async (e) => {
        e.preventDefault();
        console.log(pix, "pictue")
        if (!pix || pix.length === 0) {
            alert('Please select an image file');
            return;
        }

        setLoading(true);

        // Create FormData to send the image
        const formData = new FormData();
        formData.append('images', pix[0]);

        const successCallback = (response) => {
            console.log('Upload successful:', response.data);

            let newUrl = null;

            if (response.data.urls && response.data.urls.length > 0) {
                newUrl = { url: response.data.urls[0], public_id: response.data.publicId };
            } else if (response.data.url) {
                newUrl = { url: response.data.urls, public_id: response.data.publicId };
            } else if (response.data.secure_url) {
                newUrl = { url: response.data.secure_url, public_id: response.data.publicId };
            } else {
                newUrl = { url: response.data, public_id: response.data.publicId };
            }

            // Append new image to existing array
            setUploadedImageUrl(prev => [...prev, newUrl]);
            setPix(null);
            if (fileInputRef.current) {
                fileInputRef.current.value = "";
            }
            setLoading(false);
        };

        const errorCallback = (error) => {
            console.error('Upload failed:', error);
            alert('Upload failed: ' + (error.response?.data?.message || error.message || 'Unknown error'));
            setLoading(false);
        };

        const emptyCallback = () => {
            console.log('Upload returned empty response');
            setLoading(false);
        };
        console.log(formData, "form data")
        // Call the uploadImageApi function with proper parameters
        uploadImageApi(
            '/image',
            formData,
            successCallback,
            errorCallback,
            emptyCallback
        );
        setPix(null)
    };

    console.log(uploadedImageUrl, "images")

    const onSubmitVideoHandler = async (e) => {
        e.preventDefault();
        console.log(video, "video")
        if (!video || video.length === 0) {
            alert("Please select a video file");
            return;
        }

        const formData = new FormData();
        formData.append("video", video[0]);  // "video" must match backend field name

        setLoading(true);

        // Success callback
        const successCallback = (response) => {
            console.log('Video upload successful:', response.data);

            let newUrl = null
            if (response.data.urls && response.data.urls.length > 0) {
                newUrl = {
                    url: response.data.urls[0].url,
                    public_id: response.data.urls[0].public_id
                }
                setLoading(false);

                // Handle successful upload response if needed
                // e.g., store video URL in state
            };
            setUploadedVideoUrl(prev => [...prev, newUrl])
        }
        // Error callback
        const errorCallback = (error) => {
            console.error('Video upload failed:', error);
            alert('Video upload failed: ' + (error.response?.data?.message || error.message || 'Unknown error'));
            setLoading(false);
        };

        // Empty response callback
        const emptyCallback = () => {
            console.log('Video upload returned empty response');
            setLoading(false);
        };

        // Call the uploadVideoApi function with proper parameters
        uploadVideoApi(
            '/video',
            formData,
            successCallback,
            errorCallback,
            emptyCallback
        );

        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    };

    console.log(uploadedVideoUrl, "video")
    // Animation variants
    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
            },
        },
    };

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 },
    };

    const checkboxItem = {
        hidden: { opacity: 0, scale: 0.9 },
        show: { opacity: 1, scale: 1, transition: { duration: 0.3 } },
    };

    const buttonTap = {
        initial: { scale: 1 },
        tap: { scale: 0.98 },
    };

    const handleChange = (e) => {
        const { name, value, type } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: type === 'number' ? (value === '' ? '' : Number(value)) : value,
        }));
    };

    const handleAmenityChange = (amenity) => {
        setFormData((prev) => {
            const isSelected = prev.amenities.includes(amenity);
            return {
                ...prev,
                amenities: isSelected
                    ? prev.amenities.filter((item) => item !== amenity)
                    : [...prev.amenities, amenity],
            };
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const userDetail = {
            id: user.id,
            name: user.name,
            phone: user.phone,
            role: user.role
        }

        const payload = {
            address: formData.address,
            lga: formData.lga,
            state: formData.state,
            owner: user.role === "agent" ? formData.owner : null,
            numberOfRooms: Number(formData.numberOfRooms),
            amenities: formData.amenities,
            rentAmount: Number(formData.rentAmount),
            rentType: formData.rentType,
            lawyerFee: formData.lawyerFee ? Number(formData.lawyerFee) : 0,
            agentFee: formData.agentFee ? Number(formData.agentFee) : 0,
            userDetail,
            uploadedUrl: uploadedImageUrl,
            uploadedVideoUrl: uploadedVideoUrl,
            type: uploadedImageUrl.length > 0 ? "image" : "video"
        };

        console.log('Submitting:', payload);

        postApi(
            '/property',
            payload,
            (res) => {
                console.log("details saved successfully", res)
            },
            () => {
                console.log("error")
            }
        )

        setFormData({
            address: "",
            lga: "",
            state: "",
            numberOfRooms: '',
            amenities: [],
            rentAmount: '',
            rentType: 'yearly',
            lawyerFee: '',
            agentFee: '',
        })
        setUploadedImageUrl([])
        setUploadedVideoUrl([])
    };

    return (
        <div className="min-h-screen bg-gray-50 mt-[17vh] px-4 overflow-x-hidden">
            <div className="container mx-auto py-8">
                <h1 className="text-3xl font-bold text-gray-800 mb-6">{user?.role &&
                    user?.role.charAt(0).toUpperCase() +
                    user?.role.slice(1).toLowerCase()} Dashboard</h1>
                <div className="bg-white rounded-lg shadow-2xl p-6">
                    <p className="text-gray-600 font-bold">Welcome to your {user.role} dashboard. Here you can manage your rental properties.</p>
                </div>
            </div>
            <div className="flex border-b border-gray-200 mb-6">
                <button
                    className={`py-2 px-4 font-medium text-sm ${activeTab === 'upload' ? 'border-b-2 border-blue-500 text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
                    onClick={() => setActiveTab('upload')}
                >
                    Upload
                </button>
                <button
                    className={`py-2 px-4 font-medium text-sm ${activeTab === 'view' ? 'border-b-2 border-blue-500 text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
                    onClick={() => setActiveTab('view')}
                >
                    View
                </button>
            </div>

            {activeTab === "upload" &&
                <>
                    <div className="w-full px-4 flex justify-center sm:justify-start mx-auto sm:ml-20">
                        <div className="bg-white rounded-lg shadow-2xl p-6">
                            <button
                                className="rounded shadow hover:shadow-2xl shadow-gray-400 px-2 py-2 mr-3"
                                onClick={() => setImage(false)}
                            >
                                upload video
                            </button>
                            <button
                                className="rounded shadow hover:shadow-2xl shadow-gray-400 px-2 py-2"
                                onClick={() => setImage(true)}
                            >
                                upload image
                            </button>
                        </div>
                    </div>
                    <div>
                        <div className='w-full shadow-2xl rounded shadow-gray-400 py-8 px-4 mt-8'>
                            {image ? (
                                <form onSubmit={onSubmitImageHandler} className=''>
                                    <input
                                        type="file"
                                        accept="image/*"
                                        ref={fileInputRef}
                                        onChange={(e) => setPix(e.target.files)}
                                        disabled={loading}
                                        className="w-full border border-gray-300 p-2 rounded-md mb-4"
                                    />
                                    <button
                                        type="submit"
                                        disabled={loading}
                                        className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 disabled:opacity-50"
                                    >
                                        {loading ? 'Uploading...' : 'Upload Image'}
                                    </button>
                                </form>
                            ) : (
                                <form onSubmit={onSubmitVideoHandler} className="">
                                    <input
                                        type="file"
                                        accept="video/*"
                                        ref={fileInputRef}
                                        onChange={(e) => setVideo(e.target.files)}
                                        disabled={loading}
                                        className="w-full border border-gray-300 p-2 rounded-md mb-4"
                                    />

                                    <button
                                        type="submit"
                                        disabled={loading}
                                        className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 disabled:opacity-50"
                                    >
                                        {loading ? 'Uploading...' : 'Upload Video'}
                                    </button>
                                </form>
                            )}

                            {uploadedImageUrl.length > 0 && (
                                <div className="mt-8 grid gap-2 w-full">
                                    <h2
                                        className="text-xl w-full sm:w-fit py-2 px-4  rounded font-semibold mb-4 cursor-pointer hover:bg-lime-950/50 transition-colors duration-[5000] hover:text-white"
                                        onClick={() => setOpenImage(!openImage)}
                                    >{openImage ? "Close Image" : "View Uploaded Image:"}
                                    </h2>

                                    {openImage &&
                                        <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                                            {uploadedImageUrl.map((item, index) => (
                                                <div key={`item-${index}`}
                                                    className='shadow-2xl shadow-lime-600'
                                                >
                                                    <img
                                                        src={item.url}
                                                        alt="Uploaded"
                                                        className="w-full h-64 object-cover rounded-[10px] border"
                                                    />
                                                </div>
                                            ))}
                                        </div>

                                    }
                                </div>
                            )}
                            {uploadedVideoUrl.length > 0 && (
                                <div className="mt-8 grid gap-2 w-full">
                                    <h2
                                        className="text-xl w-full sm:w-fit py-2 px-4  rounded font-semibold mb-4 cursor-pointer hover:bg-lime-950/50 transition-colors duration-[5000] hover:text-white"
                                        onClick={() => setOpenVideo(!openVideo)}
                                    >{openVideo ? "Close Video" : "View Uploaded Video:"}
                                    </h2>
                                    {openVideo &&
                                        <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                                            {uploadedVideoUrl.map((item, index) => (
                                                <div
                                                    key={`item-${index}`}
                                                    className="shadow-2xl shadow-lime-600"
                                                >
                                                    <video
                                                        src={item.url}
                                                        controls
                                                        autoPlay
                                                        muted
                                                        loop
                                                        className="w-full h-64 object-cover rounded-[10px] border"
                                                    />
                                                </div>
                                            ))}
                                        </div>
                                    }

                                </div>
                            )}
                        </div>

                        <motion.form
                            onSubmit={handleSubmit}
                            className="w-full shadow-2xl rounded-lg shadow-gray-300 py-8 px-4 mt-8 bg-white relative overflow-hidden"
                            variants={container}
                            initial="hidden"
                            animate="show"
                            // Optional subtle floating effect
                            whileHover={{ y: -2 }}
                            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                        >
                            {/* Optional decorative top accent */}
                            <motion.div
                                className="h-1 bg-gradient-to-r from-blue-500 to-indigo-600 absolute top-0 left-0 right-0"
                                initial={{ scaleX: 0 }}
                                animate={{ scaleX: 1 }}
                                transition={{ delay: 0.2, duration: 0.8, ease: 'easeOut' }}
                            />

                            {/* Number of Rooms */}
                            <motion.div className="mb-6" variants={item}>
                                <label className="block text-gray-700 font-semibold mb-2">Number of Rooms</label>
                                <motion.input
                                    type="number"
                                    min="1"
                                    name="numberOfRooms"
                                    value={formData.numberOfRooms}
                                    onChange={handleChange}
                                    className="w-full border rounded-md p-2 focus:ring-2 focus:ring-blue-400 focus:border-blue-500 outline-none transition-all"
                                    placeholder="Enter number of rooms"
                                    whileFocus={{ scale: 1.01 }}
                                    transition={{ type: 'spring', stiffness: 500 }}
                                />
                            </motion.div>

                            {/* Features / Amenities */}
                            <motion.div className="mb-6" variants={item}>
                                <label className="block text-gray-700 font-semibold mb-2">Amenities</label>
                                <motion.div
                                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3"
                                    variants={container}
                                    initial="hidden"
                                    animate="show"
                                >
                                    {[
                                        "Toilet", "Kitchen", "Parking", "Store",
                                        "Garage", "Water", "Tiles", "POP", "Electricity"
                                    ].map((item) => (
                                        <motion.label
                                            key={item}
                                            className="flex items-center gap-2 p-2 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors"
                                            variants={checkboxItem}
                                            whileHover={{ backgroundColor: '#f0f9ff', x: 4 }}
                                            whileTap={{ scale: 0.98 }}
                                        >
                                            <motion.input
                                                type="checkbox"
                                                className="h-4 w-4 text-blue-600 rounded focus:ring-blue-500"
                                                checked={formData.amenities.includes(item)}
                                                onChange={() => handleAmenityChange(item)}
                                                // Optional checkbox spring toggle
                                                animate={{ scale: formData.amenities.includes(item) ? 1.1 : 1 }}
                                                transition={{ type: 'spring', stiffness: 400, damping: 10 }}
                                            />
                                            <motion.span
                                                className="text-gray-700"
                                                animate={{
                                                    color: formData.amenities.includes(item) ? '#2563eb' : '#374151',
                                                    fontWeight: formData.amenities.includes(item) ? '600' : 'normal'
                                                }}
                                            >
                                                {item}
                                            </motion.span>
                                        </motion.label>
                                    ))}
                                </motion.div>
                            </motion.div>

                            {/* Payment Details */}
                            <motion.div className="grid grid-cols-1 sm:grid-cols-2 gap-4" variants={item}>
                                {/* Rent Amount */}
                                <motion.div
                                    variants={item}
                                    whileHover={{ y: -3 }}
                                    transition={{ type: 'spring', stiffness: 400 }}
                                >
                                    <label className="block text-gray-700 font-semibold mb-2">Rent Amount</label>
                                    <motion.input
                                        type="number"
                                        name="rentAmount"
                                        value={formData.rentAmount}
                                        onChange={handleChange}
                                        className="w-full border rounded-md p-2 focus:ring-2 focus:ring-blue-400 focus:border-blue-500 outline-none"
                                        placeholder="Enter amount"
                                        whileFocus={{ borderColor: '#3b82f6' }}
                                    />
                                </motion.div>

                                {/* Rent Type */}
                                <motion.div
                                    variants={item}
                                    whileHover={{ y: -3 }}
                                    transition={{ type: 'spring', stiffness: 400 }}
                                >
                                    <label className="block text-gray-700 font-semibold mb-2">Rent Type</label>
                                    <motion.select
                                        name="rentType"
                                        value={formData.rentType}
                                        onChange={handleChange}
                                        className="w-full border rounded-md p-2 focus:ring-2 focus:ring-blue-400 focus:border-blue-500 outline-none"
                                        whileFocus={{ borderColor: '#3b82f6' }}
                                    >
                                        <option value="yearly">Per Annum</option>
                                        <option value="monthly">Monthly</option>
                                    </motion.select>
                                </motion.div>

                                {/* Lawyer Fee */}
                                <motion.div
                                    variants={item}
                                    whileHover={{ y: -3 }}
                                    transition={{ type: 'spring', stiffness: 400 }}
                                >
                                    <label className="block text-gray-700 font-semibold mb-2">Lawyer Fee</label>
                                    <motion.input
                                        type="number"
                                        name="lawyerFee"
                                        value={formData.lawyerFee}
                                        onChange={handleChange}
                                        className="w-full border rounded-md p-2 focus:ring-2 focus:ring-blue-400 focus:border-blue-500 outline-none"
                                        placeholder="Enter lawyer fee"
                                    />
                                </motion.div>

                                {/* Agent Fee */}
                                <motion.div
                                    variants={item}
                                    whileHover={{ y: -3 }}
                                    transition={{ type: 'spring', stiffness: 400 }}
                                >
                                    <label className="block text-gray-700 font-semibold mb-2">Agent Fee</label>
                                    <motion.input
                                        type="number"
                                        name="agentFee"
                                        value={formData.agentFee}
                                        onChange={handleChange}
                                        className="w-full border rounded-md p-2 focus:ring-2 focus:ring-blue-400 focus:border-blue-500 outline-none"
                                        placeholder="Enter agent fee"
                                    />
                                </motion.div>
                                <motion.div
                                    variants={item}
                                    whileHover={{ y: -3 }}
                                    transition={{ type: 'spring', stiffness: 400 }}
                                >
                                    <label className="block text-gray-700 font-semibold mb-2">Address of Property</label>
                                    <motion.input
                                        type="text"
                                        name="address"
                                        value={formData.address}
                                        onChange={handleChange}
                                        className="w-full border rounded-md p-2 focus:ring-2 focus:ring-blue-400 focus:border-blue-500 outline-none"
                                        placeholder="Enter address here"
                                    />
                                </motion.div>
                                <motion.div
                                    variants={item}
                                    whileHover={{ y: -3 }}
                                    transition={{ type: 'spring', stiffness: 400 }}
                                >
                                    <label className="block text-gray-700 font-semibold mb-2">Local Government Area</label>
                                    <motion.input
                                        type="text"
                                        name="lga"
                                        value={formData.lga}
                                        onChange={handleChange}
                                        className="w-full border rounded-md p-2 focus:ring-2 focus:ring-blue-400 focus:border-blue-500 outline-none"
                                        placeholder="Enter LGA here"
                                    />
                                </motion.div>
                                <motion.div
                                    variants={item}
                                    whileHover={{ y: -3 }}
                                    transition={{ type: 'spring', stiffness: 400 }}
                                >
                                    <label className="block text-gray-700 font-semibold mb-2">state</label>
                                    <motion.input
                                        type="text"
                                        name="state"
                                        value={formData.state}
                                        onChange={handleChange}
                                        className="w-full border rounded-md p-2 focus:ring-2 focus:ring-blue-400 focus:border-blue-500 outline-none"
                                        placeholder="Enter State here"
                                    />
                                </motion.div>

                                {user.role === "agent" &&
                                    <motion.div
                                        variants={item}
                                        whileHover={{ y: -3 }}
                                        transition={{ type: 'spring', stiffness: 400 }}
                                    >
                                        <label className="block text-gray-700 font-semibold mb-2">Owner</label>
                                        <motion.input
                                            type="text"
                                            name="owner"
                                            value={formData.owner}
                                            onChange={handleChange}
                                            className="w-full border rounded-md p-2 focus:ring-2 focus:ring-blue-400 focus:border-blue-500 outline-none"
                                            placeholder="Enter name of owner"
                                        />
                                    </motion.div>
                                }
                            </motion.div>

                            {/* Submit Button */}
                            <motion.button
                                type="submit"
                                className="mt-8 w-full bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-3.5 rounded-lg font-semibold shadow-md hover:shadow-lg transition-shadow"
                                variants={buttonTap}
                                whileHover={{ scale: 1.02, boxShadow: '0 10px 25px -5px rgba(59, 130, 246, 0.4)' }}
                                whileTap={{ scale: 0.98 }}
                            // Optional loading state animation later
                            >
                                Submit Property
                            </motion.button>

                            {/* Optional: Success feedback animation on submit (demo) */}
                            {formData.numberOfRooms && (
                                <AnimatePresence>
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0 }}
                                        className="mt-4 text-sm text-green-600 font-medium flex items-center"
                                    >
                                        <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                        </svg>
                                        Form updated
                                    </motion.div>
                                </AnimatePresence>
                            )}
                        </motion.form>
                    </div>

                </>
            }
            {activeTab === "view" &&
                <Display />
            }
        </div>
    );
}

export default Landlord

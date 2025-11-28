import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { postApi } from "../util/helper";
import { useNavigate } from "react-router-dom";
import { useUser } from "../util/Context";

export default function RegistrationModal({ role, onClose }) {
    const colors = {
        landlord: "#55453A",
        tenant: "#A26123",
        agent: "#7f860e",
        seller: "#B9AA9B",
    };

    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        address: "",
        // email: "",
        password: "",
    });

    const [errors, setErrors] = useState({});
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const { user, login } = useUser();

    useEffect(() => {
        if (error || success) {
            const timer = setTimeout(() => {
                setError('');
                setSuccess('');
            }, 3000);
            return () => clearTimeout(timer);
        }
    }, [error, success]);

    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const validateForm = () => {
        const newErrors = {};

        if (!formData.name.trim()) {
            newErrors.name = "Name is required";
        }

        if (!formData.phone.trim()) {
            newErrors.phone = "Phone number is required";
        }

        if (!formData.address.trim()) {
            newErrors.address = "Address is required";
        }

        if (!formData.password.trim()) {
            newErrors.password = "Password is required";
        } else if (formData.password.length < 6) {
            newErrors.password = "Password must be at least 6 characters";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsLoading(true);

        if (validateForm()) {
            // Prepare the registration data with role
            const registrationData = {
                ...formData,
                role: role.toLowerCase() // Send the role to backend
            };

            postApi(
                "/account/signup",
                registrationData,
                (res) => {
                    console.log(res, "Registration success");
                    if (res.status === 200) {
                        const { user, assessToken, refreshToken } = res.data;
                        login(user, assessToken);
                        setSuccess(res.data.message || "Registration successful!");
                        setIsLoading(false);
                        localStorage.setItem("refreshToken", refreshToken);

                        navigate('/dashboard');
                        onClose();
                    }
                },
                (err) => {
                    console.log(err, "Registration error");
                    setError(err.response?.data?.message || "Registration failed. Please try again.");
                    setIsLoading(false);
                }
            );
        } else {
            setIsLoading(false);
        }
    };

    if (success) {
        setTimeout(() => setSuccess(''), 3000);
    }

    if (error) {
        setTimeout(() => setError(''), 3000);
    }

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-[9999]">
            {error && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
                    {error}
                </div>
            )}
            {success && (
                <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">
                    {success}
                </div>
            )}

            <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.3 }}
                className="bg-white w-[400px] p-6 rounded-xl shadow-xl"
            >
                <h2 className="text-2xl font-bold mb-4 text-center">
                    Register as {role}
                </h2>

                <form className="space-y-3" onSubmit={handleSubmit}>
                    <input
                        type="text"
                        placeholder="Full Name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full p-2 border rounded"
                    />
                    {errors.name && (
                        <p className="text-red-500 text-xs">{errors.name}</p>
                    )}

                    {/* <input
                        type="email"
                        placeholder="Email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full p-2 border rounded"
                    />
                    {errors.email && (
                        <p className="text-red-500 text-xs">{errors.email}</p>
                    )} */}

                    <input
                        type="text"
                        placeholder="Phone Number"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full p-2 border rounded"
                    />
                    {errors.phone && (
                        <p className="text-red-500 text-xs">{errors.phone}</p>
                    )}

                    <input
                        type="text"
                        placeholder="Address"
                        name="address"
                        value={formData.address}
                        onChange={handleChange}
                        className="w-full p-2 border rounded"
                    />
                    {errors.address && (
                        <p className="text-red-500 text-xs">{errors.address}</p>
                    )}

                    <input
                        type="password"
                        placeholder="Password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        className="w-full p-2 border rounded"
                    />
                    {errors.password && (
                        <p className="text-red-500 text-xs">{errors.password}</p>
                    )}

                    <button
                        type="submit"
                        disabled={isLoading}
                        style={{ backgroundColor: colors[role] }}
                        className={`w-full text-white p-2 rounded mt-4 hover:bg-opacity-90 transition ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
                    >
                        {isLoading ? 'Registering...' : 'Register'}
                    </button>
                </form>

                <button
                    className="mt-4 w-full text-gray-700 underline"
                    onClick={onClose}
                >
                    Close
                </button>
            </motion.div>
        </div>
    );
}

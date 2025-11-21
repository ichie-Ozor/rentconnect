import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { uploadImageApi, postApi, getApi, deleteItemAPI, updateItemAPI } from '../util/helper';

const DashboardUpload = () => {
    const [files, setFiles] = useState([]); // File objects
    const [previews, setPreviews] = useState([]); // preview urls
    const [form, setForm] = useState({
        name: '',
        category: 'carousel',
        description: ''
    });
    const [loading, setLoading] = useState(false);
    const [progress, setProgress] = useState(0);
    const [products, setProducts] = useState([]);
    const [carouselItems, setCarouselItems] = useState([]);
    // const [orders, setOrders] = useState([]);
    const [editingItem, setEditingItem] = useState(null);
    const [activeTab, setActiveTab] = useState('all');
    // const [activeNavTab, setActiveNavTab] = useState('upload')
    const navigate = useNavigate();

    // Fetch products, carousel items, and orders from the backend
    useEffect(() => {
        if (activeTab === 'products') {
            fetchProducts();
        } else if (activeTab === 'carousel') {
            fetchCarouselItems();
        } else {
            // activeTab === 'all'
            fetchProducts();
            fetchCarouselItems();
        }
        // fetchOrders();
    }, [activeTab]);

    const fetchProducts = () => {
        getApi('/product',
            (response) => {
                console.log(response.data.products, "response for product")
                const productItems = response.data.products
                const productsList = productItems.filter((item) => item.category === "product");
                setProducts(productsList);
            },
            (err) => {
                console.error('Error fetching products:', err);
                // alert('Error fetching products');
            },
            () => {
                console.log('Empty response from fetch products');
            }
        );
    };

    const fetchCarouselItems = () => {
        getApi('/product',
            (response) => {
                console.log(response.data.products, "response from carousel")
                const productItems = response.data.products
                const carouselList = productItems.filter((item) => item.category === "carousel");

                setCarouselItems(carouselList);
            },
            (err) => {
                console.error('Error fetching carousel items:', err);
                alert('Error fetching carousel items');
            },
            () => {
                console.log('Empty response from fetch carousel');
            }
        );
    };


    const handleFilesChange = (e) => {
        const selected = Array.from(e.target.files);
        setFiles(selected);
        setPreviews(selected.map(f => URL.createObjectURL(f)));
    };

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = (e) => {
        if (e) e.preventDefault();
        if (files.length === 0) return alert('Please select at least one image');

        setLoading(true);
        setProgress(0);

        // Create FormData for image upload
        const data = new FormData();
        files.forEach(f => data.append('images', f));
        console.log(data, "dataffff")
        // Upload images using uploadApi
        uploadImageApi(
            '/image',
            data,
            (uploadRes) => {
                // Handle upload success
                if (!uploadRes.data.success) {
                    alert('Image upload failed');
                    setLoading(false);
                    setProgress(0);
                    return;
                }

                const imageUrls = uploadRes.data.urls;
                console.log(imageUrls, "image url");

                if (form.category === 'product') {
                    // Prepare product payload
                    const payload = {
                        name: form.name,
                        price: 0, // Set price to 0 since we're removing price requirement
                        description: form.description,
                        category: form.category,
                        imageUrls
                    };
                    console.log(payload, "product payload");

                    // Save product using postApi
                    postApi(
                        '/product',
                        payload,
                        (saveRes) => {
                            // Handle product save success
                            if (saveRes.data.success) {
                                alert('Product saved successfully!');
                                // Reset form
                                setFiles([]);
                                setPreviews([]);
                                setForm({ name: '', category: 'carousel', description: '' });
                                // Fetch updated items
                                fetchProducts();
                                fetchCarouselItems();
                            } else {
                                alert('Save failed');
                            }
                            setLoading(false);
                            setProgress(0);
                        },
                        (err) => {
                            // Handle product save error
                            console.error('Product save error:', err);
                            alert('Error: ' + (err.response?.data?.message || err.message));
                            setLoading(false);
                            setProgress(0);
                        },
                        () => {
                            // Handle empty product save response
                            alert('Empty response from product save');
                            setLoading(false);
                            setProgress(0);
                        }
                    );
                } else {
                    // Prepare carousel item payload
                    const payload = {
                        name: form.name,
                        category: form.category,
                        imageUrls
                    };
                    console.log(payload, "carousel payload");

                    // Save carousel item using postApi
                    postApi(
                        '/product', // Using product endpoint since carousel endpoint might not exist
                        payload,
                        (saveRes) => {
                            // Handle carousel item save success
                            if (saveRes.data.success) {
                                alert('Carousel item saved successfully!');
                                // Reset form
                                setFiles([]);
                                setPreviews([]);
                                setForm({ name: '', category: 'carousel', description: '' });
                                // Fetch updated items
                                fetchCarouselItems();
                            } else {
                                alert('Save failed');
                            }
                            setLoading(false);
                            setProgress(0);
                        },
                        (err) => {
                            // Handle carousel item save error
                            console.error('Carousel item save error:', err);
                            alert('Error: ' + (err.response?.data?.message || err.message));
                            setLoading(false);
                            setProgress(0);
                        },
                        () => {
                            // Handle empty carousel item save response
                            alert('Empty response from carousel save');
                            setLoading(false);
                            setProgress(0);
                        }
                    );
                }
            },
            (err) => {
                // Handle upload error
                console.error('Upload error:', err);
                alert('Error: ' + (err.response?.data?.message || err.message));
                setLoading(false);
                setProgress(0);
            },
            () => {
                // Handle empty upload response
                alert('Empty response from upload');
                setLoading(false);
                setProgress(0);
            },
            (evt) => {
                // Upload progress callback
                const percent = Math.round((evt.loaded * 100) / evt.total);
                setProgress(percent);
            }
        );
    };

    const handleUpdate = () => {
        if (!editingItem) return;
        console.log(editingItem, "edit item")
        if (files.length > 0) {
            // If new files were selected, upload them first
            setLoading(true);
            setProgress(0);

            const data = new FormData();
            files.forEach(f => data.append('images', f));
            console.log(data, "edit data", files)
            // Upload images using uploadApi
            uploadImageApi(
                '/image',
                data,
                (uploadRes) => {

                    if (!uploadRes.data.success) {
                        alert('Image upload failed');
                        setLoading(false);
                        setProgress(0);
                        return;
                    }

                    const images = uploadRes.data.urls[0];
                    console.log(uploadRes, "uploadssssss", images, form)
                    // Update item
                    updateItemAPI(
                        `/product/${editingItem._id}`,
                        {
                            name: form.name,
                            price: 0, // Set price to 0 since we're removing price requirement
                            description: form.category === 'product' ? form.description : '',
                            images
                        },
                        (response) => {
                            // The updateItemAPI returns the raw response, so we assume success if no error was thrown
                            console.log(response, "response")
                            alert('Item updated successfully!');
                            setEditingItem(null);
                            setFiles([]);
                            setPreviews([]);
                            setForm({ name: '', category: 'carousel', description: '' });
                            fetchProducts();
                            fetchCarouselItems();
                            setLoading(false);
                            setProgress(0);
                        },
                        (err) => {
                            console.log('Update error:', err);
                            alert('Error updating item');
                            setLoading(false);
                            setProgress(0);
                        }
                    );
                },
                (err) => {
                    console.error('Upload error:', err);
                    alert('Error: ' + (err.response?.data?.message || err.message));
                    setLoading(false);
                    setProgress(0);
                },
                () => {
                    alert('Empty response from upload');
                    setLoading(false);
                    setProgress(0);
                },
                (evt) => {
                    const percent = Math.round((evt.loaded * 100) / evt.total);
                    setProgress(percent);
                }
            );
        } else {
            // Update without new images
            updateItemAPI(
                `/product/${editingItem._id}`,
                {
                    name: form.name,
                    price: 0, // Set price to 0 since we're removing price requirement
                    description: form.category === 'product' ? form.description : ''
                },
                (response) => {
                    // The updateItemAPI returns the raw response, so we assume success if no error was thrown
                    alert('Item updated successfully!');
                    setEditingItem(null);
                    setForm({ name: '', category: 'carousel', description: '' });
                    fetchProducts();
                    fetchCarouselItems();
                },
                (err) => {
                    console.error('Update error:', err);
                    alert('Error updating item');
                }
            );
        }
    };

    const handleDelete = (itemId, isProduct = true) => {
        console.log(itemId, "item to delte", isProduct)
        if (!window.confirm('Are you sure you want to delete this item?')) {
            return;
        }

        deleteItemAPI(
            `/product/${itemId}`,
            { id: itemId },
            (response) => {
                console.log(response, "delte response")
                if (response.data.success) {
                    alert(`${isProduct ? 'Product' : 'Carousel item'} deleted successfully!`);
                    fetchProducts();
                    fetchCarouselItems();
                } else {
                    alert('Delete failed');
                }
            },
            (err) => {
                console.error('Delete error:', err);
                alert('Error deleting item');
            }
        );
    };

    const handleEdit = (item) => {
        setEditingItem(item);
        // Determine if it's a product or carousel based on presence of price
        const isProduct = (item.price && item.price > 0) || item.category === 'product';
        console.log(item, "edit function", isProduct)
        setForm({
            name: item.name,
            category: isProduct ? 'product' : 'carousel',
            description: isProduct ? item.description || '' : ''
        });
        setPreviews(item.imageUrls || []);
        // updateItemAPI()
    };

    const handleCancelEdit = () => {
        setEditingItem(null);
        setForm({ name: '', category: 'carousel', description: '' });
        setFiles([]);
        setPreviews([]);
    };

    const currentItems = activeTab === 'products' ? products :
        activeTab === 'carousel' ? carouselItems :
            [...products, ...carouselItems];

    return (
        <div className="max-w-6xl mx-auto p-6">
            <h2 className="text-3xl font-bold mb-6 text-center text-gray-800">Dashboard Management</h2>
            <div onClick={() => navigate('/home')}>
                <button className="mb-6 px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600 transition-colors">
                    Back to Home
                </button>
            </div>


            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="grid grid-cols-1 lg:grid-cols-2 gap-8"
            >
                {/* Upload Form */}
                <motion.div
                    className="bg-white p-6 rounded-xl shadow-lg border border-gray-200"
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.1 }}
                >
                    <h3 className="text-xl font-semibold mb-4 text-gray-700">
                        {editingItem ? 'Edit Item' : 'Add New Item'}
                    </h3>

                    <form onSubmit={(e) => { e.preventDefault(); editingItem ? handleUpdate() : handleSubmit(); }}>
                        <div className="mb-4">
                            <label className="block mb-2 font-medium text-gray-700">Category</label>
                            <select
                                name="category"
                                value={form.category}
                                onChange={handleChange}
                                className="w-full border border-gray-300 p-2 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                disabled={editingItem} // Disable category selection when editing
                            >
                                <option value="carousel">Carousel</option>
                                <option value="product">Product</option>
                            </select>
                        </div>

                        <div className="mb-4">
                            <label className="block mb-2 font-medium text-gray-700">Name</label>
                            <input
                                name="name"
                                value={form.name}
                                onChange={handleChange}
                                className="w-full border border-gray-300 p-2 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                required
                            />
                        </div>

                        {form.category === 'product' && (
                            <>
                                <div className="mb-4">
                                    <label className="block mb-2 font-medium text-gray-700">Description</label>
                                    <textarea
                                        name="description"
                                        value={form.description}
                                        onChange={handleChange}
                                        className="w-full border border-gray-300 p-2 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 h-20"
                                    />
                                </div>
                            </>
                        )}

                        <div className="mb-4">
                            <label className="block mb-2 font-medium text-gray-700">Image</label>
                            <input
                                type="file"
                                accept="image/*"
                                onChange={handleFilesChange}
                                disabled={loading}
                                className="w-full border border-gray-300 p-2 rounded-md"
                                multiple={form.category === 'product'} // Allow multiple images for products
                            />
                            <p className="text-sm text-gray-500 mt-1">
                                {form.category === 'product' ? 'Upload images for the product' : 'Upload image for the carousel'}
                            </p>
                        </div>

                        {previews.length > 0 && (
                            <motion.div
                                className="mb-4"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                            >
                                <div className="mt-2 grid grid-cols-3 gap-2">
                                    {previews.map((src, i) => (
                                        <div key={i} className="w-full h-24 overflow-hidden rounded-lg border border-gray-200">
                                            <img src={src} alt={`preview-${i}`} className="w-full h-full object-cover" />
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        )}

                        {loading && (
                            <div className="mb-4">
                                <div className="text-sm mb-1 text-gray-700">Uploading: {progress}%</div>
                                <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
                                    <motion.div
                                        style={{ width: `${progress}%` }}
                                        className="h-full bg-blue-600 rounded-full"
                                        initial={{ width: 0 }}
                                        animate={{ width: `${progress}%` }}
                                        transition={{ duration: 0.3 }}
                                    ></motion.div>
                                </div>
                            </div>
                        )}

                        <div className="flex space-x-3">
                            <button
                                type="submit"
                                disabled={loading}
                                className={`flex-1 py-2 rounded-md text-white ${loading ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'
                                    } transition-colors`}
                            >
                                {loading ? 'Processing...' : editingItem ? 'Update Item' : 'Add Item'}
                            </button>

                            {editingItem && (
                                <button
                                    type="button"
                                    onClick={handleCancelEdit}
                                    className="px-4 py-2 rounded-md bg-gray-300 hover:bg-gray-400 text-gray-800 transition-colors"
                                >
                                    Cancel
                                </button>
                            )}
                        </div>
                    </form>
                </motion.div>

                {/* Items or Orders Display */}
                <motion.div
                    className="bg-white p-6 rounded-xl shadow-lg border border-gray-200"
                    initial={{ x: 20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                >
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="text-xl font-semibold text-gray-700">
                            {activeTab === 'orders' ? 'Customer Orders' : 'Items'}
                        </h3>

                        <div className="flex space-x-2">
                            <button
                                onClick={() => setActiveTab('all')}
                                className={`px-3 py-1 rounded-md ${activeTab === 'all' ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
                            >
                                All
                            </button>
                            <button
                                onClick={() => setActiveTab('products')}
                                className={`px-3 py-1 rounded-md ${activeTab === 'products' ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
                            >
                                Products
                            </button>
                            <button
                                onClick={() => setActiveTab('carousel')}
                                className={`px-3 py-1 rounded-md ${activeTab === 'carousel' ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
                            >
                                Carousel
                            </button>
                        </div>
                    </div>
                    <>
                        <div className="mb-4">
                            <p className="text-gray-600">
                                Showing {currentItems.length} item{currentItems.length !== 1 ? 's' : ''}
                                {activeTab !== 'all' && ` in ${activeTab}`}
                            </p>
                        </div>

                        <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
                            <AnimatePresence>
                                {currentItems.map((item) => (
                                    <motion.div
                                        key={item._id}
                                        layout
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -20 }}
                                        className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow w-full"
                                    >
                                        <div className="flex gap-2">
                                            {item.images && item.images.length > 0 ? (
                                                <img
                                                    src={item.images}
                                                    alt={item.name}
                                                    className="w-16 h-16 object-cover rounded-md mr-"
                                                />
                                            ) : (
                                                <div className="w-16 h-16 bg-gray-200 rounded-md mr- flex items-center justify-center">
                                                    <span className="text-gray-500 text-xs">No Image</span>
                                                </div>
                                            )}

                                            <div className="flex-1 w-[50%]">
                                                <h4 className="font-semibold text-gray-800">{item.name}</h4>
                                                {/* {item.price && item.price > 0 && (
                                                    <p className="text-sm text-gray-600">Price: ${item.price}</p>
                                                )} */}
                                                {item.description && (
                                                    <p className="text-sm text-gray-600 truncate">{item.description}</p>
                                                )}
                                                <p className="text-xs text-gray-500">{item.category === "product" ? "Product Item" : "Carousel Item"}</p>
                                            </div>

                                            <div className="flex space-x-2 w-[30%]">
                                                <button
                                                    onClick={() => handleEdit(item)}
                                                    className="px-3 py-1 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors text-sm"
                                                >
                                                    Edit
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(item._id, !!(item.price && item.price > 0))}
                                                    className="px-3 py-1 bg-red-500 text-white rounded-md hover:bg-red-600 transition-colors text-sm"
                                                >
                                                    Delete
                                                </button>
                                            </div>
                                        </div>
                                        {item.images && item.images.length > 1 && (
                                            <div className="mt-2 grid grid-cols-4 gap-1">
                                                {item.images.slice(1).map((url, idx) => (
                                                    <img
                                                        key={idx}
                                                        src={url}
                                                        alt={`${item.name}-${idx}`}
                                                        className="w-full h-12 object-cover rounded-md"
                                                    />
                                                ))}
                                            </div>
                                        )}
                                    </motion.div>
                                ))}
                            </AnimatePresence>

                            {currentItems.length === 0 && (
                                <motion.p
                                    className="text-gray-500 text-center py-4"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                >
                                    No {activeTab === 'all' ? 'items' : activeTab} found
                                </motion.p>
                            )}
                        </div>
                    </>

                </motion.div>
            </motion.div>
        </div>
    );
};

export default DashboardUpload;

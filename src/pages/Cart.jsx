import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaTrash, FaHeart, FaMinus, FaPlus, FaCheckCircle, FaShoppingCart } from 'react-icons/fa';
import { ShopContext } from '../context/ShopContext';


const formatPrice = (price) => {
    if (typeof price !== 'number' || price === null || isNaN(price)) {
        return `Rs. 0`; 
    }
    return `Rs. ${price.toLocaleString('en-IN')}`;
};

const Cart = () => {
    const navigate = useNavigate();
    

    const { 
        cartItems, 
        setCartItems, 
    } = useContext(ShopContext); 
    
    const [showSuccessModal, setShowSuccessModal] = useState(false);


    const subTotal = cartItems.reduce((acc, item) => acc + (item.price || 0) * item.quantity, 0);
    const deliveryCharge = 0;
    const totalPayable = subTotal + deliveryCharge;


    const updateQuantity = (id, change) => {
        setCartItems(items =>
            items.map(item => {
                if (item.id === id) {
                    const newQty = item.quantity + change;
                    return { ...item, quantity: Math.max(0, newQty) }; 
                }
                return item;
            }).filter(item => item.quantity > 0)
        );
    };


    const removeItem = (id) => {
        setCartItems(items => items.filter(item => item.id !== id));
    };


    const handleCheckout = () => {
        setShowSuccessModal(true);
        setCartItems([]);
    };


    const handleCloseModal = () => {
        setShowSuccessModal(false);
        navigate('/');
    };


    if (cartItems.length === 0 && !showSuccessModal) {
        return (
            <div className="min-h-screen pt-24 px-4 flex flex-col items-center justify-center text-center">
                <div className="bg-gray-100 p-6 rounded-full mb-4">
                    <FaShoppingCart className="w-12 h-12 text-gray-400" />
                </div>
                <h2 className="text-2xl font-bold text-gray-800 mb-2">Your Cart is Empty</h2>
                <p className="text-gray-500 mb-6">Looks like you haven't added anything yet.</p>
                <Link to="/" className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                    Continue Shopping
                </Link>
            </div>
        );
    }

    return (
        <section className="min-h-screen pt-24 pb-12 px-4 md:px-10 max-w-7xl mx-auto relative">
            <h1 className="text-3xl font-bold text-gray-900 mb-8">My Carts</h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                
               
                <div className="lg:col-span-2 space-y-6">
                    <div className="border-t border-gray-200"></div>

                    {cartItems.map((item) => (
                        <div key={item.id} className="flex flex-col sm:flex-row gap-6 border-b border-gray-200 pb-6">
                           
                            <div className="w-full sm:w-32 h-32 bg-gray-50 rounded-lg flex items-center justify-center shrink-0">
                                <img src={item.image} alt={item.name} className="max-h-full max-w-full object-contain p-2" />
                            </div>

                            
                            <div className="flex-1">
                                <h3 className="text-xl font-semibold text-gray-800">{item.name}</h3>
                                <p className="text-sm text-gray-500 mt-1">
                                    Color : <span className="text-gray-700 font-medium">{item.color || 'N/A'}</span> &nbsp;|&nbsp; 
                                    Size : <span className="text-gray-700 font-medium">{item.size || 'N/A'}</span>
                                </p>

                                
                                <div className="mt-4 flex items-center">
                                    <div className="flex items-center border border-gray-300 rounded">
                                        <button 
                                            onClick={() => updateQuantity(item.id, -1)}
                                            className="px-3 py-1 text-gray-600 hover:bg-gray-100 border-r border-gray-300"
                                            disabled={item.quantity <= 1} 
                                        >
                                            <FaMinus className="w-3 h-3" />
                                        </button>
                                        <span className="px-4 py-1 text-gray-800 font-medium">{item.quantity}</span>
                                        <button 
                                            onClick={() => updateQuantity(item.id, 1)}
                                            className="px-3 py-1 text-gray-600 hover:bg-gray-100 border-l border-gray-300"
                                        >
                                            <FaPlus className="w-3 h-3" />
                                        </button>
                                    </div>
                                </div>

                                <p className="mt-4 text-gray-600">
                                    Price : <span className="font-semibold text-gray-900">{formatPrice(item.price)}</span>
                                </p>
                            </div>
                        </div>
                    ))}

                   
                    <div className="flex justify-between items-center pt-2">
                        <div className="flex gap-4">
                            <button className="flex items-center gap-2 text-gray-500 hover:text-red-500 transition-colors border px-4 py-2 rounded">
                                <FaHeart /> 
                            </button>
                            <button 
                                onClick={() => cartItems.length > 0 && removeItem(cartItems[0].id)} 
                                className="flex items-center gap-2 text-gray-500 hover:text-red-500 transition-colors border px-4 py-2 rounded"
                            >
                                <FaTrash />
                            </button>
                        </div>
                        <p className="text-lg font-bold text-gray-800">
                            Sub-Total : <span className="text-blue-600">{formatPrice(subTotal)}</span>
                        </p>
                    </div>
                    
                    <div className="flex justify-end pt-4">
                        <Link 
                            to="/" 
                            className="bg-cyan-500 text-white px-8 py-3 rounded-full font-bold hover:bg-cyan-600 transition-colors shadow-md"
                        >
                            Continue Shopping
                        </Link>
                    </div>
                </div>

                
                <div className="lg:col-span-1">
                    <div className="bg-gray-50 rounded-xl p-6 border border-gray-200 sticky top-24">
                        <h2 className="text-2xl font-bold text-gray-900 mb-6">Order Summary</h2>
                        
                        <div className="space-y-4 mb-6">
                            <div className="flex justify-between text-gray-600">
                                <span>Selected {cartItems.length} item(s) Price</span>
                                <span className="font-semibold text-gray-900">{formatPrice(subTotal)}</span>
                            </div>
                            <div className="flex justify-between text-gray-600">
                                <span>Delivery</span>
                                <span className="font-semibold text-gray-900">{formatPrice(deliveryCharge)}</span>
                            </div>
                        </div>

                        <div className="border-t border-gray-300 pt-4 mb-6">
                            <div className="flex justify-between items-center">
                                <span className="text-lg font-bold text-gray-900">Total Payable</span>
                                <span className="text-xl font-extrabold text-gray-900">{formatPrice(totalPayable)}</span>
                            </div>
                        </div>

                        <button 
                            onClick={handleCheckout}
                            disabled={cartItems.length === 0}
                            className={`w-full text-white py-4 rounded-full font-bold text-lg transition-colors shadow-lg ${
                                cartItems.length === 0 
                                ? 'bg-gray-400 cursor-not-allowed' 
                                : 'bg-blue-600 hover:bg-blue-700'
                            }`}
                        >
                            Checkout
                        </button>
                    </div>
                </div>
            </div>

            
            {showSuccessModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-fade-in">
                    <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full text-center transform transition-all scale-100">
                        <div className="mx-auto flex items-center justify-center h-20 w-20 rounded-full bg-green-100 mb-6">
                            <FaCheckCircle className="h-10 w-10 text-green-600" />
                        </div>
                        
                        <h3 className="text-2xl font-bold text-gray-900 mb-2">Thank You!</h3>
                        <p className="text-gray-500 mb-8">
                            Your order has been placed successfully. We hope you enjoy your purchase!
                        </p>

                        <button
                            onClick={handleCloseModal}
                            className="w-full bg-emerald-600 text-white py-3 rounded-lg font-semibold hover:bg-emerald-700 transition-colors"
                        >
                            Continue Shopping
                        </button>
                    </div>
                </div>
            )}
        </section>
    );
};

export default Cart;
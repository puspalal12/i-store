import React, { useState, useContext } from 'react'; 
import { FaHeart, FaExchangeAlt } from 'react-icons/fa';
import { FaMinus, FaPlus } from 'react-icons/fa6'; 
import { ShopContext } from '../context/ShopContext';


const formatPrice = (price) => {
    if (typeof price !== 'number' || price === null || isNaN(price)) return "Price TBA";
    return `Rs. ${price.toLocaleString('en-IN')}`; 
};


const ProductCard = ({ product }) => {
    
   
    const { addToCart } = useContext(ShopContext); 
    
    const [quantity, setQuantity] = useState(1);

    const outOfStock = product.priceNPR === null; 

    const increaseQuantity = () => {
        setQuantity(prev => prev + 1);
    };

    const decreaseQuantity = () => {
        setQuantity(prev => Math.max(1, prev - 1)); 
    };

    
    const handleAddToCart = () => {
        if (outOfStock) return;
        
        
        const itemToAdd = {
            id: product.id,
            name: product.name,
            
            price: product.priceNPR, 
            image: product.image,
            
        };

        
        for (let i = 0; i < quantity; i++) {
            addToCart(itemToAdd);
        }
        
        alert(`Successfully added ${quantity} x ${product.name} to the cart!`);
    };

    return (
        <section className="min-h-screen pt-10 pb-12 px-4 md:px-10 max-w-7xl mx-auto">
            <div className="bg-white rounded-xl shadow-2xl p-4 md:p-8 lg:p-10 border border-gray-100">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                    
                    
                    <div className="flex flex-col items-center">
                        <div className="w-full max-w-lg bg-gray-50 rounded-lg p-6 shadow-inner">
                            <img 
                                src={product.image} 
                                alt={product.name} 
                                className="w-full h-auto object-contain"
                            />
                        </div>
                    </div>

                    
                    <div>
                        
                        
                        <div className="flex items-center gap-2 mb-2">
                            <span className="text-sm font-bold px-2 py-0.5 rounded-full bg-emerald-500 text-white">
                                EMI Available
                            </span>
                            <span className={`text-xs font-semibold px-2 py-0.5 rounded ${outOfStock ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'}`}>
                                {outOfStock ? 'Out of Stock' : 'In Stock'}
                            </span>
                        </div>
                        
                        <h1 className="text-4xl font-extrabold text-gray-900 mb-2">
                            {product.name}
                        </h1>
                        <p className="text-lg text-gray-600 mb-4">
                            Brand: <span className="font-semibold text-gray-800">Apple</span>
                        </p>
                        
                        
                        <div className="mb-6 border-y py-4">
                            <p className="text-sm text-gray-500">List Price: <span className="line-through">{formatPrice(product.priceNPR ? product.priceNPR + 10000 : null)}</span></p>
                            <p className="text-5xl font-extrabold text-emerald-950">
                                Price: {formatPrice(product.priceNPR)}
                            </p>
                        </div>
                        
                        
                        <h2 className="text-xl font-bold text-gray-800 mb-2">Description</h2>
                        <p className="text-gray-700 mb-8 leading-relaxed">
                            {product.description}
                        </p>

                        
                        <div className="flex flex-col sm:flex-row items-center gap-4 mb-6">
                            
                            
                            <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden w-full sm:w-auto">
                                <button 
                                    onClick={decreaseQuantity} 
                                    disabled={quantity <= 1}
                                    className="p-3 text-gray-600 hover:bg-gray-100 disabled:opacity-50 transition-colors"
                                >
                                    <FaMinus className="w-3 h-3" />
                                </button>
                                <input 
                                    type="text" 
                                    value={quantity} 
                                    readOnly 
                                    className="w-10 text-center text-lg font-semibold border-x-0 border-gray-300 focus:outline-none"
                                />
                                <button 
                                    onClick={increaseQuantity} 
                                    className="p-3 text-gray-600 hover:bg-gray-100 transition-colors"
                                >
                                    <FaPlus className="w-3 h-3" />
                                </button>
                            </div>
                            
                            
                            <button 
                                onClick={handleAddToCart}
                                disabled={outOfStock}
                                className={`flex-1 px-8 py-3 text-lg font-bold text-white rounded-lg transition-colors w-full sm:w-auto ${
                                    outOfStock ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'
                                }`}
                            >
                                Add To Cart
                            </button>
                        </div>
                        
                        
                        <div className="flex gap-4 text-sm font-semibold text-gray-600">
                            <button className="flex items-center hover:text-red-500 transition-colors">
                                <FaHeart className="mr-2" /> Add to Wishlist
                            </button>
                            <button className="flex items-center hover:text-blue-500 transition-colors">
                                <FaExchangeAlt className="mr-2" /> Add to Compare
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ProductCard;
import React, { useRef, useCallback } from 'react';
import { appleProducts } from '../assets/appleProducts'; 
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io"; 
import { Link } from 'react-router-dom';


const formatPrice = (price) => {
    if (price === null) return "Price TBA";
    return `Rs. ${price.toLocaleString('en-IN')}`; 
};

const NewArrival = () => {
    const newestYear = Math.max(...appleProducts.map(p => p.launchedYear));
    const newArrivals = appleProducts.filter(p => p.launchedYear === newestYear);

    const scrollContainerRef = useRef(null);

    
    const scroll = useCallback((direction) => {
        if (scrollContainerRef.current) {
            const scrollAmount = scrollContainerRef.current.offsetWidth * 0.8;
            scrollContainerRef.current.scrollBy({ 
                left: direction === 'left' ? -scrollAmount : scrollAmount, 
                behavior: 'smooth' 
            });
        }
    }, []);

    

    return (
        <section className="py-12 px-4 md:px-10 max-w-7xl mx-auto relative group">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-4xl font-extrabold text-emerald-950">New Arrival</h2>
                <div className="flex gap-2">
                    <button 
                        onClick={() => scroll('left')} 
                        className="p-2 bg-gray-200 rounded-full text-gray-700 hover:bg-gray-300 transition-colors"
                        aria-label="Scroll left"
                    >
                        <IoIosArrowBack className="w-6 h-6" />
                    </button>
                    <button 
                        onClick={() => scroll('right')} 
                        className="p-2 bg-gray-200 rounded-full text-gray-700 hover:bg-gray-300 transition-colors"
                        aria-label="Scroll right"
                    >
                        <IoIosArrowForward className="w-6 h-6" />
                    </button>
                </div>
            </div>

            
            <div 
                ref={scrollContainerRef}
                className="flex overflow-x-auto scrollbar-hide space-x-6 pb-4 -mx-4 px-4 md:-mx-10 md:px-10"
            >
                {newArrivals.map((product) => (
                    
                    
                    <Link 
                        key={product.id} 
                        to={`/product/${product.id}`} 
                        
                        className="flex-none w-56 sm:w-64 lg:w-72" >
                        
                        <div 
                            
                            className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden border border-gray-100 cursor-pointer h-full" 
                        >
                            <div className="h-40 md:h-48 flex items-center justify-center bg-gray-50 p-4">
                                <img 
                                    src={product.image} 
                                    alt={product.name} 
                                    className="max-h-full max-w-full object-contain"
                                />
                            </div>
                            
                            <div className="p-3 text-center">
                                <h3 className="text-lg font-bold text-gray-800 mt-2 truncate">
                                    {product.name}
                                </h3>
                                <p className="text-xl font-extrabold text-emerald-950 mt-1">
                                    {formatPrice(product.priceNPR)}
                                </p>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </section>
    );
};

export default NewArrival;
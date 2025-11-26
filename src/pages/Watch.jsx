import React, { useState, useMemo, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { appleProducts } from '../assets/appleProducts'; // Using the requested import path


const PRODUCTS_PER_LOAD = 20;


const formatPrice = (price) => {
    if (price === null) return "Price TBA";
    return `Rs. ${price.toLocaleString('en-IN')}`; 
};

const Watch = () => {
    
    const [visibleCount, setVisibleCount] = useState(PRODUCTS_PER_LOAD);
    
    
    const [sortOption, setSortOption] = useState('default');

    
    const sortedProducts = useMemo(() => {
        
        let filtered = appleProducts.filter(p => p.category && p.category === 'Apple Watch');
        
        let sortableProducts = [...filtered];

        
        switch (sortOption) {
            case 'price-asc':
                
                sortableProducts.sort((a, b) => (a.priceNPR || Infinity) - (b.priceNPR || Infinity));
                break;
            case 'price-desc':
                
                sortableProducts.sort((a, b) => (b.priceNPR || -Infinity) - (a.priceNPR || -Infinity));
                break;
            case 'year-new':
                
                sortableProducts.sort((a, b) => b.launchedYear - a.launchedYear);
                break;
            case 'year-old':
                
                sortableProducts.sort((a, b) => a.launchedYear - b.launchedYear);
                break;
            default:
                
                break;
        }

        return sortableProducts;
    }, [sortOption]);

  
    const productsToDisplay = sortedProducts.slice(0, visibleCount);

 
    const hasMore = visibleCount < sortedProducts.length;

  
    const handleLoadMore = useCallback(() => {
        setVisibleCount(prevCount => prevCount + PRODUCTS_PER_LOAD);
    }, []);

  
    const handleSortChange = (event) => {
        setSortOption(event.target.value);
        
        setVisibleCount(PRODUCTS_PER_LOAD); 
    };

    return (
        <section className="py-12 px-4 md:px-10 max-w-7xl mx-auto min-h-screen">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 border-b pb-3">
                <h1 className="text-5xl font-extrabold text-emerald-950 mb-4 sm:mb-0">
                    Watches
                </h1>

                
                <div className="flex items-center space-x-2">
                    <label htmlFor="sort-select" className="text-gray-700 font-medium whitespace-nowrap">
                        Sort By:
                    </label>
                    <select
                        id="sort-select"
                        value={sortOption}
                        onChange={handleSortChange}
                        className="p-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 text-sm"
                    >
                        <option value="default">Default Order</option>
                        <option value="price-asc">Price: Low to High</option>
                        <option value="price-desc">Price: High to Low</option>
                        <option value="year-new">Launch Date: Newest First</option>
                        <option value="year-old">Launch Date: Oldest First</option>
                    </select>
                </div>
            </div>

            {sortedProducts.length === 0 ? (
                <div className="text-center py-20 text-gray-500">
                    <p className="text-xl">No Apple Watch products found at this time.</p>
                </div>
            ) : (
                <>
                    
                    <div 
                        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
                    >
                        {productsToDisplay.map((product) => (
                            <Link 
                                key={product.id} 
                                to={`/product/${product.id}`} 
                                className="group block"
                            >
                                <div 
                                    className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden border border-gray-100 h-full flex flex-col"
                                >
                                    <div className="p-4 flex items-center justify-center h-48 bg-gray-50">
                                        <img 
                                            src={product.image} 
                                            alt={product.name} 
                                            className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
                                        />
                                    </div>
                                    
                                    <div className="p-4 grow flex flex-col justify-end text-center">
                                        <span className="text-xs font-medium text-gray-500 mb-1">{product.subCategory || product.category} ({product.launchedYear})</span>
                                        <h3 className="text-lg font-bold text-gray-800 truncate mb-2 group-hover:text-blue-600 transition-colors">
                                            {product.name}
                                        </h3>
                                        <p className="text-2xl font-extrabold text-emerald-950">
                                            {formatPrice(product.priceNPR)}
                                        </p>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>

                    
                    {hasMore && (
                        <div className="text-center mt-12">
                            <button
                                onClick={handleLoadMore}
                                className="px-8 py-3 text-lg font-semibold bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-lg"
                            >
                                Load More ({sortedProducts.length - visibleCount} remaining)
                            </button>
                        </div>
                    )}
                </>
            )}
        </section>
    );
};

export default Watch;
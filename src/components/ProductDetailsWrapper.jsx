

import React from 'react';
import { useParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard'; // Correct path to ProductCard
import { appleProducts } from '../assets/appleProducts'; // Correct path to data (assumed .. for structure)


const ProductDetailsWrapper = () => { 
    const { productId } = useParams();
    
  
    const product = appleProducts.find(p => p.id === productId);

    if (!product) {
        
        return (
            <div className="p-20 text-center text-red-500">
                <h2 className="text-3xl font-bold mb-2">404 - Product Not Found</h2>
                <p>Could not find product with ID: {productId}.</p>
            </div>
        );
    }

   
    return <ProductCard product={product} />;
};

export default ProductDetailsWrapper;


import React, { useState, createContext, useEffect } from 'react';

const LOCAL_STORAGE_KEY = "i-store-cart";
// eslint-disable-next-line react-refresh/only-export-components
export const ShopContext = createContext(null);

export const ShopContextProvider = ({ children }) => {
    
    
    const [cartItems, setCartItems] = useState(() => {
        try {
            const savedCart = localStorage.getItem(LOCAL_STORAGE_KEY);
            return savedCart ? JSON.parse(savedCart) : [];
        } catch (error) {
            console.error("Error loading cart from local storage:", error);
            return []; 
        }
    });

    
    useEffect(() => {
        try {
            localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(cartItems));
        } catch (error) {
            console.error("Error saving cart to local storage:", error);
        }
    }, [cartItems]);

    
    const addToCart = (product) => {
        setCartItems(prevItems => {
            
            const existingItem = prevItems.find(item => item.id === product.id);

            if (existingItem) {
                
                return prevItems.map(item =>
                    item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
                );
            } else {
                
                return [...prevItems, { ...product, quantity: 1 }];
            }
        });
    };
    
   
    const getTotalCartItems = () => {
        return cartItems.reduce((total, item) => total + (item.quantity || 0), 0);
    };

    
    const contextValue = { 
        cartItems, 
        setCartItems,
        addToCart,
        getTotalCartItems 
    };

    return (
        <ShopContext.Provider value={contextValue}>
            {children}
        </ShopContext.Provider>
    );
};
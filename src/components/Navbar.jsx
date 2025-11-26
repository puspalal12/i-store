import React, { useState, useCallback, useContext } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { CiSearch } from "react-icons/ci";
import { FaUser, FaHeart, FaShoppingCart } from "react-icons/fa";
import { HiOutlineMenu } from "react-icons/hi"; 
import { AiOutlineClose } from "react-icons/ai";
import { ShopContext } from '../context/ShopContext'; // 👈 IMPORT ShopContext
import { appleProducts } from '../assets/appleProducts'; // IMPORT YOUR DATA for search


const NavItem = ({ to, children, onClick, icon: IconComponent }) => {
    const linkClasses = "flex flex-col gap-1 items-center p-2 hover:text-emerald-950 transition-colors w-full";
    const activeLinkClasses = "text-emerald-950 border-b-2 border-emerald-950";

    return (
        <NavLink
            to={to}
            className={({ isActive }) => 
                `${linkClasses} ${isActive ? activeLinkClasses : 'text-gray-700'}`
            }
            onClick={onClick} 
        >
            {IconComponent && <IconComponent className="text-xl mb-1 lg:hidden" />} 
            <p className='text-sm'>{children}</p>
        </NavLink>
    );
};


// eslint-disable-next-line no-unused-vars
const NavIcon = ({ to, count, icon: IconComponent }) => (
    <Link to={to} className="relative text-gray-700 hover:text-emerald-950 transition-colors">
        <IconComponent className="text-2xl" /> 
        {count > 0 && (
            <span className="absolute -top-1.5 -right-1.5 inline-flex items-center justify-center px-1.5 py-0.5 text-[10px] font-bold leading-none text-white bg-blue-500 rounded-full">
                {count}
            </span>
        )}
    </Link>
);


const Navbar = () => {
    const navigate = useNavigate();
    
    
    const { getTotalCartItems } = useContext(ShopContext); 
    
    const [menuOpen, setMenuOpen] = useState(false);
    const [showSearch, setShowSearch] = useState(false);
    const [query, setQuery] = useState("");
    const [filteredProducts, setFilteredProducts] = useState([]);

    const handleLinkClick = useCallback(() => {
        setMenuOpen(false);
    }, []);

    const handleSearch = (e) => {
        const searchTerm = e.target.value;
        setQuery(searchTerm);

        if (searchTerm.length > 0) {
            const results = appleProducts.filter(product => 
                product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                product.category.toLowerCase().includes(searchTerm.toLowerCase())
            );
            setFilteredProducts(results);
        } else {
            setFilteredProducts([]);
        }
    };

    const handleProductClick = (id) => {
        navigate(`/product/${id}`);
        setShowSearch(false);
        setQuery("");
        setFilteredProducts([]);
    };

    const wishlistCount = 0; 
    const cartCount = getTotalCartItems(); // 👈 USED CONTEXT FUNCTION

    return (
        <nav className='fixed top-0 w-full z-50 bg-white border-b shadow-md'> 
            <div className='flex items-center justify-between py-5 font-medium px-5 md:px-10 max-w-7xl mx-auto'>
                
                
                <h1 className='font-bold font-mono text-2xl cursor-pointer text-emerald-950 z-20'>I-Store</h1>

                
                <ul className='hidden lg:flex gap-7 text-sm'>
                    <NavItem to='/'>Home</NavItem>
                    <NavItem to='/iphone'>Iphone</NavItem>
                    <NavItem to='/ipad'>Ipad</NavItem>
                    <NavItem to='/macbook'>Macbook</NavItem>
                    <NavItem to='/watch'>Watch</NavItem>
                    <NavItem to='/airpod'>Airpod</NavItem>
                </ul>

                
                <div className='flex items-center gap-6'>
                    
                    
                    <div className="relative">
                        <CiSearch 
                            className='font-bold text-2xl cursor-pointer text-gray-700 hover:text-emerald-950 transition-colors' 
                            onClick={() => setShowSearch(!showSearch)} 
                        />
                    </div>
                    
                    <NavIcon to="/wishlist" count={wishlistCount} icon={FaHeart} />
                    
                    
                    <NavIcon to="/cart" count={cartCount} icon={FaShoppingCart} /> 
                    
                    <FaUser 
                        className='font-bold text-xl cursor-pointer text-gray-700 hover:text-emerald-950 transition-colors hidden lg:block' 
                    />

                    
                    <div className='lg:hidden z-20'>
                        {menuOpen ? (
                            <AiOutlineClose 
                                className='text-2xl cursor-pointer text-gray-700' 
                                onClick={() => setMenuOpen(false)}
                            />
                        ) : (
                            <HiOutlineMenu 
                                className='text-2xl cursor-pointer text-gray-700' 
                                onClick={() => setMenuOpen(true)}
                            />
                        )}
                    </div>
                </div>
            </div>

            
            {showSearch && (
                <div className="absolute top-full left-0 w-full bg-white border-b shadow-lg p-4 z-40 animate-fade-in-down">
                    <div className="max-w-3xl mx-auto relative">
                        <input 
                            type="text" 
                            placeholder="Search products..." 
                            value={query}
                            onChange={handleSearch}
                            className="w-full p-3 pl-4 border border-gray-300 rounded-full focus:outline-none focus:border-emerald-950"
                            autoFocus
                        />
                        
                        <AiOutlineClose 
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 cursor-pointer text-xl hover:text-red-500"
                            onClick={() => setShowSearch(false)}
                        />

                        
                        {query.length > 0 && (
                            <div className="absolute top-full left-0 w-full bg-white border shadow-xl rounded-b-lg max-h-80 overflow-y-auto mt-2">
                                {filteredProducts.length > 0 ? (
                                    filteredProducts.map(product => (
                                        <div 
                                            key={product.id}
                                            onClick={() => handleProductClick(product.id)}
                                            className="flex items-center p-3 hover:bg-gray-100 cursor-pointer border-b last:border-b-0"
                                        >
                                            <img src={product.image} alt={product.name} className="w-10 h-10 object-contain mr-3" />
                                            <div>
                                                <p className="font-semibold text-sm text-gray-800">{product.name}</p>
                                                <p className="text-xs text-gray-500">{product.category}</p>
                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    <div className="p-4 text-center text-gray-500">No products found.</div>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            )}

            
            <div 
                className={`
                    lg:hidden absolute top-0 left-0 w-full h-screen bg-white/95 backdrop-blur-sm shadow-xl transition-transform duration-300 ease-in-out z-10 
                    ${menuOpen ? 'translate-x-0' : 'translate-x-full'}
                `}
            >
                <div className='p-6 pt-24 flex flex-col items-center gap-4'>
                    <NavItem to='/profile' onClick={handleLinkClick} icon={FaUser}>Account / Profile</NavItem>
                    <hr className='w-full max-w-xs border-gray-200 mb-2' />
                    <ul className='flex flex-col items-center gap-4 w-full'>
                        <NavItem to='/' onClick={handleLinkClick}>Home</NavItem>
                        <NavItem to='/iphone' onClick={handleLinkClick}>Iphone</NavItem>
                        <NavItem to='/ipad' onClick={handleLinkClick}>Ipad</NavItem>
                        <NavItem to='/macbook' onClick={handleLinkClick}>Macbook</NavItem>
                        <NavItem to='/watch' onClick={handleLinkClick}>Watch</NavItem>
                        <NavItem to='/airpod' onClick={handleLinkClick}>Airpod</NavItem>
                    </ul>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
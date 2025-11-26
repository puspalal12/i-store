import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaCcVisa, FaCcMastercard, FaPaypal } from 'react-icons/fa';
import { SiAmericanexpress } from 'react-icons/si';


const FooterLink = ({ to, children }) => (
    <li>
        <Link 
            to={to} 
            className="text-gray-400 hover:text-white transition-colors text-sm"
        >
            {children}
        </Link>
    </li>
);

const Footer = () => {
   
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-gray-800 text-white pt-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 border-b border-gray-700 pb-10">
                    
                    
                    <div className="col-span-2 md:col-span-1 lg:col-span-2 space-y-4">
                        <h2 className="text-3xl font-bold text-white">I-Store</h2>
                        <p className="text-gray-400 text-sm max-w-xs">
                            Premium Apple products delivered with speed and care. Your trusted source for genuine tech.
                        </p>
                        <p className="text-gray-300 text-sm">
                            Email: <a href="mailto:support@istore.com" className="hover:underline">support@istore.com</a>
                        </p>
                        <p className="text-gray-300 text-sm">
                            Phone: <a href="tel:+1234567890" className="hover:underline">+1 (234) 567-890</a>
                        </p>
                    </div>

                 
                    <div>
                        <h3 className="text-lg font-semibold mb-4 border-b border-emerald-500 pb-1 inline-block">Quick Links</h3>
                        <ul className="space-y-3">
                            <FooterLink to="/">Home</FooterLink>
                            <FooterLink to="/about">About Us</FooterLink>
                            <FooterLink to="/contact">Contact</FooterLink>
                            <FooterLink to="/faq">FAQ</FooterLink>
                            <FooterLink to="/blog">Blog</FooterLink>
                        </ul>
                    </div>

                   
                    <div>
                        <h3 className="text-lg font-semibold mb-4 border-b border-emerald-500 pb-1 inline-block">Shop Categories</h3>
                        <ul className="space-y-3">
                            <FooterLink to="/iphone">iPhone</FooterLink>
                            <FooterLink to="/ipad">iPad</FooterLink>
                            <FooterLink to="/macbook">MacBook</FooterLink>
                            <FooterLink to="/watch">Apple Watch</FooterLink>
                            <FooterLink to="/airpod">AirPods</FooterLink>
                        </ul>
                    </div>

               
                    <div className="md:col-span-1">
                        <h3 className="text-lg font-semibold mb-4 border-b border-emerald-500 pb-1 inline-block">Policy & Legal</h3>
                        <ul className="space-y-3">
                            <FooterLink to="/shipping">Shipping & Returns</FooterLink>
                            <FooterLink to="/privacy">Privacy Policy</FooterLink>
                            <FooterLink to="/terms">Terms of Service</FooterLink>
                            <FooterLink to="/warranty">Warranty Info</FooterLink>
                        </ul>
                    </div>
                </div>

                
                <div className="flex flex-col md:flex-row justify-between items-center py-6 gap-4">
                    
                    
                    <p className="text-gray-500 text-sm text-center md:text-left order-3 md:order-1">
                        &copy; {currentYear} I-Store. All rights reserved.
                    </p>
                    
                   
                    <div className="flex space-x-5 text-xl order-1 md:order-2">
                        <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-blue-600 transition-colors">
                            <FaFacebookF />
                        </a>
                        <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-blue-400 transition-colors">
                            <FaTwitter />
                        </a>
                        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-pink-500 transition-colors">
                            <FaInstagram />
                        </a>
                        <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-blue-700 transition-colors">
                            <FaLinkedinIn />
                        </a>
                    </div>

                    
                    <div className="flex space-x-3 text-2xl order-2 md:order-3">
                        <FaCcVisa className="text-gray-400" />
                        <FaCcMastercard className="text-gray-400" />
                        <SiAmericanexpress className="text-gray-400" />
                        <FaPaypal className="text-gray-400" />
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
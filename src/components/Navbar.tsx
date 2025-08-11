import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white shadow-lg fixed w-full z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="text-3xl font-bold">LER Co Ltd</Link>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-700 hover:text-blue-600">Home</Link>
            <Link to="/vehicles" className="text-gray-700 hover:text-blue-600">Vehicles</Link>
            <Link to="/machinery" className="text-gray-700 hover:text-blue-600">Machinery</Link>
            <Link to="/auctions" className="text-gray-700 hover:text-blue-600">Auction Service</Link>
            <Link to="/parts" className="text-gray-700 hover:text-blue-600">Parts</Link>
            <Link to="/gallery" className="text-gray-700 hover:text-blue-600">Gallery</Link>
            <Link to="/about" className="text-gray-700 hover:text-blue-600">About Us</Link>
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-700">
              {isOpen ? (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link to="/vehicles" className="block px-3 py-2 text-gray-700 hover:text-blue-600">Vehicles</Link>
            <Link to="/machinery" className="block px-3 py-2 text-gray-700 hover:text-blue-600">Machinery</Link>
            <Link to="/auctions" className="block px-3 py-2 text-gray-700 hover:text-blue-600">Auction Service</Link>
            <Link to="/parts" className="block px-3 py-2 text-gray-700 hover:text-blue-600">Parts</Link>
            <Link to="/gallery" className="block px-3 py-2 text-gray-700 hover:text-blue-600">Gallery</Link>
            <Link to="/about" className="block px-3 py-2 text-gray-700 hover:text-blue-600">About Us</Link>
          </div>
        </div>
      )}
    </nav>
  );
}
import React from 'react';
import { Link } from 'react-router-dom';
import { CarIcon, TruckIcon, WrenchIcon, GavelIcon } from '../components/icons';

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div 
        className="h-screen bg-cover bg-center relative"
        style={{
          backgroundImage: 'url("https://i.postimg.cc/RVLLJ2YF/landing.jpg")'
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-50">
          <div className="max-w-7xl mx-auto px-5 h-full flex items-center">
            <div className="text-white">
              <h1 className="text-7xl font-bold mb-4">Used Premium Japanese Vehicles & Machinery</h1>
              <p className="text-xl mb-8">Your trusted partner for Japanese vehicles and machinery exports</p>
              <div className="space-x-4">
                <Link to="/machinery" className="bg-blue-600 text-white px-6 py-6 rounded-lg hover:bg-blue-700">
                  Browse Vehicles
                </Link>
                <Link to="/about" className="bg-white text-blue-600 px-6 py-6 rounded-lg hover:bg-blue-300">
                  About
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Services Grid */}
      <div className="py-20 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Our Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Link to="/vehicles" className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
              <CarIcon />
              <h3 className="text-xl font-bold mb-2">Vehicles</h3>
              <p className="text-gray-600">Browse our selection of quality Japanese vehicles</p>
            </Link>
            <Link to="/machinery" className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
              <TruckIcon />
              <h3 className="text-xl font-bold mb-2">Machinery</h3>
              <p className="text-gray-600">Industrial and construction machinery</p>
            </Link>
            <Link to="/parts" className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
              <WrenchIcon />
              <h3 className="text-xl font-bold mb-2">Parts Supply</h3>
              <p className="text-gray-600">Quality parts for all your needs</p>
            </Link>
            <Link to="/auctions" className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
              <GavelIcon />
              <h3 className="text-xl font-bold mb-2">Auction Service</h3>
              <p className="text-gray-600">Access to Japanese auto auctions</p>
            </Link>
          </div>
        </div>
      </div>

      {/* Featured Vehicles */}
      <div className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Featured Listings</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                image: "https://auctions.c.yimg.jp/images.auctions.yahoo.co.jp/image/dr000/auc0509/user/52b7b05562057993a0b5406da692e2840e91d8dd54c9a3edcc210073a5fc628e/i-img900x1200-17251524168822j0eu7c418408.jpg",
                title: "Yanmar VIO20-1 excavator"
              },
              {
                image: "https://auctions.c.yimg.jp/images.auctions.yahoo.co.jp/image/dr000/auc0508/user/52b7b05562057993a0b5406da692e2840e91d8dd54c9a3edcc210073a5fc628e/i-img900x1200-172458730378370u0jpm261523.jpg",
                title: "Komatsu backhoe PC28UU-3"
              },
              {
                image: "https://auctions.c.yimg.jp/images.auctions.yahoo.co.jp/image/dr000/auc0510/user/52b7b05562057993a0b5406da692e2840e91d8dd54c9a3edcc210073a5fc628e/i-img900x1200-17294216664610mmrgdi288741.jpg",
                title: "Hitachi hydraulic excavator Landikid EX25"
              }
            ].map((vehicle, index) => (
              <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden">
                <img src={vehicle.image} alt={vehicle.title} className="w-full h-30 object-cover" />
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">{vehicle.title}</h3>
                  <Link to="/machinery" className="text-blue-600 hover:text-blue-700">View Details →</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
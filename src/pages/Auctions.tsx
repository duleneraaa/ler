import React from 'react';

export default function Auctions() {
  return (
    <div className="min-h-screen bg-gray-100 py-20">
      <div className="max-w-7xl mx-auto px-4">
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="relative h-96">
            <img 
              src="https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&q=80"
              alt="Japanese Car Auction"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
              <h1 className="text-4xl font-bold text-white text-center">
                Japanese Used Auto Auction Service
              </h1>
            </div>
          </div>
          
          <div className="p-8">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-2xl font-bold mb-6">How Our Auction Service Works</h2>
              
              <div className="grid gap-6 mb-8">
                <div className="border-l-4 border-blue-600 pl-4">
                  <h3 className="font-bold mb-2">1. Tell Us What You Want</h3>
                  <p className="text-gray-600">Specify the make, model, year, and your budget. We'll search across Japanese auto auctions to find matches.</p>
                </div>
                
                <div className="border-l-4 border-blue-600 pl-4">
                  <h3 className="font-bold mb-2">2. We Search Auctions</h3>
                  <p className="text-gray-600">Our expert team will search Japanese auctions to find matches for your requirements..</p>
                </div>
                
                <div className="border-l-4 border-blue-600 pl-4">
                  <h3 className="font-bold mb-2">3. Bidding Process</h3>
                  <p className="text-gray-600">We handle the bidding process on your behalf to secure the best possible price.</p>
                </div>

                <div className="border-l-4 border-blue-600 pl-4">
                  <h3 className="font-bold mb-2">4. Payment</h3>
                  <p className="text-gray-600">Once we won the auction. Pay the balance within 5-7 days.</p>
                </div>

                <div className="border-l-4 border-blue-600 pl-4">
                  <h3 className="font-bold mb-2">5. Shipping & Delivery</h3>
                  <p className="text-gray-600">Once purchased, we arrange shipping to your desired location.</p>
                </div>
              </div>

              <div className="bg-gray-50 p-6 rounded-lg mb-8">
                <h3 className="text-xl font-bold mb-4">Contact Us to Start</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <a 
                    href="https://wa.me/+818034922874"
                    className="bg-green-500 text-white py-3 px-6 rounded hover:bg-green-600 text-center"
                  >
                    Contact via WhatsApp
                  </a>
                  <a 
                    href="mailto:ler.ruchira@gmail.com"
                    className="bg-blue-600 text-white py-3 px-6 rounded hover:bg-blue-700 text-center"
                  >
                    Contact via Email
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
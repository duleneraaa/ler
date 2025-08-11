import React from 'react';

export default function Vehicles() {
  const vehicles = [
    {
      id: 1,
      name: "Toyota Land Cruiser 2023",
      price: "$85,000",
      image: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&q=80",
      description: "Luxury SUV with exceptional off-road capabilities",
      specs: {
        mileage: "0 km",
        transmission: "Automatic",
        fuel: "Diesel",
        year: "2023"
      }
    },
    {
      id: 2,
      name: "Nissan GT-R Premium",
      price: "$120,000",
      image: "https://images.unsplash.com/photo-1610647752706-3bb12232b3e6?auto=format&fit=crop&q=80",
      description: "High-performance sports car with advanced technology",
      specs: {
        mileage: "0 km",
        transmission: "Automatic",
        fuel: "Petrol",
        year: "2023"
      }
    }
  ];

  return (
    <div className="min-h-screen bg-gray-100 py-20">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-4xl font-bold mb-8">Available Vehicles</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {vehicles.map((vehicle) => (
            <div key={vehicle.id} className="bg-white rounded-lg shadow-lg overflow-hidden">
              <img 
                src={vehicle.image} 
                alt={vehicle.name} 
                className="w-full h-64 object-cover"
              />
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <h2 className="text-2xl font-bold">{vehicle.name}</h2>
                  <p className="text-xl font-bold text-blue-600">{vehicle.price}</p>
                </div>
                <p className="text-gray-600 mb-4">{vehicle.description}</p>
                <div className="grid grid-cols-2 gap-4 mb-6">
                  {Object.entries(vehicle.specs).map(([key, value]) => (
                    <div key={key} className="bg-gray-50 p-2 rounded">
                      <p className="text-sm text-gray-500 capitalize">{key}</p>
                      <p className="font-semibold">{value}</p>
                    </div>
                  ))}
                </div>
                <div className="flex space-x-4">
                  <a 
                    href={`https://wa.me/+81XXXXXXXXXX?text=I'm interested in ${vehicle.name}`}
                    className="flex-1 bg-green-500 text-white py-2 px-4 rounded hover:bg-green-600 text-center"
                  >
                    Contact via WhatsApp
                  </a>
                  <a 
                    href={`mailto:contact@lerco.jp?subject=Interest in ${vehicle.name}`}
                    className="flex-1 bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 text-center"
                  >
                    Contact via Email
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
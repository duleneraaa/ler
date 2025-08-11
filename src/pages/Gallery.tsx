import React from 'react';

export default function Gallery() {
  const images = [
    {
      url: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&q=80",
      title: "Toyota Land Cruiser"
    },
    {
      url: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&q=80",
      title: "Honda NSX"
    },
    {
      url: "https://images.unsplash.com/photo-1610647752706-3bb12232b3e6?auto=format&fit=crop&q=80",
      title: "Nissan GT-R"
    },
    {
      url: "https://images.unsplash.com/photo-1619405399517-d7fce0f13302?auto=format&fit=crop&q=80",
      title: "Industrial Machinery"
    },
    {
      url: "https://images.unsplash.com/photo-1566958769312-82cef41d19ef?auto=format&fit=crop&q=80",
      title: "Construction Equipment"
    },
    {
      url: "https://images.unsplash.com/photo-1627439003291-f376890a4d6f?auto=format&fit=crop&q=80",
      title: "Auto Parts"
    },
    {
      url: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&q=80",
      title: "Toyota Land Cruiser"
    },{
      url: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&q=80",
      title: "Toyota Land Cruiser"
    },
    {
      url: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&q=80",
      
    }

    
  ];

  return (
    <div className="min-h-screen bg-gray-100 py-20">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">Our Gallery</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {images.map((image, index) => (
            <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden">
              <img
                src={image.url}
                alt={image.title}
                className="w-full h-64 object-cover hover:scale-105 transition-transform duration-300"
              />
              <div className="p-4">
                <h3 className="text-xl font-semibold">{image.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
import React from 'react';

export default function Machinery() {
  const machines = [
    {
      id: 1,
      name: "Hitachi Hydraulic Excavator",
      price: "ASK FOR PRICE",
      image: "https://auctions.c.yimg.jp/images.auctions.yahoo.co.jp/image/dr000/auc0510/user/52b7b05562057993a0b5406da692e2840e91d8dd54c9a3edcc210073a5fc628e/i-img900x1200-17294216664610mmrgdi288741.jpg",
      description: "HITACHI Hitachi hydraulic excavator Landikid EX25 -2 backhoe 1802h [used]",
      specs: {
        hours: "1802",
        year: "-",
        condition: "Used",
        location: "Japan, Can ship anywhere"
      }
    },
    {
      id: 2,
      name: "UNIKON SK-2300 Crab Crane 2.3",
      price: "ASK FOR PRICE",
      image: "https://auctions.c.yimg.jp/images.auctions.yahoo.co.jp/image/dr000/auc0510/user/52b7b05562057993a0b5406da692e2840e91d8dd54c9a3edcc210073a5fc628e/i-img900x1200-17294203173061liifus290905.jpg",
      description: "Crab Crane 2.3ton",
      specs: {
        hours: "-",
        year: "-",
        condition: "Used",
        location: "Japan, Can ship anywhere"
      }
    },
    {
      id: 3,
      name: "Komatsu backhoe PC28UU-3",
      price: "ASK FOR PRICE",
      image: "https://auctions.c.yimg.jp/images.auctions.yahoo.co.jp/image/dr000/auc0508/user/52b7b05562057993a0b5406da692e2840e91d8dd54c9a3edcc210073a5fc628e/i-img900x1200-172458730378370u0jpm261523.jpg",
      description: "KOMATSU ,Komatsu backhoe PC28UU-3, Double speed, 4way multi",
      specs: {
        hours: "1675",
        year: "-",
        condition: "Used",
        location: "Japan, Can ship Worldwide"
      }
    },
    {
      id: 4,
      name: "Yanmar VIO20-1 excavator ",
      price: "ASK FOR PRICE",
      image: "https://auctions.c.yimg.jp/images.auctions.yahoo.co.jp/image/dr000/auc0509/user/52b7b05562057993a0b5406da692e2840e91d8dd54c9a3edcc210073a5fc628e/i-img900x1200-17251524168822j0eu7c418408.jpg",
      description: "Yanmar VIO20-1 Hydraulic excavator",
      specs: {
        hours: "1834",
        year: "-",
        condition: "Used",
        location: "Japan, Can ship Worldwide"
      }
    },
    {
      id: 5,
      name: "Kubota KH-007 backhoe",
      price: "ASK FOR PRICE",
      image: "https://auctions.c.yimg.jp/images.auctions.yahoo.co.jp/image/dr000/auc0506/users/4e3613b90253b790cac23c9b145bcf5be41b8d71/i-img900x1200-1719136883doa5fz6169.jpg",
      description: "",
      specs: {
        hours: "1098",
        year: "-",
        condition: "Used",
        location: "Japan, Can ship Worldwide"
      }
    },
    {
      id: 6,
      name: "Kobelco SK007-3",
      price: "ASK FOR PRICE",
      image: "https://auctions.c.yimg.jp/images.auctions.yahoo.co.jp/image/dr000/auc0411/users/4e3613b90253b790cac23c9b145bcf5be41b8d71/i-img678x1024-1699938884vk7ejv800877.jpg",
      description: "Kobelco SK007-3, Double speed, Variable leg, With breaker piping",
      specs: {
        hours: "1354",
        year: "-",
        condition: "Used",
        location: "Japan, Can ship Worldwide"
      }
    }
  ];

  return (
    <div className="min-h-screen bg-gray-100 py-20">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-4xl font-bold mb-1">Industrial Machinery</h1>
        <br></br>
        <h2 className="text-2xl mb-8">Also we can sort and arrange any kind of machinery you need!!!. Contacts Us</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {machines.map((machine) => (
            <div key={machine.id} className="bg-white rounded-lg shadow-lg overflow-hidden">
              <img 
                src={machine.image} 
                alt={machine.name} 
                className="w-full h-30 object-cover"
              />
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <h2 className="text-2xl font-bold">{machine.name}</h2>
                  <p className="text-xl font-bold text-blue-600">{machine.price}</p>
                </div>
                <p className="text-gray-600 mb-4">{machine.description}</p>
                <div className="grid grid-cols-2 gap-4 mb-6">
                  {Object.entries(machine.specs).map(([key, value]) => (
                    <div key={key} className="bg-gray-50 p-2 rounded">
                      <p className="text-sm text-gray-500 capitalize">{key}</p>
                      <p className="font-semibold">{value}</p>
                    </div>
                  ))}
                </div>
                <div className="flex space-x-4">
                  <a 
                    href={`https://wa.me/+81XXXXXXXXXX?text=I'm interested in ${machine.name}`}
                    className="flex-1 bg-green-500 text-white py-2 px-4 rounded hover:bg-green-600 text-center"
                  >
                    Contact via WhatsApp
                  </a>
                  <a 
                    href={`mailto:contact@lerco.jp?subject=Interest in ${machine.name}`}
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
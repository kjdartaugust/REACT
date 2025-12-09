// import React from 'react';

// const drops = [
//   {
//     id: 1,
//     name: 'Air Pulse Pro',
//     price: '$179',
//     color: 'Neon Volt',
//     img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ce?w=600&h=600&fit=crop',
//   },
//   {
//     id: 2,
//     name: 'Shadow Runner X',
//     price: '$199',
//     color: 'Triple Black',
//     img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&h=600&fit=crop',
//   },
//   {
//     id: 3,
//     name: 'Retro Blaze 97',
//     price: '$165',
//     color: 'Infrared',
//     img: 'https://images.unsplash.com/photo-1543508282-6319a3e2621f?w=600&h=600&fit=crop',
//   },
//   {
//     id: 4,
//     name: 'Cloud Stride Lux',
//     price: '$220',
//     color: 'Cream White',
//     img: 'https://images.unsplash.com/photo-1562184554-5e5e3bb513d8?w=600&h=600&fit=crop',
//   },
//   {
//     id: 5,
//     name: 'Tech Fury',
//     price: '$189',
//     color: 'Cyber Purple',
//     img: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600&h=600&fit=crop',
//   },
//   {
//     id: 6,
//     name: 'Urban Drift',
//     price: '$155',
//     color: 'Olive Gum',
//     img: 'https://images.unsplash.com/photo-1520636811764-9b1a1f78b1f0?w=600&h=600&fit=crop',
//   },
//   {
//     id: 7,
//     name: 'Phantom Boost',
//     price: '$210',
//     color: 'Stealth Grey',
//     img: 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=600&h=600&fit=crop',
//   },
//   {
//     id: 8,
//     name: 'Vintage Racer',
//     price: '$175',
//     color: 'Royal Blue',
//     img: 'https://images.unsplash.com/photo-1600269457121-43cd6bbac9b8?w=600&h=600&fit=crop',
//   },
// ];

// const SneakerDrop = () => {
//   return (
//     <div className="min-h-screen bg-gray-50">
//       <header className="text-center py-16 bg-gradient-to-b from-black to-gray-900">
//         <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter">
//           DROPS THIS WEEK
//         </h1>
//         <p className="text-gray-400 mt-4 text-lg">Limited Heat • No Downloads Needed 🔥</p>
//       </header>

//       <div className="max-w-7xl mx-auto px-4 py-12">
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
//           {drops.map((shoe) => (
//             <div
//               key={shoe.id}
//               className="group bg-white rounded-2xl shadow-lg overflow-hidden transform transition-all duration-300 hover:-translate-y-3 hover:shadow-2xl"
//             >
//               <div className="relative overflow-hidden bg-gray-100">
//                 <img
//                   src={shoe.img}
//                   alt={shoe.name}
//                   className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
//                   loading="lazy" // makes it load faster
//                 />
//                 <span className="absolute top-3 right-3 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full">
//                   NEW
//                 </span>
//               </div>

//               <div className="p-5">
//                 <h3 className="text-xl font-bold text-gray-900">{shoe.name}</h3>
//                 <p className="text-sm text-gray-500 mt-1">{shoe.color}</p>

//                 <div className="flex items-center justify-between mt-4">
//                   <span className="text-2xl font-extrabold text-gray-900">{shoe.price}</span>
//                   <button className="bg-black text-white px-6 py-3 rounded-full font-medium hover:bg-gray-800 transition">
//                     Cop Now
//                   </button>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default SneakerDrop;
// import React from 'react'

// export default function Modal({ show, onClose, children }) {
//   if (!show) {
//     return null
//   }

//   return (
//     <div 
//       className="absolute inset-0 bg-black bg-opacity-50 flex items-start justify-center z-50"
//       onClick={onClose}
//     >
//       <div 
//         className="bg-white p-6 rounded-lg shadow-xl max-w-md w-full mt-20 mx-4"
//         onClick={(e) => e.stopPropagation()}
//       >
//         <div className="flex justify-between items-center mb-4">
//           <h2 className="text-xl font-bold">Edit User</h2>
//           <button 
//             onClick={onClose}
//             className="text-gray-500 hover:text-gray-700 text-2xl"
//           >
//             ×
//           </button>
//         </div>
//         {children}
//       </div>
//     </div>
//   )
// }
import React from 'react';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex flex-col items-center justify-center p-8">
      {/* Main Hero Section */}
      <h1 className="text-6xl md:text-7xl font-extrabold text-white text-center mb-6 drop-shadow-lg animate-pulse">
        React Week 2 🔥
      </h1>
      
      <p className="text-2xl text-white text-center max-w-2xl mb-12 leading-relaxed">
        Building dope apps with React + Tailwind CSS. 
        <br />
        <span className="font-bold">This is some fire JSX styling right here!</span>
      </p>

      {/* Quick Call to Action */}
      <button className="bg-white text-indigo-600 font-bold py-4 px-10 rounded-full text-xl hover:bg-indigo-100 hover:scale-105 transition-all duration-300 shadow-xl">
        Get Started Now
      </button>

      {/* Bonus: Some fun emojis */}
      <div className="mt-16 text-4xl space-x-4">
        <span role="img" aria-label="rocket">🚀</span>
        <span role="img" aria-label="fire">🔥</span>
        <span role="img" aria-label="sparkles">✨</span>
      </div>
    </div>
  );
}

export default App;
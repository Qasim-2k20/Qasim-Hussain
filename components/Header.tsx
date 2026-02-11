
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-white border-b border-orange-100 py-6 sticky top-0 z-40 px-4">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center text-orange-500 text-2xl">
            <i className="fas fa-cat"></i>
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl text-orange-600 leading-tight">Whiskers' Story</h1>
            <p className="text-xs text-gray-400 font-medium uppercase tracking-widest">AI Storybook Illustrator</p>
          </div>
        </div>
        
        <div className="hidden md:flex items-center gap-6">
          <a href="#" className="text-gray-600 hover:text-orange-500 font-medium transition-colors">Gallery</a>
          <a href="#" className="text-gray-600 hover:text-orange-500 font-medium transition-colors">Learn</a>
          <button className="bg-orange-500 text-white px-6 py-2 rounded-full font-bold hover:bg-orange-600 transition-all custom-shadow">
            Sign In
          </button>
        </div>
        
        <button className="md:hidden text-orange-500 text-2xl">
          <i className="fas fa-bars"></i>
        </button>
      </div>
    </header>
  );
};

export default Header;

import React, { useState } from 'react';
import { Menu, X, MessageCircle } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm border-b border-gray-100 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-2">
            <MessageCircle className="h-8 w-8 text-green-600" />
            <span className="text-xl font-bold text-gray-900">MediaWare</span>
          </div>
          
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#about" className="text-gray-600 hover:text-green-600 transition-colors">About</a>
            <a href="#solution" className="text-gray-600 hover:text-green-600 transition-colors">Solution</a>
            <a href="#impact" className="text-gray-600 hover:text-green-600 transition-colors">Impact</a>
            <a href="#contact" className="text-gray-600 hover:text-green-600 transition-colors">Contact</a>
            <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors">
              Try Now
            </button>
          </nav>

          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
        
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
              <a href="#about" className="block px-3 py-2 text-gray-600 hover:text-green-600">About</a>
              <a href="#solution" className="block px-3 py-2 text-gray-600 hover:text-green-600">Solution</a>
              <a href="#impact" className="block px-3 py-2 text-gray-600 hover:text-green-600">Impact</a>
              <a href="#contact" className="block px-3 py-2 text-gray-600 hover:text-green-600">Contact</a>
              <button className="w-full mt-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors">
                Try Now
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
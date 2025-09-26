import React from 'react';
import { MessageCircle, Smartphone } from 'lucide-react';

const HeroSection = () => {
  return (
    <section className="pt-20 pb-16 bg-gradient-to-br from-green-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Healthcare Awareness,<br />
            <span className="text-green-600">Made Simple.</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
            An AI-powered chatbot on WhatsApp & SMS to guide you about diseases, symptoms, 
            vaccines, and prevention — in your own language.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <button className="group bg-green-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-green-700 transition-all duration-300 flex items-center space-x-2 transform hover:scale-105">
              <MessageCircle className="h-5 w-5 group-hover:animate-pulse" />
              <span>💬 Chat on WhatsApp</span>
            </button>
            <button className="group bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-all duration-300 flex items-center space-x-2 transform hover:scale-105">
              <Smartphone className="h-5 w-5 group-hover:animate-pulse" />
              <span>📱 Get SMS Alerts</span>
            </button>
          </div>

          <p className="text-sm text-gray-500">
            Accessible healthcare education via WhatsApp & SMS in rural and semi-urban communities
          </p>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
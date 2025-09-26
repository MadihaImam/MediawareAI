import React, { useState } from 'react';
import { MessageCircle, Smartphone, Mail } from 'lucide-react';

const CTASection = () => {
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    // Newsletter signup logic here
    console.log('Subscribing:', { phone, email });
    alert('Thanks for subscribing! You\'ll receive health updates soon.');
    setPhone('');
    setEmail('');
  };

  return (
    <section className="py-16 bg-gradient-to-br from-green-600 to-blue-600">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">
          Stay Healthy, Stay Informed.
        </h2>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <button className="group bg-white text-green-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-50 transition-all duration-300 flex items-center space-x-2 transform hover:scale-105">
            <MessageCircle className="h-5 w-5 group-hover:animate-pulse" />
            <span>💬 Chat on WhatsApp</span>
          </button>
          <button className="group bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white/20 transition-all duration-300 flex items-center space-x-2 transform hover:scale-105 border border-white/20">
            <Smartphone className="h-5 w-5 group-hover:animate-pulse" />
            <span>📱 Subscribe via SMS</span>
          </button>
        </div>

        <div className="bg-white/10 backdrop-blur-sm p-8 rounded-xl border border-white/20">
          <h3 className="text-xl font-semibold mb-6 flex items-center justify-center space-x-2">
            <Mail className="h-6 w-6" />
            <span>Get Free Health Updates</span>
          </h3>
          
          <form onSubmit={handleSubscribe} className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <input
                type="tel"
                placeholder="Enter your phone number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="px-4 py-3 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-400"
              />
              <input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="px-4 py-3 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-400"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors"
            >
              Subscribe for Health Updates
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
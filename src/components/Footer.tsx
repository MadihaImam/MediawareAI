import React from 'react';
import { MessageCircle, Mail, Phone, ExternalLink } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <MessageCircle className="h-8 w-8 text-green-400" />
              <span className="text-2xl font-bold">MediaWare</span>
            </div>
            <p className="text-gray-300 mb-4 leading-relaxed">
              AI-powered healthcare chatbot making medical information accessible via 
              WhatsApp & SMS in rural and semi-urban communities across India.
            </p>
            <p className="text-green-400 font-semibold">
              Built by Team Code Busters
            </p>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="#about" className="text-gray-300 hover:text-green-400 transition-colors">About</a></li>
              <li><a href="#solution" className="text-gray-300 hover:text-green-400 transition-colors">Solution</a></li>
              <li><a href="#impact" className="text-gray-300 hover:text-green-400 transition-colors">Impact</a></li>
              <li><a href="#contact" className="text-gray-300 hover:text-green-400 transition-colors">Contact</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Legal</h3>
            <ul className="space-y-2">
              <li><a href="/privacy" className="text-gray-300 hover:text-green-400 transition-colors">Privacy Policy</a></li>
              <li><a href="/terms" className="text-gray-300 hover:text-green-400 transition-colors">Terms of Service</a></li>
              <li><a href="/support" className="text-gray-300 hover:text-green-400 transition-colors">Support</a></li>
            </ul>
            
            <div className="mt-6">
              <h4 className="text-sm font-semibold mb-2 text-green-400">Contact Info</h4>
              <div className="space-y-2 text-sm text-gray-300">
                <div className="flex items-center space-x-2">
                  <Mail className="h-4 w-4" />
                  <span>hello@mediawarehealth.in</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Phone className="h-4 w-4" />
                  <span>+91 XXXXX XXXXX</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © 2025 MediaWare. All rights reserved.
          </p>
          <div className="flex items-center space-x-4 mt-4 md:mt-0">
            <span className="text-gray-400 text-sm">Powered by Government Health APIs</span>
            <ExternalLink className="h-4 w-4 text-gray-400" />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
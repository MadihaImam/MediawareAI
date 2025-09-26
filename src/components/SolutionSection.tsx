import React from 'react';
import { CheckCircle, MessageCircle, Globe, Shield, Bell, Mic, Users, Baby } from 'lucide-react';

const SolutionSection = () => {
  const features = [
    {
      icon: <Shield className="h-6 w-6" />,
      text: "Preventive healthcare tips & viral disease precautions"
    },
    {
      icon: <CheckCircle className="h-6 w-6" />,
      text: "Symptom checker for common diseases"
    },
    {
      icon: <Baby className="h-6 w-6" />,
      text: "Infant vaccination reminders with detailed vaccine information"
    },
    {
      icon: <Globe className="h-6 w-6" />,
      text: "Real-time outbreak alerts to you & your neighbors"
    },
    {
      icon: <Mic className="h-6 w-6" />,
      text: "Voice-to-text support for illiterate users"
    },
    {
      icon: <Users className="h-6 w-6" />,
      text: "Community-wide disease prevention alerts"
    }
  ];

  return (
    <section id="solution" className="py-16 bg-gradient-to-br from-blue-50 to-green-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Your Health Buddy on WhatsApp & SMS
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-8 leading-relaxed">
            MediaWare is a multilingual chatbot that connects directly with government health 
            databases (CoWIN, IDSP, HMIS). Once you register, no need to visit websites - 
            everything is handled via WhatsApp & SMS:
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="space-y-6">
            {features.map((feature, index) => (
              <div key={index} className="flex items-center space-x-4 p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
                <div className="flex-shrink-0 text-green-600">
                  {feature.icon}
                </div>
                <span className="text-gray-900 font-medium">✅ {feature.text}</span>
              </div>
            ))}
            
            <div className="pt-6">
              <button className="group bg-green-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-green-700 transition-all duration-300 flex items-center space-x-2 transform hover:scale-105">
                <MessageCircle className="h-5 w-5 group-hover:animate-pulse" />
                <span>🚀 Try the Chatbot Now</span>
              </button>
            </div>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-lg">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">How It Works</h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-bold">1</div>
                <span className="text-gray-700">User sends text/voice message via WhatsApp/SMS</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center text-sm font-bold">2</div>
                <span className="text-gray-700">AI processes query using Rasa + Dialogflow</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-purple-500 text-white rounded-full flex items-center justify-center text-sm font-bold">3</div>
                <span className="text-gray-700">System connects to Govt Health APIs</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-orange-500 text-white rounded-full flex items-center justify-center text-sm font-bold">4</div>
                <span className="text-gray-700">Multilingual response in Odia, Hindi, English</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-red-500 text-white rounded-full flex items-center justify-center text-sm font-bold">5</div>
                <span className="text-gray-700">Auto-alerts sent to community during outbreaks</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SolutionSection;
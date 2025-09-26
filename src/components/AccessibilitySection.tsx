 import React from 'react';
import { Mic, Volume2, Type, Users, Phone, MessageSquare } from 'lucide-react';

const AccessibilitySection: React.FC = () => {
  const accessibilityFeatures = [
    {
      icon: <Mic className="h-8 w-8 text-blue-600" />,
      title: 'Voice-to-Text Support',
      description: 'Speak your health questions in Odia, Hindi, or English. Perfect for illiterate users.',
      example: "🎤 'Mote jwar heuchi, ki kariba?' → Text response with voice reply",
    },
    {
      icon: <Volume2 className="h-8 w-8 text-green-600" />,
      title: 'Text-to-Voice Responses',
      description: 'Get audio responses in your local language for easy understanding.',
      example: '🔊 Health advice delivered as voice messages on WhatsApp',
    },
    {
      icon: <Type className="h-8 w-8 text-purple-600" />,
      title: 'Simple Text Interface',
      description: 'Easy-to-understand messages with emojis and simple language.',
      example: '💊 Take medicine 2 times daily. Morning & evening. 🌅🌆',
    },
    {
      icon: <Phone className="h-8 w-8 text-orange-600" />,
      title: 'Works on Basic Phones',
      description: 'SMS support for feature phones without internet connectivity.',
      example: "📱 SMS: 'Fever remedy: Rest, fluids, paracetamol. Call 108 if severe.'",
    },
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-blue-50 to-purple-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <Users className="h-12 w-12 text-blue-600 mx-auto mb-4" />
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Healthcare for Everyone
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Breaking barriers with voice support, simple language, and multi-platform access. No literacy required — just speak your health concerns.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid gap-8 md:grid-cols-2">
          {accessibilityFeatures.map((feature, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300"
            >
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">{feature.icon}</div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-600 mb-3">{feature.description}</p>
                  <div className="bg-blue-50 p-3 rounded-lg">
                    <p className="text-sm text-blue-800 font-medium">Example: {feature.example}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* WhatsApp/SMS Info */}
        <div className="mt-12 bg-white p-8 rounded-xl shadow-lg">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">No Website Visits Needed</h3>
            <p className="text-lg text-gray-600">
              Once registered, everything happens through WhatsApp & SMS. No apps to download, no websites to remember.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <MessageSquare className="h-8 w-8 text-green-600 mx-auto mb-2" />
              <h4 className="font-semibold text-gray-900 mb-1">Register Once</h4>
              <p className="text-sm text-gray-600">Send "Hi" to get started</p>
            </div>
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <Mic className="h-8 w-8 text-blue-600 mx-auto mb-2" />
              <h4 className="font-semibold text-gray-900 mb-1">Ask Anything</h4>
              <p className="text-sm text-gray-600">Voice or text queries</p>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <Volume2 className="h-8 w-8 text-purple-600 mx-auto mb-2" />
              <h4 className="font-semibold text-gray-900 mb-1">Get Answers</h4>
              <p className="text-sm text-gray-600">Audio + text responses</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AccessibilitySection;

import React from 'react';
import { Shield, Droplets, Wind, Users, Thermometer } from 'lucide-react';

const PreventionSection = () => {
  const preventionTips = [
    {
      icon: <Droplets className="h-8 w-8 text-blue-600" />,
      disease: "Dengue & Malaria",
      tips: [
        "Remove stagnant water from containers",
        "Use mosquito nets while sleeping",
        "Wear full-sleeve clothes during dawn/dusk",
        "Keep surroundings clean and dry"
      ]
    },
    {
      icon: <Wind className="h-8 w-8 text-green-600" />,
      disease: "COVID-19 & Flu",
      tips: [
        "Wash hands frequently with soap",
        "Maintain 6 feet distance in crowds",
        "Wear masks in public places",
        "Get vaccinated as per schedule"
      ]
    },
    {
      icon: <Thermometer className="h-8 w-8 text-red-600" />,
      disease: "Diarrhea & Cholera",
      tips: [
        "Drink only boiled or bottled water",
        "Eat freshly cooked hot food",
        "Avoid street food and raw vegetables",
        "Maintain proper hand hygiene"
      ]
    },
    {
      icon: <Users className="h-8 w-8 text-purple-600" />,
      disease: "Tuberculosis",
      tips: [
        "Ensure good ventilation in living spaces",
        "Cover mouth while coughing/sneezing",
        "Complete TB treatment if diagnosed",
        "Maintain nutritious diet and immunity"
      ]
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <Shield className="h-12 w-12 text-green-600 mx-auto mb-4" />
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Disease Prevention Made Simple
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Get personalized prevention tips for common diseases in your area. 
            Our AI provides practical, easy-to-follow advice to keep you and your family healthy.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {preventionTips.map((prevention, index) => (
            <div key={index} className="bg-gray-50 p-6 rounded-xl hover:bg-gray-100 transition-colors">
              <div className="flex items-center space-x-3 mb-4">
                {prevention.icon}
                <h3 className="text-xl font-semibold text-gray-900">
                  {prevention.disease}
                </h3>
              </div>
              <ul className="space-y-2">
                {prevention.tips.map((tip, tipIndex) => (
                  <li key={tipIndex} className="flex items-start space-x-2">
                    <span className="text-green-600 font-bold mt-1">•</span>
                    <span className="text-gray-700">{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-gradient-to-r from-green-600 to-blue-600 p-8 rounded-xl text-white text-center">
          <h3 className="text-2xl font-bold mb-4">
            🎯 Personalized Prevention Alerts
          </h3>
          <p className="text-green-100 text-lg mb-6">
            "⚠️ Dengue cases rising in your area! Avoid water stagnation. Check fever symptoms. 
            Visit nearest health center if needed. Stay safe! - MediaWare Health Alert"
          </p>
          <div className="grid md:grid-cols-2 gap-4 text-sm">
            <div className="bg-white/10 p-4 rounded-lg">
              <strong>📱 SMS Alert:</strong> Sent to basic phones
            </div>
            <div className="bg-white/10 p-4 rounded-lg">
              <strong>💬 WhatsApp Alert:</strong> With images & voice messages
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PreventionSection;
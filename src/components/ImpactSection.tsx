import React from 'react';
import { Target, TrendingUp, Zap, Heart } from 'lucide-react';

const ImpactSection = () => {
  const metrics = [
    {
      icon: <Target className="h-8 w-8 text-green-600" />,
      value: "80%",
      label: "Accurate answers to health queries"
    },
    {
      icon: <TrendingUp className="h-8 w-8 text-blue-600" />,
      value: "20%+",
      label: "Increase in preventive healthcare awareness"
    },
    {
      icon: <Zap className="h-8 w-8 text-purple-600" />,
      value: "Faster",
      label: "Response to local outbreaks"
    }
  ];

  return (
    <section id="impact" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Transforming Communities with Trusted Health Info
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {metrics.map((metric, index) => (
            <div key={index} className="text-center p-6">
              <div className="flex justify-center mb-4">
                {metric.icon}
              </div>
              <div className="text-4xl font-bold text-gray-900 mb-2">
                {metric.value}
              </div>
              <p className="text-gray-600 font-medium">
                {metric.label}
              </p>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-green-600 to-blue-600 p-8 rounded-xl text-white text-center">
          <Heart className="h-12 w-12 text-white mx-auto mb-4" />
          <h3 className="text-2xl font-bold mb-4">
            Better health literacy → Fewer hospital visits → Safer communities
          </h3>
          <p className="text-green-100 text-lg">
            Empowering communities with accessible, accurate healthcare information in their preferred language
          </p>
        </div>
      </div>
    </section>
  );
};

export default ImpactSection;
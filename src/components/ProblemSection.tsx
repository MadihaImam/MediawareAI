import React from 'react';
import { AlertCircle, Globe, Clock } from 'lucide-react';

const ProblemSection = () => {
  const problems = [
    {
      icon: <Globe className="h-8 w-8 text-red-500" />,
      title: "Limited Access to Information",
      description: "Rural and semi-urban areas struggle with verified healthcare information access"
    },
    {
      icon: <AlertCircle className="h-8 w-8 text-orange-500" />,
      title: "Misinformation Spreads Fast",
      description: "False health information travels faster than facts, creating dangerous situations"
    },
    {
      icon: <Clock className="h-8 w-8 text-yellow-500" />,
      title: "Delayed Outbreak Alerts",
      description: "Critical health alerts often arrive too late for effective community response"
    }
  ];

  return (
    <section id="about" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Why MediaWare?
          </h2>
          <p className="text-lg text-gray-600 max-w-4xl mx-auto leading-relaxed">
            In rural and semi-urban areas, many people struggle with limited access to verified 
            healthcare information. Misinformation spreads faster than facts, and outbreak alerts 
            often arrive too late. Communities need a simple, trusted tool they can use on basic 
            phones or WhatsApp.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {problems.map((problem, index) => (
            <div key={index} className="text-center p-6 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors">
              <div className="flex justify-center mb-4">
                {problem.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {problem.title}
              </h3>
              <p className="text-gray-600">
                {problem.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;
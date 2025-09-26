import React from 'react';
import { Server, Database, Cloud, Zap, MessageCircle } from 'lucide-react';

const TechnicalSection = () => {
  const techStack = [
    {
      icon: <Server className="h-8 w-8 text-blue-600" />,
      category: "Backend",
      technologies: "Rasa + Dialogflow CX + FastAPI"
    },
    {
      icon: <Database className="h-8 w-8 text-green-600" />,
      category: "Data Sources",
      technologies: "Govt APIs (CoWIN, IDSP, HMIS)"
    },
    {
      icon: <Zap className="h-8 w-8 text-purple-600" />,
      category: "Access",
      technologies: "WhatsApp Business API, SMS Gateway"
    },
    {
      icon: <Cloud className="h-8 w-8 text-orange-600" />,
      category: "Deployment",
      technologies: "NIC Cloud / AWS India"
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            How It Works
          </h2>
          <p className="text-lg text-gray-600 mb-2">
            <span className="font-semibold">Secure. Scalable. Built for India.</span>
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {techStack.map((tech, index) => (
            <div key={index} className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow text-center">
              <div className="flex justify-center mb-4">
                {tech.icon}
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {tech.category}
              </h3>
              <p className="text-sm text-gray-600">
                {tech.technologies}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-white p-8 rounded-xl shadow-lg">
          <h3 className="text-xl font-semibold text-gray-900 mb-6 text-center">
            System Architecture
          </h3>
          <div className="grid md:grid-cols-5 gap-4 items-center">
            <div className="bg-blue-50 p-4 rounded-lg text-center">
              <MessageCircle className="h-8 w-8 text-blue-600 mx-auto mb-2" />
              <span className="text-sm font-medium">User Interface</span>
            </div>
            <div className="hidden md:flex justify-center">
              <div className="h-px bg-gray-300 w-8"></div>
            </div>
            <div className="bg-green-50 p-4 rounded-lg text-center">
              <Server className="h-8 w-8 text-green-600 mx-auto mb-2" />
              <span className="text-sm font-medium">AI Engine</span>
            </div>
            <div className="hidden md:flex justify-center">
              <div className="h-px bg-gray-300 w-8"></div>
            </div>
            <div className="bg-purple-50 p-4 rounded-lg text-center">
              <Database className="h-8 w-8 text-purple-600 mx-auto mb-2" />
              <span className="text-sm font-medium">Health APIs</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechnicalSection;
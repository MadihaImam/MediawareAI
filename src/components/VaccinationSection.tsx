import React from 'react';
import { Baby, Calendar, Shield, AlertCircle } from 'lucide-react';

const VaccinationSection = () => {
  const vaccines = [
    {
      age: "Birth",
      vaccine: "BCG & Hepatitis B",
      purpose: "Protects against tuberculosis and hepatitis B infection",
      alert: "🍼 Time for your baby's first vaccines! BCG protects against TB, Hepatitis B prevents liver infection."
    },
    {
      age: "6 weeks",
      vaccine: "DPT, Polio, Hib",
      purpose: "Prevents diphtheria, pertussis, tetanus, polio, and Haemophilus influenzae",
      alert: "👶 Your 6-week-old needs DPT & Polio vaccines. These protect against serious childhood diseases."
    },
    {
      age: "9 months",
      vaccine: "Measles",
      purpose: "Prevents measles, a highly contagious viral disease",
      alert: "🎂 9-month milestone! Measles vaccine protects your child from this serious viral infection."
    },
    {
      age: "12-15 months",
      vaccine: "MMR",
      purpose: "Protects against measles, mumps, and rubella",
      alert: "🌟 MMR vaccine time! This triple protection keeps your toddler safe from measles, mumps & rubella."
    }
  ];

  return (
    <section className="py-16 bg-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <Baby className="h-12 w-12 text-blue-600 mx-auto mb-4" />
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Smart Vaccination Reminders
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Never miss your child's vaccination schedule. Get timely WhatsApp & SMS alerts 
            with detailed information about each vaccine and its importance.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {vaccines.map((vaccine, index) => (
            <div key={index} className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <Calendar className="h-6 w-6 text-blue-600" />
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">{vaccine.age}</h3>
                    <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs font-medium">
                      {vaccine.vaccine}
                    </span>
                  </div>
                  <p className="text-gray-600 mb-3">{vaccine.purpose}</p>
                  <div className="bg-green-50 p-3 rounded-lg border-l-4 border-green-400">
                    <div className="flex items-start space-x-2">
                      <AlertCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <p className="text-sm text-green-800 font-medium">Sample Alert:</p>
                    </div>
                    <p className="text-sm text-green-700 mt-1">{vaccine.alert}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-gradient-to-r from-blue-600 to-green-600 p-8 rounded-xl text-white text-center">
          <Shield className="h-12 w-12 text-white mx-auto mb-4" />
          <h3 className="text-2xl font-bold mb-4">
            Automated Vaccination Tracking
          </h3>
          <p className="text-blue-100 text-lg mb-6">
            Register once, get lifetime reminders. Our system tracks your child's vaccination 
            schedule and sends timely alerts with complete vaccine information.
          </p>
          <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
            Register for Vaccination Alerts
          </button>
        </div>
      </div>
    </section>
  );
};

export default VaccinationSection;
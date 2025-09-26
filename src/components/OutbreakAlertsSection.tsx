import React from 'react';
import { AlertTriangle, MapPin, Clock, Users, Megaphone } from 'lucide-react';

const OutbreakAlertsSection = () => {
  // Placeholder data for real-time alerts
  const alerts = [
    {
      id: 1,
      type: "Dengue Outbreak",
      location: "Bhubaneswar, Odisha",
      timestamp: "2 hours ago",
      severity: "high",
      description: "Increased cases reported in Patia and Chandrasekharpur areas",
      communityAlert: "🚨 Alert sent to 2,500+ neighbors in 5km radius"
    },
    {
      id: 2,
      type: "Vaccination Drive",
      location: "Cuttack District",
      timestamp: "5 hours ago",
      severity: "medium",
      description: "Free COVID-19 booster shots available at community centers",
      communityAlert: "📢 Notified 1,200+ families with children"
    },
    {
      id: 3,
      type: "Health Advisory",
      location: "Puri District",
      timestamp: "1 day ago",
      severity: "low",
      description: "Seasonal flu precautions recommended due to weather changes",
      communityAlert: "💬 Prevention tips sent to 800+ community members"
    }
  ];

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'text-red-600 bg-red-50 border-red-200';
      case 'medium': return 'text-orange-600 bg-orange-50 border-orange-200';
      case 'low': return 'text-blue-600 bg-blue-50 border-blue-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <AlertTriangle className="h-12 w-12 text-red-500 mx-auto mb-4" />
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Community-Wide Health Alerts
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            When disease outbreaks occur, we instantly alert you AND your neighbors 
            within a 5km radius. Community-wide protection through shared awareness.
          </p>
        </div>

        <div className="space-y-6">
          {alerts.map((alert) => (
            <div key={alert.id} className={`p-6 rounded-lg border-2 ${getSeverityColor(alert.severity)} transition-all hover:shadow-md`}>
              <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <h3 className="text-xl font-semibold">{alert.type}</h3>
                    <span className={`px-2 py-1 rounded text-xs font-medium uppercase ${alert.severity === 'high' ? 'bg-red-100 text-red-800' : alert.severity === 'medium' ? 'bg-orange-100 text-orange-800' : 'bg-blue-100 text-blue-800'}`}>
                      {alert.severity}
                    </span>
                  </div>
                  <p className="text-gray-700 mb-2">{alert.description}</p>
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <div className="flex items-center space-x-1">
                      <MapPin className="h-4 w-4" />
                      <span>{alert.location}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="h-4 w-4" />
                      <span>{alert.timestamp}</span>
                    </div>
                  </div>
                </div>
                <div className="mt-3 pt-3 border-t border-gray-200">
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <Users className="h-4 w-4" />
                    <span>{alert.communityAlert}</span>
                  </div>
                </div>
                <div className="mt-4 md:mt-0 md:ml-6">
                  <button className="bg-white text-gray-700 px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-50 transition-colors text-sm font-medium">
                    Get More Info
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <p className="text-sm text-gray-500 mb-4">
            Alerts are updated in real-time from government health databases and shared with entire communities
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors flex items-center space-x-2">
              <Megaphone className="h-5 w-5" />
              <span>Subscribe to Community Alerts</span>
            </button>
            <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
              Become a Community Health Volunteer
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OutbreakAlertsSection;
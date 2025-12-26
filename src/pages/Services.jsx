import React from 'react';
import { Heart, Brain, Bone, Baby, Activity, Scan, Ambulance, Syringe, HeartPulse, Smile, Stethoscope, Eye } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { services } from '../mock';

const Services = () => {
  const iconMap = {
    heart: Heart,
    brain: Brain,
    bone: Bone,
    baby: Baby,
    activity: Activity,
    scan: Scan,
    ambulance: Ambulance,
    syringe: Syringe,
    'heart-pulse': HeartPulse,
    smile: Smile,
    stethoscope: Stethoscope,
    eye: Eye
  };

  const getIcon = (iconName) => {
    const Icon = iconMap[iconName] || Heart;
    return Icon;
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-teal-600 to-cyan-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-6">Our Medical Services</h1>
          <p className="text-xl text-teal-100 max-w-3xl mx-auto">
            Comprehensive healthcare services delivered by expert medical professionals with state-of-the-art facilities
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => {
              const Icon = getIcon(service.icon);
              return (
                <Card key={service.id} className="group hover:shadow-2xl transition-all duration-300 border-2 hover:border-teal-200 transform hover:-translate-y-1">
                  <CardHeader>
                    <div className="bg-gradient-to-br from-teal-100 to-cyan-100 w-16 h-16 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                      <Icon className="h-8 w-8 text-teal-600" />
                    </div>
                    <CardTitle className="text-2xl text-gray-900">{service.name}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 leading-relaxed">{service.description}</p>
                    <div className="mt-6 pt-4 border-t border-gray-200">
                      <ul className="space-y-2 text-sm text-gray-600">
                        <li className="flex items-center space-x-2">
                          <div className="w-1.5 h-1.5 bg-teal-500 rounded-full"></div>
                          <span>Expert medical team</span>
                        </li>
                        <li className="flex items-center space-x-2">
                          <div className="w-1.5 h-1.5 bg-teal-500 rounded-full"></div>
                          <span>Advanced technology</span>
                        </li>
                        <li className="flex items-center space-x-2">
                          <div className="w-1.5 h-1.5 bg-teal-500 rounded-full"></div>
                          <span>Personalized care</span>
                        </li>
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Additional Services Info */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-3xl p-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl font-bold text-gray-900 mb-6">Why Choose Our Services?</h2>
                <div className="space-y-4">
                  <div className="flex items-start space-x-4">
                    <div className="bg-teal-500 text-white w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="font-bold">1</span>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">Board-Certified Specialists</h3>
                      <p className="text-gray-600">Our medical team consists of highly qualified and experienced professionals.</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="bg-teal-500 text-white w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="font-bold">2</span>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">State-of-the-Art Facilities</h3>
                      <p className="text-gray-600">Equipped with the latest medical technology and equipment.</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="bg-teal-500 text-white w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="font-bold">3</span>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">Patient-Centered Care</h3>
                      <p className="text-gray-600">We prioritize your comfort and well-being throughout your care journey.</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="bg-teal-500 text-white w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="font-bold">4</span>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">24/7 Emergency Services</h3>
                      <p className="text-gray-600">Round-the-clock emergency care available for urgent medical needs.</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1551076805-e1869033e561?w=800&h=600&fit=crop"
                  alt="Medical Services"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Facility Images */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Medical Departments</h2>
            <p className="text-xl text-gray-600">Advanced facilities for comprehensive care</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="rounded-2xl overflow-hidden shadow-xl transform hover:scale-105 transition-transform duration-300">
              <img
                src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=400&h=300&fit=crop"
                alt="Hospital Department"
                className="w-full h-48 object-cover"
              />
              <div className="p-4 bg-white">
                <h3 className="font-bold text-gray-900">Emergency Care</h3>
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-xl transform hover:scale-105 transition-transform duration-300">
              <img
                src="https://images.unsplash.com/photo-1581594549595-35f6edc7b762?w=400&h=300&fit=crop"
                alt="ICU"
                className="w-full h-48 object-cover"
              />
              <div className="p-4 bg-white">
                <h3 className="font-bold text-gray-900">Intensive Care</h3>
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-xl transform hover:scale-105 transition-transform duration-300">
              <img
                src="https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=400&h=300&fit=crop"
                alt="Patient Rooms"
                className="w-full h-48 object-cover"
              />
              <div className="p-4 bg-white">
                <h3 className="font-bold text-gray-900">Patient Rooms</h3>
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-xl transform hover:scale-105 transition-transform duration-300">
              <img
                src="https://images.unsplash.com/photo-1516841273335-e39b37888115?w=400&h=300&fit=crop"
                alt="Surgery"
                className="w-full h-48 object-cover"
              />
              <div className="p-4 bg-white">
                <h3 className="font-bold text-gray-900">Operating Theater</h3>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
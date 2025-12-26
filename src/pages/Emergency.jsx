import React from 'react';
import { Phone, Clock, MapPin, Ambulance, AlertCircle, Heart, Activity } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Alert, AlertDescription } from '../components/ui/alert';
import { hospitalInfo } from '../mock';

const Emergency = () => {
  const emergencyServices = [
    {
      icon: Ambulance,
      title: '24/7 Ambulance Service',
      description: 'Rapid response ambulance services equipped with advanced life support systems.'
    },
    {
      icon: Heart,
      title: 'Cardiac Emergency',
      description: 'Immediate care for heart attacks, chest pain, and cardiac emergencies.'
    },
    {
      icon: Activity,
      title: 'Trauma Care',
      description: 'Expert trauma team for accidents, injuries, and critical conditions.'
    },
    {
      icon: AlertCircle,
      title: 'Critical Care Unit',
      description: 'State-of-the-art ICU with 24/7 monitoring and expert medical staff.'
    }
  ];

  const emergencySituations = [
    'Chest pain or pressure',
    'Severe bleeding or wounds',
    'Difficulty breathing',
    'Sudden severe headache',
    'Loss of consciousness',
    'Severe allergic reactions',
    'Poisoning or overdose',
    'Severe burns',
    'Stroke symptoms',
    'Major fractures or injuries',
    'Severe abdominal pain',
    'High fever with confusion'
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-red-600 to-red-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Ambulance className="h-16 w-16 mx-auto mb-6 animate-pulse" />
          <h1 className="text-5xl font-bold mb-6">Emergency Services</h1>
          <p className="text-xl text-red-100 max-w-3xl mx-auto mb-8">
            Available 24/7 for immediate medical attention
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href={`tel:${hospitalInfo.emergency}`}>
              <Button size="lg" className="bg-white text-red-600 hover:bg-gray-100 text-xl px-8 py-6 shadow-2xl">
                <Phone className="mr-3 h-6 w-6" />
                Call Emergency: {hospitalInfo.emergency}
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Alert Banner */}
      <section className="py-8 bg-yellow-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Alert className="border-yellow-400 bg-yellow-50">
            <AlertCircle className="h-5 w-5 text-yellow-600" />
            <AlertDescription className="text-yellow-900 font-medium text-lg">
              For life-threatening emergencies, call {hospitalInfo.emergency} immediately or dial 911
            </AlertDescription>
          </Alert>
        </div>
      </section>

      {/* Emergency Services */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Emergency Services</h2>
            <p className="text-xl text-gray-600">Comprehensive emergency care when you need it most</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {emergencyServices.map((service, index) => {
              const Icon = service.icon;
              return (
                <Card key={index} className="text-center hover:shadow-xl transition-all duration-300 border-2 hover:border-red-200">
                  <CardContent className="p-6">
                    <div className="bg-gradient-to-br from-red-100 to-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 transform hover:scale-110 transition-transform duration-300">
                      <Icon className="h-8 w-8 text-red-600" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{service.title}</h3>
                    <p className="text-gray-600 text-sm">{service.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* When to Visit Emergency */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">When to Visit the Emergency Room</h2>
              <p className="text-gray-600 mb-8 text-lg">
                Seek immediate emergency care if you or someone else experiences any of these conditions:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {emergencySituations.map((situation, index) => (
                  <div key={index} className="flex items-start space-x-3 bg-white p-3 rounded-lg shadow-sm border border-gray-100">
                    <AlertCircle className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{situation}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-6">
              <Card className="border-2 border-teal-100 shadow-xl">
                <CardHeader className="bg-gradient-to-r from-teal-50 to-cyan-50">
                  <CardTitle className="flex items-center space-x-2">
                    <Clock className="h-6 w-6 text-teal-600" />
                    <span>Emergency Department Hours</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <p className="text-2xl font-bold text-gray-900 mb-2">Open 24/7</p>
                  <p className="text-gray-600">Our emergency department is always open and ready to serve you.</p>
                </CardContent>
              </Card>

              <Card className="border-2 border-teal-100 shadow-xl">
                <CardHeader className="bg-gradient-to-r from-teal-50 to-cyan-50">
                  <CardTitle className="flex items-center space-x-2">
                    <MapPin className="h-6 w-6 text-teal-600" />
                    <span>Emergency Department Location</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <p className="text-gray-900 font-medium mb-4">{hospitalInfo.address}</p>
                  <a href={hospitalInfo.googleMapsLink} target="_blank" rel="noopener noreferrer">
                    <Button className="w-full bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-600 hover:to-cyan-700 text-white">
                      Get Directions
                    </Button>
                  </a>
                </CardContent>
              </Card>

              <Card className="border-2 border-red-100 shadow-xl">
                <CardHeader className="bg-gradient-to-r from-red-50 to-orange-50">
                  <CardTitle className="flex items-center space-x-2">
                    <Phone className="h-6 w-6 text-red-600" />
                    <span>Emergency Contact</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <p className="text-gray-600 mb-2">24/7 Emergency Hotline</p>
                  <a href={`tel:${hospitalInfo.emergency}`} className="text-2xl font-bold text-red-600 hover:text-red-700">
                    {hospitalInfo.emergency}
                  </a>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* What to Expect */}
      <section className="py-20 bg-gradient-to-br from-teal-50 to-cyan-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-8 text-center">What to Expect</h2>
          <div className="space-y-6">
            <Card className="border-2 border-teal-100 bg-white">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-teal-500 text-white w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-lg">
                    1
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Arrival & Triage</h3>
                    <p className="text-gray-600">Upon arrival, you'll be assessed by our triage nurse who will prioritize care based on the severity of your condition.</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 border-teal-100 bg-white">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-teal-500 text-white w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-lg">
                    2
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Medical Evaluation</h3>
                    <p className="text-gray-600">Our emergency physicians will conduct a thorough examination and may order necessary tests or imaging.</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 border-teal-100 bg-white">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-teal-500 text-white w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-lg">
                    3
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Treatment & Care</h3>
                    <p className="text-gray-600">You'll receive appropriate treatment and care. In some cases, you may be admitted to the hospital for further observation.</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 border-teal-100 bg-white">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-teal-500 text-white w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-lg">
                    4
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Discharge & Follow-up</h3>
                    <p className="text-gray-600">Upon discharge, you'll receive care instructions and follow-up appointments as needed.</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Emergency;
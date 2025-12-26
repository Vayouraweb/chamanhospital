import React from 'react';
import { Award, Heart, Users, Building2, CheckCircle, TrendingUp } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { hospitalInfo, stats } from '../mock';

const About = () => {
  const values = [
    {
      icon: Heart,
      title: 'Compassionate Care',
      description: 'We treat every patient with empathy, respect, and personalized attention.'
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'Committed to providing the highest quality medical care with cutting-edge technology.'
    },
    {
      icon: Users,
      title: 'Patient-Centered',
      description: 'Your health and well-being are at the heart of everything we do.'
    },
    {
      icon: TrendingUp,
      title: 'Innovation',
      description: 'Continuously advancing our practices to deliver the best outcomes.'
    }
  ];

  const milestones = [
    { year: '1995', event: 'Chaman Hospital founded with 50 beds' },
    { year: '2005', event: 'Expanded to 200 beds with advanced ICU facilities' },
    { year: '2015', event: 'Introduced robotic surgery and advanced imaging' },
    { year: '2020', event: 'Became a leading multi-specialty hospital' },
    { year: '2024', event: 'Serving 50,000+ patients with 150+ doctors' }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-teal-600 to-cyan-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-6">About {hospitalInfo.name}</h1>
          <p className="text-xl text-teal-100 max-w-3xl mx-auto leading-relaxed">
            {hospitalInfo.description}
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-2xl p-6 transform hover:scale-105 transition-transform duration-300">
                  <h3 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-cyan-600 mb-2">
                    {stat.value}
                  </h3>
                  <p className="text-gray-600 font-medium">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <Card className="border-2 border-teal-100 shadow-xl">
              <CardContent className="p-8">
                <div className="bg-gradient-to-br from-teal-500 to-cyan-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                  <Building2 className="h-8 w-8 text-white" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Mission</h2>
                <p className="text-gray-600 leading-relaxed text-lg">
                  To provide accessible, affordable, and exceptional healthcare services to our community. 
                  We strive to improve the health and well-being of every patient through compassionate care, 
                  medical excellence, and innovative treatment approaches.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 border-cyan-100 shadow-xl">
              <CardContent className="p-8">
                <div className="bg-gradient-to-br from-cyan-500 to-blue-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                  <Award className="h-8 w-8 text-white" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Vision</h2>
                <p className="text-gray-600 leading-relaxed text-lg">
                  To be the leading healthcare provider recognized for clinical excellence, patient safety, 
                  and compassionate care. We envision a healthier community where advanced medical technology 
                  meets personalized attention for every individual.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Core Values</h2>
            <p className="text-xl text-gray-600">The principles that guide everything we do</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Card key={index} className="text-center hover:shadow-xl transition-shadow duration-300 border-2 hover:border-teal-200">
                  <CardContent className="p-6">
                    <div className="bg-gradient-to-br from-teal-100 to-cyan-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 transform hover:scale-110 transition-transform duration-300">
                      <Icon className="h-8 w-8 text-teal-600" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{value.title}</h3>
                    <p className="text-gray-600">{value.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Journey</h2>
            <p className="text-xl text-gray-600">30 years of serving the community</p>
          </div>
          <div className="space-y-8">
            {milestones.map((milestone, index) => (
              <div key={index} className="flex items-start space-x-6 group">
                <div className="bg-gradient-to-br from-teal-500 to-cyan-600 text-white font-bold px-4 py-2 rounded-lg shadow-lg group-hover:scale-110 transition-transform duration-300">
                  {milestone.year}
                </div>
                <div className="flex-1 bg-white p-6 rounded-lg shadow-md border-2 border-gray-100 group-hover:border-teal-200 transition-colors duration-300">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-5 w-5 text-teal-600" />
                    <p className="text-gray-800 font-medium">{milestone.event}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Image Section */}
      <section className="py-20 bg-gradient-to-br from-teal-50 to-cyan-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our State-of-the-Art Facilities</h2>
            <p className="text-xl text-gray-600">Modern healthcare infrastructure for your comfort and care</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="rounded-2xl overflow-hidden shadow-xl transform hover:scale-105 transition-transform duration-300">
              <img
                src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=600&h=400&fit=crop"
                alt="Hospital Building"
                className="w-full h-64 object-cover"
              />
            </div>
            <div className="rounded-2xl overflow-hidden shadow-xl transform hover:scale-105 transition-transform duration-300">
              <img
                src="https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=600&h=400&fit=crop"
                alt="Medical Team"
                className="w-full h-64 object-cover"
              />
            </div>
            <div className="rounded-2xl overflow-hidden shadow-xl transform hover:scale-105 transition-transform duration-300">
              <img
                src="https://images.unsplash.com/photo-1516841273335-e39b37888115?w=600&h=400&fit=crop"
                alt="Patient Care"
                className="w-full h-64 object-cover"
              />
            </div>
            <div className="rounded-2xl overflow-hidden shadow-xl transform hover:scale-105 transition-transform duration-300">
              <img
                src="https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=600&h=400&fit=crop"
                alt="Hospital Room"
                className="w-full h-64 object-cover"
              />
            </div>
            <div className="rounded-2xl overflow-hidden shadow-xl transform hover:scale-105 transition-transform duration-300">
              <img
                src="https://images.unsplash.com/photo-1581594549595-35f6edc7b762?w=600&h=400&fit=crop"
                alt="Medical Equipment"
                className="w-full h-64 object-cover"
              />
            </div>
            <div className="rounded-2xl overflow-hidden shadow-xl transform hover:scale-105 transition-transform duration-300">
              <img
                src="https://images.unsplash.com/photo-1551076805-e1869033e561?w=600&h=400&fit=crop"
                alt="Hospital Corridor"
                className="w-full h-64 object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
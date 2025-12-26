import React from 'react';
import { Clock, GraduationCap, Award } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { doctors } from '../mock';
import { Link } from 'react-router-dom';

const Doctors = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-teal-600 to-cyan-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-6">Meet Our Expert Doctors</h1>
          <p className="text-xl text-teal-100 max-w-3xl mx-auto">
            Our team of board-certified physicians and specialists are dedicated to providing you with the highest quality care
          </p>
        </div>
      </section>

      {/* Doctors Grid */}
      <section className="py-20 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {doctors.map((doctor) => (
              <Card key={doctor.id} className="group hover:shadow-2xl transition-all duration-300 overflow-hidden border-2 hover:border-teal-200 transform hover:-translate-y-1">
                <div className="relative overflow-hidden">
                  <img
                    src={doctor.image}
                    alt={doctor.name}
                    className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                    <Link to="/book-appointment" className="w-full">
                      <Button className="w-full bg-white text-teal-600 hover:bg-gray-100">
                        Book Appointment
                      </Button>
                    </Link>
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{doctor.name}</h3>
                  <p className="text-teal-600 font-semibold text-lg mb-4">{doctor.specialization}</p>
                  
                  <div className="space-y-3">
                    <div className="flex items-start space-x-3">
                      <Clock className="h-5 w-5 text-gray-500 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm text-gray-600 font-medium">Experience</p>
                        <p className="text-gray-900">{doctor.experience}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-3">
                      <GraduationCap className="h-5 w-5 text-gray-500 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm text-gray-600 font-medium">Education</p>
                        <p className="text-gray-900">{doctor.education}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-3">
                      <Award className="h-5 w-5 text-gray-500 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm text-gray-600 font-medium">Availability</p>
                        <p className="text-gray-900">{doctor.availability}</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-teal-50 to-cyan-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Ready to Schedule an Appointment?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Book a consultation with our expert doctors today
          </p>
          <Link to="/book-appointment">
            <Button size="lg" className="bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-600 hover:to-cyan-700 text-white shadow-lg">
              Book Your Appointment
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Doctors;
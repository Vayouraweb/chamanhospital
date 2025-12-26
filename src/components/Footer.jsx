import React from 'react';
import { Link } from 'react-router-dom';
import { Activity, Phone, Mail, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import { hospitalInfo } from '../mock';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About Section */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="bg-gradient-to-br from-teal-500 to-cyan-600 p-2 rounded-lg">
                <Activity className="h-5 w-5 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white">{hospitalInfo.name}</h3>
            </div>
            <p className="text-sm text-gray-400 mb-4">
              {hospitalInfo.description}
            </p>
            <div className="flex space-x-3">
              <a href="#" className="bg-gray-800 p-2 rounded-lg hover:bg-teal-600 transition-colors duration-300">
                <Facebook className="h-4 w-4" />
              </a>
              <a href="#" className="bg-gray-800 p-2 rounded-lg hover:bg-teal-600 transition-colors duration-300">
                <Twitter className="h-4 w-4" />
              </a>
              <a href="#" className="bg-gray-800 p-2 rounded-lg hover:bg-teal-600 transition-colors duration-300">
                <Instagram className="h-4 w-4" />
              </a>
              <a href="#" className="bg-gray-800 p-2 rounded-lg hover:bg-teal-600 transition-colors duration-300">
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/about" className="text-sm hover:text-teal-400 transition-colors">About Us</Link>
              </li>
              <li>
                <Link to="/services" className="text-sm hover:text-teal-400 transition-colors">Our Services</Link>
              </li>
              <li>
                <Link to="/doctors" className="text-sm hover:text-teal-400 transition-colors">Our Doctors</Link>
              </li>
              <li>
                <Link to="/book-appointment" className="text-sm hover:text-teal-400 transition-colors">Book Appointment</Link>
              </li>
              <li>
                <Link to="/patient-portal" className="text-sm hover:text-teal-400 transition-colors">Patient Portal</Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Departments</h4>
            <ul className="space-y-2">
              <li className="text-sm hover:text-teal-400 transition-colors cursor-pointer">Cardiology</li>
              <li className="text-sm hover:text-teal-400 transition-colors cursor-pointer">Neurology</li>
              <li className="text-sm hover:text-teal-400 transition-colors cursor-pointer">Orthopedics</li>
              <li className="text-sm hover:text-teal-400 transition-colors cursor-pointer">Pediatrics</li>
              <li className="text-sm hover:text-teal-400 transition-colors cursor-pointer">Emergency</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-teal-500 flex-shrink-0 mt-0.5" />
                <span className="text-sm">{hospitalInfo.address}</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-teal-500 flex-shrink-0" />
                <span className="text-sm">{hospitalInfo.phone}</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-red-500 flex-shrink-0" />
                <div>
                  <span className="text-sm block">Emergency: {hospitalInfo.emergency}</span>
                  <span className="text-xs text-gray-500">24/7 Available</span>
                </div>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-teal-500 flex-shrink-0" />
                <span className="text-sm">{hospitalInfo.email}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} {hospitalInfo.name}. All rights reserved. | Established {hospitalInfo.established}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Label } from '../components/ui/label';
import { useToast } from '../hooks/use-toast';
import { hospitalInfo } from '../mock';

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const handleChange = (name, value) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.message) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Message Sent Successfully!",
      description: "We've received your message and will get back to you shortly.",
    });

    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    });
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-teal-600 to-cyan-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-6">Contact Us</h1>
          <p className="text-xl text-teal-100 max-w-3xl mx-auto">
            We're here to help. Reach out to us for any questions or concerns.
          </p>
        </div>
      </section>

      {/* Contact Information Cards */}
      <section className="py-20 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            <Card className="text-center hover:shadow-xl transition-shadow duration-300 border-2 hover:border-teal-200">
              <CardContent className="p-6">
                <div className="bg-gradient-to-br from-teal-100 to-cyan-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Phone className="h-8 w-8 text-teal-600" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">Phone</h3>
                <p className="text-gray-600 text-sm mb-2">General Inquiries</p>
                <a href={`tel:${hospitalInfo.phone}`} className="text-teal-600 hover:text-teal-700 font-medium">
                  {hospitalInfo.phone}
                </a>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-xl transition-shadow duration-300 border-2 hover:border-red-200">
              <CardContent className="p-6">
                <div className="bg-gradient-to-br from-red-100 to-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Phone className="h-8 w-8 text-red-600" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">Emergency</h3>
                <p className="text-gray-600 text-sm mb-2">24/7 Available</p>
                <a href={`tel:${hospitalInfo.emergency}`} className="text-red-600 hover:text-red-700 font-medium">
                  {hospitalInfo.emergency}
                </a>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-xl transition-shadow duration-300 border-2 hover:border-teal-200">
              <CardContent className="p-6">
                <div className="bg-gradient-to-br from-teal-100 to-cyan-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Mail className="h-8 w-8 text-teal-600" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">Email</h3>
                <p className="text-gray-600 text-sm mb-2">Send us a message</p>
                <a href={`mailto:${hospitalInfo.email}`} className="text-teal-600 hover:text-teal-700 font-medium text-sm">
                  {hospitalInfo.email}
                </a>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-xl transition-shadow duration-300 border-2 hover:border-teal-200">
              <CardContent className="p-6">
                <div className="bg-gradient-to-br from-teal-100 to-cyan-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Clock className="h-8 w-8 text-teal-600" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">Hours</h3>
                <p className="text-gray-600 text-sm mb-2">We're always here</p>
                <p className="text-teal-600 font-medium text-sm">{hospitalInfo.hours}</p>
              </CardContent>
            </Card>
          </div>

          {/* Contact Form and Map */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <Card className="border-2 border-teal-100 shadow-xl">
              <CardHeader className="bg-gradient-to-r from-teal-50 to-cyan-50">
                <CardTitle className="text-2xl">Send us a Message</CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-gray-700 font-medium">
                      Your Name <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="name"
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-gray-700 font-medium">
                      Email Address <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-gray-700 font-medium">
                      Phone Number (Optional)
                    </Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+1 (555) 000-0000"
                      value={formData.phone}
                      onChange={(e) => handleChange('phone', e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="subject" className="text-gray-700 font-medium">
                      Subject
                    </Label>
                    <Input
                      id="subject"
                      placeholder="How can we help you?"
                      value={formData.subject}
                      onChange={(e) => handleChange('subject', e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-gray-700 font-medium">
                      Message <span className="text-red-500">*</span>
                    </Label>
                    <Textarea
                      id="message"
                      placeholder="Your message here..."
                      value={formData.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      className="min-h-32"
                      required
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-600 hover:to-cyan-700 text-white"
                  >
                    <Send className="mr-2 h-5 w-5" />
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Location Info */}
            <div className="space-y-6">
              <Card className="border-2 border-teal-100 shadow-xl">
                <CardHeader className="bg-gradient-to-r from-teal-50 to-cyan-50">
                  <CardTitle className="flex items-center space-x-2">
                    <MapPin className="h-6 w-6 text-teal-600" />
                    <span>Visit Us</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <h3 className="font-bold text-gray-900 mb-2">{hospitalInfo.name}</h3>
                  <p className="text-gray-600 mb-4">{hospitalInfo.address}</p>
                  <a href={hospitalInfo.googleMapsLink} target="_blank" rel="noopener noreferrer">
                    <Button className="w-full bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-600 hover:to-cyan-700 text-white">
                      <MapPin className="mr-2 h-5 w-5" />
                      Get Directions
                    </Button>
                  </a>
                </CardContent>
              </Card>

              {/* Map */}
              <Card className="border-2 border-teal-100 shadow-xl overflow-hidden">
                <div className="h-80 bg-gray-200 relative">
                  <iframe
                    src="google.com/maps?gs_lcrp=EgZjaHJvbWUqBwgCEAAYgAQyBwgAEAAYgAQyEAgBEC4YrwEYxwEYgAQYjgUyBwgCEAAYgAQyDQgDEC4YrwEYxwEYgAQyBggEEEUYOTIGCAUQRRg8MgYIBhBFGDwyBggHEEUYPdIBCDYyMjJqMGo0qAIAsAIA&um=1&ie=UTF-8&fb=1&gl=in&sa=X&geocode=KaPs1Eb01w85MWNY0PdNngmw&daddr=Chaman+hospital,+Seal+RdBahadurgarh,+Bahadurgarh,+Patiala,+Punjab+147021"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    title="Chaman Hospital Location"
                  ></iframe>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gradient-to-br from-teal-50 to-cyan-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-8 text-center">Frequently Asked Questions</h2>
          <div className="space-y-4">
            <Card className="border-2 border-teal-100 bg-white">
              <CardContent className="p-6">
                <h3 className="font-bold text-gray-900 mb-2">What are your visiting hours?</h3>
                <p className="text-gray-600">General visiting hours are from 10:00 AM to 8:00 PM daily. ICU visiting hours may vary.</p>
              </CardContent>
            </Card>

            <Card className="border-2 border-teal-100 bg-white">
              <CardContent className="p-6">
                <h3 className="font-bold text-gray-900 mb-2">Do you accept insurance?</h3>
                <p className="text-gray-600">Yes, we accept most major insurance plans. Please contact our billing department for specific information.</p>
              </CardContent>
            </Card>

            <Card className="border-2 border-teal-100 bg-white">
              <CardContent className="p-6">
                <h3 className="font-bold text-gray-900 mb-2">How do I get my medical records?</h3>
                <p className="text-gray-600">You can request medical records through our patient portal or by contacting our medical records department.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
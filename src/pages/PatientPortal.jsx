import React, { useState } from 'react';
import { Search, User, Phone, Mail, MapPin, Calendar, Pill, FileText, AlertCircle } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Alert, AlertDescription } from '../components/ui/alert';
import { Badge } from '../components/ui/badge';
import { patients } from '../mock';

const PatientPortal = () => {
  const [patientId, setPatientId] = useState('');
  const [patientData, setPatientData] = useState(null);
  const [error, setError] = useState('');

  const handleSearch = () => {
    setError('');
    setPatientData(null);
    
    if (!patientId.trim()) {
      setError('Please enter a Patient ID');
      return;
    }

    const patient = patients.find(p => p.id.toUpperCase() === patientId.toUpperCase());
    
    if (patient) {
      setPatientData(patient);
    } else {
      setError('Patient ID not found. Please check and try again.');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Patient Portal</h1>
          <p className="text-xl text-gray-600">Access your medical records and appointments</p>
        </div>

        {/* Search Section */}
        <Card className="mb-8 border-2 border-teal-100 shadow-lg">
          <CardContent className="p-8">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Enter Your Patient ID
                </label>
                <Input
                  placeholder="e.g., PT001"
                  value={patientId}
                  onChange={(e) => setPatientId(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                  className="text-lg"
                />
                <p className="text-xs text-gray-500 mt-2">
                  Demo IDs: PT001, PT002, PT003
                </p>
              </div>
              <div className="flex items-end">
                <Button
                  onClick={handleSearch}
                  size="lg"
                  className="w-full md:w-auto bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-600 hover:to-cyan-700 text-white"
                >
                  <Search className="mr-2 h-5 w-5" />
                  Search Records
                </Button>
              </div>
            </div>

            {error && (
              <Alert className="mt-4 border-red-200 bg-red-50">
                <AlertCircle className="h-4 w-4 text-red-600" />
                <AlertDescription className="text-red-800">{error}</AlertDescription>
              </Alert>
            )}
          </CardContent>
        </Card>

        {/* Patient Data Display */}
        {patientData && (
          <div className="space-y-6 animate-fade-in">
            {/* Personal Information */}
            <Card className="border-2 border-teal-100 shadow-lg">
              <CardHeader className="bg-gradient-to-r from-teal-50 to-cyan-50">
                <CardTitle className="flex items-center space-x-2">
                  <User className="h-6 w-6 text-teal-600" />
                  <span>Personal Information</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Full Name</p>
                    <p className="text-lg font-semibold text-gray-900">{patientData.name}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Patient ID</p>
                    <p className="text-lg font-semibold text-gray-900">{patientData.id}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Age</p>
                    <p className="text-lg font-semibold text-gray-900">{patientData.age} years</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Blood Group</p>
                    <Badge className="bg-red-100 text-red-800 text-lg px-3 py-1">{patientData.bloodGroup}</Badge>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Phone className="h-4 w-4 text-gray-500" />
                    <p className="text-gray-900">{patientData.phone}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Mail className="h-4 w-4 text-gray-500" />
                    <p className="text-gray-900">{patientData.email}</p>
                  </div>
                  <div className="flex items-start space-x-2 md:col-span-2">
                    <MapPin className="h-4 w-4 text-gray-500 mt-1" />
                    <p className="text-gray-900">{patientData.address}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Medical History */}
            <Card className="border-2 border-teal-100 shadow-lg">
              <CardHeader className="bg-gradient-to-r from-teal-50 to-cyan-50">
                <CardTitle className="flex items-center space-x-2">
                  <FileText className="h-6 w-6 text-teal-600" />
                  <span>Medical History</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                {patientData.medicalHistory.length > 0 ? (
                  <div className="space-y-4">
                    {patientData.medicalHistory.map((record, index) => (
                      <div key={index} className="flex items-start justify-between p-4 bg-gray-50 rounded-lg">
                        <div>
                          <h4 className="font-semibold text-gray-900">{record.condition}</h4>
                          <p className="text-sm text-gray-600">Diagnosed: {record.diagnosedDate}</p>
                        </div>
                        <Badge className={record.status === 'Controlled' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}>
                          {record.status}
                        </Badge>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500 text-center py-4">No medical history available</p>
                )}
              </CardContent>
            </Card>

            {/* Appointments */}
            <Card className="border-2 border-teal-100 shadow-lg">
              <CardHeader className="bg-gradient-to-r from-teal-50 to-cyan-50">
                <CardTitle className="flex items-center space-x-2">
                  <Calendar className="h-6 w-6 text-teal-600" />
                  <span>Appointments</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                {patientData.appointments.length > 0 ? (
                  <div className="space-y-4">
                    {patientData.appointments.map((appointment, index) => (
                      <div key={index} className="p-4 bg-gray-50 rounded-lg border-l-4 border-teal-500">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center space-x-2 mb-2">
                              <Calendar className="h-4 w-4 text-gray-500" />
                              <span className="font-semibold text-gray-900">{appointment.date} at {appointment.time}</span>
                            </div>
                            <p className="text-gray-700"><span className="font-medium">Doctor:</span> {appointment.doctor}</p>
                            <p className="text-gray-700"><span className="font-medium">Department:</span> {appointment.department}</p>
                          </div>
                          <Badge className={appointment.status === 'Scheduled' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'}>
                            {appointment.status}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500 text-center py-4">No appointments scheduled</p>
                )}
              </CardContent>
            </Card>

            {/* Prescriptions */}
            <Card className="border-2 border-teal-100 shadow-lg">
              <CardHeader className="bg-gradient-to-r from-teal-50 to-cyan-50">
                <CardTitle className="flex items-center space-x-2">
                  <Pill className="h-6 w-6 text-teal-600" />
                  <span>Current Prescriptions</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                {patientData.prescriptions.length > 0 ? (
                  <div className="space-y-4">
                    {patientData.prescriptions.map((prescription, index) => (
                      <div key={index} className="p-4 bg-gray-50 rounded-lg">
                        <h4 className="font-semibold text-gray-900 mb-2">{prescription.medication}</h4>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-sm text-gray-600">
                          <p><span className="font-medium">Dosage:</span> {prescription.dosage}</p>
                          <p><span className="font-medium">Prescribed by:</span> {prescription.prescribedBy}</p>
                          <p><span className="font-medium">Date:</span> {prescription.date}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500 text-center py-4">No active prescriptions</p>
                )}
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};

export default PatientPortal;
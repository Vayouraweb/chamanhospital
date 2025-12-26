// Mock data for Chaman Hospital

export const hospitalInfo = {
  name: "Chaman Hospital",
  tagline: "Your Health, Our Priority",
  description: "Providing comprehensive healthcare services with state-of-the-art facilities and expert medical professionals.",
  established: "1995",
  phone: "098761 41923",
  emergency: "098761 41923",
  email: "info@chamanhospital.com",
  address: "Chaman Hospital, Healthcare Center",
  hours: "24/7 Emergency Services Available",
  googleMapsLink: "https://www.google.com/maps/search/Chaman+Hospital/@31.5204,74.3587,12z"
};

export const stats = [
  { label: "Expert Doctors", value: "150+" },
  { label: "Happy Patients", value: "50,000+" },
  { label: "Departments", value: "25+" },
  { label: "Years of Service", value: "30+" }
];

export const services = [
  {
    id: 1,
    name: "Cardiology",
    description: "Comprehensive heart care with advanced diagnostics and treatment options.",
    icon: "heart"
  },
  {
    id: 2,
    name: "Neurology",
    description: "Expert care for neurological disorders and brain health.",
    icon: "brain"
  },
  {
    id: 3,
    name: "Orthopedics",
    description: "Bone, joint, and muscle care with surgical and non-surgical treatments.",
    icon: "bone"
  },
  {
    id: 4,
    name: "Pediatrics",
    description: "Specialized healthcare for infants, children, and adolescents.",
    icon: "baby"
  },
  {
    id: 5,
    name: "Oncology",
    description: "Comprehensive cancer care with latest treatment technologies.",
    icon: "activity"
  },
  {
    id: 6,
    name: "Radiology",
    description: "Advanced imaging services including MRI, CT scans, and X-rays.",
    icon: "scan"
  },
  {
    id: 7,
    name: "Emergency Medicine",
    description: "24/7 emergency care for acute medical conditions.",
    icon: "ambulance"
  },
  {
    id: 8,
    name: "Surgery",
    description: "State-of-the-art surgical facilities with experienced surgeons.",
    icon: "syringe"
  },
  {
    id: 9,
    name: "Maternity Care",
    description: "Complete prenatal, delivery, and postnatal care services.",
    icon: "heart-pulse"
  },
  {
    id: 10,
    name: "Dental Care",
    description: "Comprehensive dental services for all ages.",
    icon: "smile"
  }
];

export const doctors = [
  {
    id: 1,
    name: "Dr. Sarah Mitchell",
    specialization: "Cardiologist",
    experience: "15 years",
    education: "MD, Harvard Medical School",
    availability: "Mon-Fri, 9AM-5PM",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=400&fit=crop"
  },
  {
    id: 2,
    name: "Dr. Michael Chen",
    specialization: "Neurologist",
    experience: "12 years",
    education: "MD, Johns Hopkins University",
    availability: "Mon-Wed, 10AM-6PM",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop"
  },
  {
    id: 3,
    name: "Dr. Emily Rodriguez",
    specialization: "Pediatrician",
    experience: "10 years",
    education: "MD, Stanford University",
    availability: "Tue-Sat, 8AM-4PM",
    image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&h=400&fit=crop"
  },
  {
    id: 4,
    name: "Dr. James Wilson",
    specialization: "Orthopedic Surgeon",
    experience: "18 years",
    education: "MD, Yale School of Medicine",
    availability: "Mon-Thu, 9AM-5PM",
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&h=400&fit=crop"
  },
  {
    id: 5,
    name: "Dr. Priya Sharma",
    specialization: "Oncologist",
    experience: "14 years",
    education: "MD, Mayo Clinic",
    availability: "Mon-Fri, 10AM-4PM",
    image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=400&h=400&fit=crop"
  },
  {
    id: 6,
    name: "Dr. Robert Lee",
    specialization: "Emergency Medicine",
    experience: "20 years",
    education: "MD, Columbia University",
    availability: "24/7 On-Call",
    image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=400&h=400&fit=crop"
  }
];

export const testimonials = [
  {
    id: 1,
    name: "Jennifer Adams",
    rating: 5,
    comment: "Exceptional care and professionalism. The staff went above and beyond to ensure my comfort during my stay.",
    date: "2024-12-15"
  },
  {
    id: 2,
    name: "David Thompson",
    rating: 5,
    comment: "Dr. Mitchell saved my life with her expertise in cardiology. Forever grateful to Chaman Hospital.",
    date: "2024-12-10"
  },
  {
    id: 3,
    name: "Maria Garcia",
    rating: 5,
    comment: "The maternity care I received was outstanding. The team made me feel safe and supported throughout.",
    date: "2024-12-05"
  },
  {
    id: 4,
    name: "Robert Johnson",
    rating: 5,
    comment: "State-of-the-art facilities and compassionate care. Highly recommend for any medical needs.",
    date: "2024-11-28"
  }
];

export const patients = [
  {
    id: "PT001",
    name: "John Doe",
    age: 45,
    bloodGroup: "A+",
    phone: "+1 (555) 234-5678",
    email: "john.doe@email.com",
    address: "456 Oak Street, Healthcare City",
    medicalHistory: [
      { condition: "Hypertension", diagnosedDate: "2020-05-15", status: "Ongoing" },
      { condition: "Type 2 Diabetes", diagnosedDate: "2021-08-20", status: "Controlled" }
    ],
    appointments: [
      { date: "2024-12-28", time: "10:00 AM", doctor: "Dr. Sarah Mitchell", department: "Cardiology", status: "Scheduled" },
      { date: "2024-11-15", time: "2:00 PM", doctor: "Dr. Michael Chen", department: "Neurology", status: "Completed" }
    ],
    prescriptions: [
      { medication: "Lisinopril 10mg", dosage: "Once daily", prescribedBy: "Dr. Sarah Mitchell", date: "2024-11-15" },
      { medication: "Metformin 500mg", dosage: "Twice daily", prescribedBy: "Dr. Sarah Mitchell", date: "2024-11-15" }
    ]
  },
  {
    id: "PT002",
    name: "Jane Smith",
    age: 32,
    bloodGroup: "O-",
    phone: "+1 (555) 345-6789",
    email: "jane.smith@email.com",
    address: "789 Pine Avenue, Healthcare City",
    medicalHistory: [
      { condition: "Asthma", diagnosedDate: "2015-03-10", status: "Controlled" }
    ],
    appointments: [
      { date: "2025-01-05", time: "11:00 AM", doctor: "Dr. Emily Rodriguez", department: "Pediatrics", status: "Scheduled" },
      { date: "2024-10-20", time: "3:30 PM", doctor: "Dr. James Wilson", department: "Orthopedics", status: "Completed" }
    ],
    prescriptions: [
      { medication: "Albuterol Inhaler", dosage: "As needed", prescribedBy: "Dr. Emily Rodriguez", date: "2024-10-20" }
    ]
  },
  {
    id: "PT003",
    name: "Michael Brown",
    age: 58,
    bloodGroup: "B+",
    phone: "+1 (555) 456-7890",
    email: "michael.brown@email.com",
    address: "321 Maple Drive, Healthcare City",
    medicalHistory: [
      { condition: "Arthritis", diagnosedDate: "2018-06-25", status: "Ongoing" },
      { condition: "High Cholesterol", diagnosedDate: "2019-09-12", status: "Controlled" }
    ],
    appointments: [
      { date: "2025-01-10", time: "9:00 AM", doctor: "Dr. James Wilson", department: "Orthopedics", status: "Scheduled" }
    ],
    prescriptions: [
      { medication: "Ibuprofen 400mg", dosage: "Three times daily", prescribedBy: "Dr. James Wilson", date: "2024-12-01" },
      { medication: "Atorvastatin 20mg", dosage: "Once daily", prescribedBy: "Dr. Sarah Mitchell", date: "2024-12-01" }
    ]
  }
];
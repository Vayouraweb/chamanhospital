import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navigation from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Doctors from "./pages/Doctors";
import Emergency from "./pages/Emergency";
import BookAppointment from "./pages/BookAppointment";
import PatientPortal from "./pages/PatientPortal";
import Contact from "./pages/Contact";

function App() {
  return (
    <BrowserRouter basename="/chamanhospital">
      <Navigation />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/doctors" element={<Doctors />} />
        <Route path="/emergency" element={<Emergency />} />
        <Route path="/book-appointment" element={<BookAppointment />} />
        <Route path="/patient-portal" element={<PatientPortal />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;

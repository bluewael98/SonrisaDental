import React, { useState, useEffect } from 'react'
import { Menu, X, Phone, Mail, MapPin, Star, Calendar, Smile, Heart, Shield, Award } from 'lucide-react'
import { Button } from './components/ui/button'
import { Card, CardContent } from './components/ui/card'
import BookingModal from './components/BookingModal'
import './App.css'

// Import images
import heroImage from './assets/hero_image.jpeg'
import aboutImage from './assets/about_us_image.png'
import logoImage from './assets/sonrisa_dental_logo.jpeg'
import testimonial1 from './assets/testimonial_1.png'
import testimonial2 from './assets/testimonial_2.png'
import testimonial3 from './assets/testimonial_3.png'
import bookAppointmentImage from './assets/book_appointment_image.png'

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeService, setActiveService] = useState(0)
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false)
  const [selectedBookingService, setSelectedBookingService] = useState('Consultation')

  const services = [
    { name: 'Comprehensive Orthodontics', color: 'bg-green-100 border-green-500', icon: '🦷' },
    { name: 'TemporoMandibular Joint Disorder', color: 'bg-blue-100 border-blue-500', icon: '🔧' },
    { name: 'Orofacial Pain Disorder', color: 'bg-orange-100 border-orange-500', icon: '💊' },
    { name: 'Craniodontics', color: 'bg-purple-100 border-purple-500', icon: '🧠' },
    { name: 'Airway Dentistry', color: 'bg-teal-100 border-teal-500', icon: '🫁' },
    { name: 'Dental Sleep Medicine', color: 'bg-pink-100 border-pink-500', icon: '😴' },
    { name: 'Esthetic Dentistry', color: 'bg-purple-100 border-purple-500', icon: '✨' },
    { name: 'Functional Prosthodontics', color: 'bg-orange-100 border-orange-500', icon: '🔨' },
    { name: 'Endodontics', color: 'bg-green-100 border-green-500', icon: '🦷' },
    { name: 'Preventive Dentistry for Kids', color: 'bg-pink-100 border-pink-500', icon: '👶' },
    { name: 'Family Dentistry', color: 'bg-blue-100 border-blue-500', icon: '👨‍👩‍👧‍👦' }
  ]

  const testimonials = [
    {
      image: testimonial1,
      text: "Dr. Alix and her team provided exceptional care for my family. The clinic is modern, clean, and the staff is incredibly professional. My children actually look forward to their dental visits now!",
      name: "Maria Santos",
      designation: "Mother of 3"
    },
    {
      image: testimonial2,
      text: "I had complex TMJ issues that other dentists couldn't resolve. Dr. Alix's expertise in craniodontics and orofacial pain management changed my life. I'm finally pain-free!",
      name: "Juan Dela Cruz",
      designation: "Business Executive"
    },
    {
      image: testimonial3,
      text: "The orthodontic treatment I received was outstanding. Dr. Alix explained every step of the process and the results exceeded my expectations. I can't stop smiling!",
      name: "Sarah Johnson",
      designation: "College Student"
    }
  ]

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsMenuOpen(false)
  }

  const openBookingModal = (service = 'Consultation') => {
    setSelectedBookingService(service)
    setIsBookingModalOpen(true)
  }

  const closeBookingModal = () => {
    setIsBookingModalOpen(false)
  }

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveService((prev) => (prev + 1) % services.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [services.length])

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <img src={logoImage} alt="Sonrisa Dental Clinic" className="h-10 w-auto" />
              <span className="ml-2 text-xl font-bold text-primary">Sonrisa Dental</span>
            </div>
            
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-8">
                <button onClick={() => scrollToSection('about')} className="nav-link text-gray-700 hover:text-primary px-3 py-2 text-sm font-medium">
                  About
                </button>
                <button onClick={() => scrollToSection('services')} className="nav-link text-gray-700 hover:text-primary px-3 py-2 text-sm font-medium">
                  Services
                </button>
                <button onClick={() => scrollToSection('testimonials')} className="nav-link text-gray-700 hover:text-primary px-3 py-2 text-sm font-medium">
                  Testimonials
                </button>
                <button onClick={() => scrollToSection('contact')} className="nav-link text-gray-700 hover:text-primary px-3 py-2 text-sm font-medium">
                  Contact Us
                </button>
              </div>
            </div>

            <Button onClick={() => openBookingModal()} className="hidden md:block cta-button text-white px-6 py-2">
              BOOK AN APPOINTMENT NOW!
            </Button>

            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-700 hover:text-primary"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              <button onClick={() => scrollToSection('about')} className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-primary">
                About
              </button>
              <button onClick={() => scrollToSection('services')} className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-primary">
                Services
              </button>
              <button onClick={() => scrollToSection('testimonials')} className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-primary">
                Testimonials
              </button>
              <button onClick={() => scrollToSection('contact')} className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-primary">
                Contact Us
              </button>
              <Button onClick={() => openBookingModal()} className="mt-2 w-full cta-button text-white">
                BOOK AN APPOINTMENT NOW!
              </Button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center hero-gradient">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        
        <div className="relative z-10 text-center text-white px-4 sm:px-6 lg:px-8">
          <p className="text-lg sm:text-xl mb-4 opacity-90">Exceptional Care for Every Patient</p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            Smile with Confidence
          </h1>
          <p className="text-xl sm:text-2xl mb-8 opacity-90">
            Ready for a healthier smile? Book your appointment today!
          </p>
          <Button onClick={() => openBookingModal()} className="cta-button text-white px-8 py-4 text-lg">
            BOOK AN APPOINTMENT NOW!
          </Button>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <img src={aboutImage} alt="Dr. Ayen Alix" className="rounded-lg shadow-lg w-full" />
            </div>
            <div>
              <h2 className="text-4xl font-bold text-primary mb-6">About Us</h2>
              <div className="space-y-6 text-gray-700 leading-relaxed">
                <p>
                  At Sonrisa Dental Clinic, we believe every smile tells a unique story, and we are dedicated to helping you create yours. Led by the esteemed Dra. Ayen Alix, also known as Dr. Anna Lynn Perez-Alix, PFA, MHA, our clinic embodies a commitment to comprehensive, patient-centered dental care.
                </p>
                <p>
                  As a passionate Family Dentist with advanced expertise in Craniodontics, TMD, and Orofacial Pain Management, Dr. Alix ensures that every treatment goes beyond surface-level aesthetics, addressing your holistic dental well-being. Our mission is to brighten the world, one smile at a time, by providing exceptional care that prioritizes your comfort and long-term health.
                </p>
                <p>
                  Our approach at Sonrisa Dental Clinic is rooted in our "wellness promise," focusing on delivering quality care through innovative techniques and a deep understanding of your needs. We pride ourselves on offering a full spectrum of services, from routine preventive dentistry for kids and families to specialized treatments like Airway Dentistry/Dental Sleep Medicine and Functional Prosthodontics.
                </p>
              </div>
              <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="flex items-center space-x-2">
                  <Shield className="text-primary" size={20} />
                  <span className="text-sm font-medium">Comprehensive Care</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Heart className="text-primary" size={20} />
                  <span className="text-sm font-medium">Patient-Centered</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Award className="text-primary" size={20} />
                  <span className="text-sm font-medium">Expert Team</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Smile className="text-primary" size={20} />
                  <span className="text-sm font-medium">Modern Techniques</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-primary mb-4">Services</h2>
            <p className="text-xl text-gray-600">Comprehensive dental care for all your needs</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-4">
              {services.map((service, index) => (
                <Card 
                  key={index} 
                  className={`service-card cursor-pointer border-l-4 ${service.color} ${
                    activeService === index ? 'shadow-lg scale-105' : ''
                  }`}
                  onClick={() => setActiveService(index)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-3">
                      <span className="text-2xl">{service.icon}</span>
                      <span className="font-medium text-gray-800">{service.name}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="text-center">
              <div className="bg-white rounded-lg shadow-lg p-8">
                <div className="text-6xl mb-4">{services[activeService].icon}</div>
                <h3 className="text-2xl font-bold text-primary mb-4">{services[activeService].name}</h3>
                <p className="text-gray-600 mb-6">
                  For those who need alignment of the teeth and jaws can help you achieve a healthier bite.
                </p>
                <Button className="cta-button text-white">
                  Learn More
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-primary mb-4">Testimonials</h2>
            <p className="text-xl text-gray-600">What our patients say about us</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="testimonial-card">
                <CardContent className="p-6">
                  <img 
                    src={testimonial.image} 
                    alt={`Testimonial ${index + 1}`} 
                    className="w-full h-48 object-cover rounded-lg mb-4"
                  />
                  <div className="flex mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="text-yellow-400 fill-current" size={16} />
                    ))}
                  </div>
                  <p className="text-gray-600 mb-4 italic">"{testimonial.text}"</p>
                  <div className="border-t pt-4">
                    <p className="font-bold text-gray-800">{testimonial.name}</p>
                    <p className="text-sm text-gray-500">{testimonial.designation}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Book Appointment Section */}
      <section id="book" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <img src={bookAppointmentImage} alt="Book an Appointment" className="rounded-lg shadow-lg w-full" />
            </div>
            <div>
              <h2 className="text-4xl font-bold text-primary mb-6">Book an Appointment</h2>
              <p className="text-xl text-gray-600 mb-8">What type of appointment are you booking?</p>
              
              <div className="space-y-4 mb-8">
                <Card 
                  className="border-l-4 border-purple-500 cursor-pointer hover:shadow-md transition-shadow"
                  onClick={() => openBookingModal('Consultation')}
                >
                  <CardContent className="p-4">
                    <div className="flex justify-between items-center">
                      <div>
                        <h3 className="font-semibold text-gray-800">Consultation</h3>
                        <p className="text-sm text-gray-500">30 minutes</p>
                      </div>
                      <Calendar className="text-purple-500" size={24} />
                    </div>
                  </CardContent>
                </Card>
                
                <Card 
                  className="border-l-4 border-purple-500 cursor-pointer hover:shadow-md transition-shadow"
                  onClick={() => openBookingModal('Oral Prophylaxis')}
                >
                  <CardContent className="p-4">
                    <div className="flex justify-between items-center">
                      <div>
                        <h3 className="font-semibold text-gray-800">Oral Prophylaxis</h3>
                        <p className="text-sm text-gray-500">30 minutes</p>
                      </div>
                      <Calendar className="text-purple-500" size={24} />
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Button onClick={() => openBookingModal()} className="cta-button text-white w-full py-3 text-lg">
                Schedule Your Appointment
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <img src={logoImage} alt="Sonrisa Dental Clinic" className="h-16 w-auto mx-auto mb-4 rounded-lg" />
              <p className="text-sm opacity-90">
                At Sonrisa Dental Clinic, Dra. Ayen Alix and our dedicated team are committed to bringing you the smile that truly matters, focusing on your holistic dental well-being.
              </p>
            </div>
            
            <div>
              <h3 className="text-xl font-bold mb-4">SITEMAP</h3>
              <ul className="space-y-2">
                <li><button onClick={() => scrollToSection('about')} className="hover:underline">About</button></li>
                <li><button onClick={() => scrollToSection('services')} className="hover:underline">Services</button></li>
                <li><button onClick={() => scrollToSection('testimonials')} className="hover:underline">Testimonials</button></li>
                <li><button onClick={() => scrollToSection('contact')} className="hover:underline">Contact Us</button></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-xl font-bold mb-4">CONTACT</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Mail size={16} />
                  <a href="mailto:dr.ayenalix@gmail.com" className="hover:underline">dr.ayenalix@gmail.com</a>
                </div>
                <div className="flex items-center space-x-2">
                  <Phone size={16} />
                  <a href="tel:09088960178" className="hover:underline">0908 896 0178</a>
                </div>
                <div className="flex items-center space-x-2">
                  <MapPin size={16} />
                  <span>Philippines</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="border-t border-white/20 mt-12 pt-8 text-center">
            <p className="text-sm opacity-75">© 2025 Sonrisa Dental Clinic. All Rights Reserved.</p>
          </div>
        </div>
      </section>

      {/* Booking Modal */}
      <BookingModal 
        isOpen={isBookingModalOpen}
        onClose={closeBookingModal}
        selectedService={selectedBookingService}
      />
    </div>
  )
}

export default App

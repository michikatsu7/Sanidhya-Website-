/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  MessageCircle, 
  ChevronRight, 
  Stethoscope, 
  Baby, 
  Activity, 
  ClipboardList, 
  ShieldCheck, 
  HeartPulse,
  Menu,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const SERVICES = [
  {
    title: "General Checkups",
    description: "Comprehensive health evaluations and routine screenings for all ages.",
    icon: <Stethoscope className="w-8 h-8 text-blue-600" />,
    image: "https://picsum.photos/seed/clinic-checkup/800/600"
  },
  {
    title: "Pediatric Care",
    description: "Specialized medical attention for infants, children, and adolescents.",
    icon: <Baby className="w-8 h-8 text-blue-600" />,
    image: "https://picsum.photos/seed/clinic-pediatric/800/600"
  },
  {
    title: "Diagnostic Tests",
    description: "Advanced laboratory and imaging services for accurate diagnosis.",
    icon: <Activity className="w-8 h-8 text-blue-600" />,
    image: "https://picsum.photos/seed/clinic-diagnostic/800/600"
  },
  {
    title: "Consultation",
    description: "Expert medical advice and personalized treatment plans.",
    icon: <ClipboardList className="w-8 h-8 text-blue-600" />,
    image: "https://picsum.photos/seed/clinic-consultation/800/600"
  },
  {
    title: "Preventive Care",
    description: "Vaccinations and wellness programs to keep you healthy.",
    icon: <ShieldCheck className="w-8 h-8 text-blue-600" />,
    image: "https://picsum.photos/seed/clinic-preventive/800/600"
  },
  {
    title: "Emergency Support",
    description: "Immediate medical assistance for urgent health concerns.",
    icon: <HeartPulse className="w-8 h-8 text-blue-600" />,
    image: "https://picsum.photos/seed/clinic-emergency/800/600"
  }
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="bg-blue-600 p-2 rounded-lg">
              <HeartPulse className="text-white w-6 h-6" />
            </div>
            <span className="text-xl font-bold tracking-tight text-blue-900">Mr Rajesh Clinic</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {['Services', 'About', 'Contact'].map((item) => (
              <button 
                key={item} 
                onClick={() => scrollToSection(item.toLowerCase())}
                className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors"
              >
                {item}
              </button>
            ))}
            <a 
              href="tel:6003398860" 
              className="bg-blue-600 text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-blue-700 transition-all flex items-center gap-2 shadow-lg shadow-blue-200"
            >
              <Phone size={16} />
              Call Now
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-full left-0 w-full bg-white shadow-xl py-6 px-4 md:hidden"
            >
              <div className="flex flex-col gap-4">
                {['Services', 'About', 'Contact'].map((item) => (
                  <button 
                    key={item} 
                    onClick={() => scrollToSection(item.toLowerCase())}
                    className="text-left py-2 text-lg font-medium text-slate-700 border-b border-slate-100"
                  >
                    {item}
                  </button>
                ))}
                <a 
                  href="tel:6003398860" 
                  className="bg-blue-600 text-white py-3 rounded-xl text-center font-bold flex justify-center items-center gap-2"
                >
                  <Phone size={20} />
                  Call Now
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="absolute top-0 right-0 -z-10 w-1/2 h-full bg-blue-50 rounded-bl-[100px] hidden lg:block"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-1.5 rounded-full text-sm font-bold mb-6">
                <ShieldCheck size={16} />
                Trusted Healthcare Provider
              </div>
              <h1 className="text-5xl lg:text-7xl font-extrabold text-slate-900 leading-tight mb-6">
                Your Health is Our <span className="text-blue-600">Priority</span>
              </h1>
              <p className="text-lg text-slate-600 mb-10 max-w-lg leading-relaxed">
                Experience compassionate care and professional medical expertise at Mr Rajesh Clinic. We are dedicated to providing the best healthcare services for you and your family.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a 
                  href="https://wa.me/916003398860?text=Hello,%20I%20would%20like%20to%20book%20an%20appointment."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-blue-600 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-blue-700 transition-all flex items-center justify-center gap-2 shadow-xl shadow-blue-200"
                >
                  <MessageCircle size={22} />
                  Book on WhatsApp
                </a>
                <button 
                  onClick={() => scrollToSection('services')}
                  className="bg-white text-slate-900 border-2 border-slate-200 px-8 py-4 rounded-2xl font-bold text-lg hover:border-blue-600 hover:text-blue-600 transition-all flex items-center justify-center gap-2"
                >
                  Our Services
                  <ChevronRight size={20} />
                </button>
              </div>
              
              <div className="mt-12 flex items-center gap-6">
                <div className="flex -space-x-3">
                  {[1,2,3,4].map(i => (
                    <img 
                      key={i}
                      src={`https://picsum.photos/seed/user${i}/100/100`} 
                      alt="User" 
                      className="w-12 h-12 rounded-full border-4 border-white object-cover"
                      referrerPolicy="no-referrer"
                    />
                  ))}
                </div>
                <div>
                  <div className="flex text-yellow-400">
                    {[1,2,3,4,5].map(i => <HeartPulse key={i} size={14} fill="currentColor" />)}
                  </div>
                  <p className="text-sm font-medium text-slate-500">500+ Happy Patients</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="relative z-10 rounded-[40px] overflow-hidden shadow-2xl border-8 border-white">
                <img 
                  src="https://picsum.photos/seed/clinic/800/1000" 
                  alt="Modern Clinic" 
                  className="w-full h-auto object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-3xl shadow-xl z-20 hidden sm:block border border-slate-100">
                <div className="flex items-center gap-4">
                  <div className="bg-green-100 p-3 rounded-2xl">
                    <Clock className="text-green-600 w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Opening Hours</p>
                    <p className="text-sm font-bold text-slate-900">Mon - Sat: 9AM - 8PM</p>
                  </div>
                </div>
              </div>
              <div className="absolute -top-6 -right-6 bg-blue-600 p-6 rounded-3xl shadow-xl z-20 hidden sm:block">
                <p className="text-white font-bold text-center">
                  <span className="block text-3xl">10+</span>
                  <span className="text-xs uppercase tracking-widest opacity-80">Years Exp.</span>
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-4">Our Expertise</h2>
            <h3 className="text-4xl font-extrabold text-slate-900 mb-6">Comprehensive Medical Services</h3>
            <p className="text-slate-600 text-lg">We offer a wide range of healthcare services tailored to meet the unique needs of every patient, ensuring the highest standards of care.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -10 }}
                className="bg-slate-50 rounded-3xl border border-slate-100 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-50 transition-all group overflow-hidden"
              >
                <div className="h-48 overflow-hidden relative">
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 bg-white w-12 h-12 rounded-xl flex items-center justify-center shadow-lg group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    {service.icon}
                  </div>
                </div>
                <div className="p-8">
                  <h4 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h4>
                  <p className="text-slate-600 leading-relaxed">{service.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-slate-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <img 
                  src="https://picsum.photos/seed/doctor1/400/500" 
                  alt="Doctor" 
                  className="rounded-3xl shadow-lg mt-8"
                  referrerPolicy="no-referrer"
                />
                <img 
                  src="https://picsum.photos/seed/doctor2/400/500" 
                  alt="Clinic Interior" 
                  className="rounded-3xl shadow-lg"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-blue-600 text-white p-8 rounded-full w-32 h-32 flex items-center justify-center text-center font-bold border-8 border-slate-50">
                Since 2014
              </div>
            </div>
            
            <div>
              <h2 className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-4">About Us</h2>
              <h3 className="text-4xl font-extrabold text-slate-900 mb-6">Dedicated to Your Well-being</h3>
              <p className="text-slate-600 text-lg mb-6 leading-relaxed">
                Mr Rajesh Clinic has been a cornerstone of healthcare in the community for over a decade. Our clinic is founded on the principles of integrity, compassion, and excellence.
              </p>
              <p className="text-slate-600 text-lg mb-8 leading-relaxed">
                Mr. Rajesh leads a team of dedicated professionals who believe that every patient deserves personalized attention. We use the latest medical technologies and evidence-based practices to ensure you receive the best possible care.
              </p>
              
              <div className="space-y-4">
                {[
                  "Experienced Medical Professionals",
                  "Modern Diagnostic Equipment",
                  "Patient-Centric Approach",
                  "Affordable Healthcare Solutions"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="bg-blue-100 p-1 rounded-full">
                      <ChevronRight size={16} className="text-blue-600" />
                    </div>
                    <span className="font-bold text-slate-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-4">Contact Us</h2>
              <h3 className="text-4xl font-extrabold text-slate-900 mb-8">Get in Touch</h3>
              
              <div className="space-y-8 mb-12">
                <div className="flex items-start gap-6">
                  <div className="bg-blue-50 p-4 rounded-2xl">
                    <Phone className="text-blue-600 w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-1">Phone Number</p>
                    <a href="tel:6003398860" className="text-xl font-bold text-slate-900 hover:text-blue-600 transition-colors">+91 60033 98860</a>
                  </div>
                </div>
                
                <div className="flex items-start gap-6">
                  <div className="bg-blue-50 p-4 rounded-2xl">
                    <Mail className="text-blue-600 w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-1">Email Address</p>
                    <a href="mailto:info@mrrajeshclinic.com" className="text-xl font-bold text-slate-900 hover:text-blue-600 transition-colors">info@mrrajeshclinic.com</a>
                  </div>
                </div>
                
                <div className="flex items-start gap-6">
                  <div className="bg-blue-50 p-4 rounded-2xl">
                    <MapPin className="text-blue-600 w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-1">Location</p>
                    <p className="text-xl font-bold text-slate-900">123 Health Avenue, Medical District, City</p>
                  </div>
                </div>
              </div>

              <div className="rounded-3xl overflow-hidden h-64 shadow-inner border border-slate-100">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3532.456789!2d85.324!3d27.717!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjfCsDQzJzAxLjIiTiA4NcKwMTknMjYuNCJF!5e0!3m2!1sen!2snp!4v1234567890" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>

            <div className="bg-slate-50 p-10 rounded-[40px] border border-slate-100">
              <h4 className="text-2xl font-bold text-slate-900 mb-8">Send us a Message</h4>
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">Full Name</label>
                    <input type="text" placeholder="John Doe" className="w-full px-5 py-4 rounded-2xl bg-white border border-slate-200 focus:border-blue-600 focus:ring-4 focus:ring-blue-100 outline-none transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">Phone Number</label>
                    <input type="tel" placeholder="+91 00000 00000" className="w-full px-5 py-4 rounded-2xl bg-white border border-slate-200 focus:border-blue-600 focus:ring-4 focus:ring-blue-100 outline-none transition-all" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Subject</label>
                  <select className="w-full px-5 py-4 rounded-2xl bg-white border border-slate-200 focus:border-blue-600 focus:ring-4 focus:ring-blue-100 outline-none transition-all appearance-none">
                    <option>General Inquiry</option>
                    <option>Book Appointment</option>
                    <option>Feedback</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Message</label>
                  <textarea rows={4} placeholder="How can we help you?" className="w-full px-5 py-4 rounded-2xl bg-white border border-slate-200 focus:border-blue-600 focus:ring-4 focus:ring-blue-100 outline-none transition-all resize-none"></textarea>
                </div>
                <button className="w-full bg-blue-600 text-white py-5 rounded-2xl font-bold text-lg hover:bg-blue-700 transition-all shadow-xl shadow-blue-100">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <div className="bg-blue-600 p-2 rounded-lg">
                  <HeartPulse className="text-white w-6 h-6" />
                </div>
                <span className="text-2xl font-bold tracking-tight">Mr Rajesh Clinic</span>
              </div>
              <p className="text-slate-400 leading-relaxed">
                Providing quality healthcare services with compassion and professional expertise. Your health is our priority.
              </p>
              <div className="flex gap-4">
                {['facebook', 'twitter', 'instagram', 'linkedin'].map(social => (
                  <a key={social} href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-600 transition-all">
                    <div className="w-5 h-5 bg-slate-400 rounded-sm"></div>
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h5 className="text-lg font-bold mb-8">Quick Links</h5>
              <ul className="space-y-4">
                {['Home', 'Services', 'About Us', 'Contact', 'Privacy Policy'].map(link => (
                  <li key={link}>
                    <button onClick={() => scrollToSection(link.toLowerCase().replace(' ', ''))} className="text-slate-400 hover:text-white transition-colors">
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h5 className="text-lg font-bold mb-8">Services</h5>
              <ul className="space-y-4">
                {['General Checkup', 'Pediatric Care', 'Diagnostic Tests', 'Consultation', 'Emergency'].map(service => (
                  <li key={service}>
                    <span className="text-slate-400">{service}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h5 className="text-lg font-bold mb-8">Newsletter</h5>
              <p className="text-slate-400 mb-6">Subscribe to get health tips and clinic updates.</p>
              <div className="relative">
                <input type="email" placeholder="Email Address" className="w-full bg-slate-800 border-none rounded-2xl py-4 px-6 focus:ring-2 focus:ring-blue-600 outline-none" />
                <button className="absolute right-2 top-2 bottom-2 bg-blue-600 px-4 rounded-xl hover:bg-blue-700 transition-all">
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>
          </div>
          
          <div className="pt-10 border-t border-slate-800 text-center text-slate-500 text-sm">
            <p>&copy; {new Date().getFullYear()} Mr Rajesh Clinic. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <motion.a
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        href="https://wa.me/916003398860?text=Hello,%20I%20would%20like%20to%20book%20an%20appointment."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-50 bg-green-500 text-white p-4 rounded-full shadow-2xl shadow-green-200 flex items-center justify-center"
      >
        <MessageCircle size={32} />
        <span className="absolute -top-2 -right-2 bg-red-500 w-5 h-5 rounded-full border-2 border-white"></span>
      </motion.a>
    </div>
  );
}

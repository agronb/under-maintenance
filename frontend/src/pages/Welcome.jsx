import React from 'react';
import { Link } from 'react-router-dom';
import { Power, Zap, Shield, Clock, Phone, Mail, MapPin } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';

const Welcome = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <img 
                src="https://customer-assets.emergentagent.com/job_kesco-starter/artifacts/4ljo53dx_logo-color_4Ns2pLCrAB.svg" 
                alt="KESCO Logo" 
                className="h-12 w-auto"
              />
            </div>
            <nav className="hidden md:flex space-x-8">
              <a href="#services" className="text-slate-600 hover:text-blue-600 transition-colors">Services</a>
              <a href="#about" className="text-slate-600 hover:text-blue-600 transition-colors">About</a>
              <a href="#contact" className="text-slate-600 hover:text-blue-600 transition-colors">Contact</a>
            </nav>
            <Link to="/maintenance">
              <Button variant="outline" className="hover:bg-blue-50 transition-colors">
                View Maintenance
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center space-y-6">
            <div className="inline-block px-4 py-2 bg-blue-50 rounded-full mb-4">
              <span className="text-blue-600 font-medium text-sm">Leader in Energy, Inspiration for the Future</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-slate-900 leading-tight">
              Welcome to <span className="text-blue-600">KESCO Premium</span>
            </h1>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
              Kosovo's leading electricity supplier serving over 700,000 customers with sustainable, reliable, and high-quality energy solutions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 text-lg transition-all hover:scale-105">
                Get Started
              </Button>
              <Button size="lg" variant="outline" className="px-8 py-6 text-lg border-2 hover:bg-slate-50 transition-colors">
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="services" className="py-20 px-4 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Our Services</h2>
            <p className="text-slate-600 text-lg">Comprehensive electricity solutions for all customers</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-2 hover:border-blue-200 transition-all hover:shadow-lg">
              <CardContent className="p-8">
                <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center mb-6">
                  <Power className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">Universal Service Supply</h3>
                <p className="text-slate-600 leading-relaxed">
                  Secure, reliable, and sustainable electricity supply for households, businesses, and public institutions across Kosovo.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-blue-200 transition-all hover:shadow-lg">
              <CardContent className="p-8">
                <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center mb-6">
                  <Shield className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">Business Solutions</h3>
                <p className="text-slate-600 leading-relaxed">
                  Dedicated support lines and priority service for businesses with specialized energy solutions for enterprise growth.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-blue-200 transition-all hover:shadow-lg">
              <CardContent className="p-8">
                <div className="w-14 h-14 bg-orange-100 rounded-xl flex items-center justify-center mb-6">
                  <Clock className="w-8 h-8 text-orange-600" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">24/7 Customer Support</h3>
                <p className="text-slate-600 leading-relaxed">
                  Modern call center, eKESCO app, 26 customer care centers, and 29 payment points ensuring convenient access.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 bg-slate-50">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-slate-900 mb-6">About KESCO</h2>
              <p className="text-slate-600 text-lg leading-relaxed mb-6">
                Founded in 2015, KESCO is one of the key players in Kosovo's electricity sector, ensuring secure, reliable, and sustainable energy supply for over 700,000 customers including households, businesses, and public institutions.
              </p>
              <p className="text-slate-600 text-lg leading-relaxed mb-6">
                Operating with international experience from the prestigious Limak and Çalik consortium, we adhere to the highest international standards and ISO certifications for quality and sustainable management.
              </p>
              <div className="grid grid-cols-2 gap-6 pt-4">
                <div>
                  <div className="text-3xl font-bold text-blue-600 mb-2">700K+</div>
                  <div className="text-slate-600">Customers</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-blue-600 mb-2">26</div>
                  <div className="text-slate-600">Service Centers</div>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-slate-100 rounded-2xl p-12 h-80 flex items-center justify-center">
              <Zap className="w-32 h-32 text-blue-600 opacity-20" />
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Get In Touch</h2>
            <p className="text-slate-600 text-lg">We're here to help with all your energy needs</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center border-2 hover:border-blue-200 transition-all">
              <CardContent className="p-8">
                <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Phone className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="font-bold text-slate-900 mb-2">Call Center</h3>
                <p className="text-slate-600">0800 791 00 (Toll Free)</p>
                <p className="text-sm text-slate-500 mt-1">Mon-Fri: 8:30 - 16:30</p>
              </CardContent>
            </Card>

            <Card className="text-center border-2 hover:border-blue-200 transition-all">
              <CardContent className="p-8">
                <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Mail className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="font-bold text-slate-900 mb-2">Email</h3>
                <p className="text-slate-600">info@kesco-energy.com</p>
                <p className="text-sm text-slate-500 mt-1">Business: bizline@kesco-energy.com</p>
              </CardContent>
            </Card>

            <Card className="text-center border-2 hover:border-blue-200 transition-all">
              <CardContent className="p-8">
                <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapPin className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="font-bold text-slate-900 mb-2">Emergency Line</h3>
                <p className="text-slate-600">#1999</p>
                <p className="text-sm text-slate-500 mt-1">For emergencies only</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <img 
                src="https://customer-assets.emergentagent.com/job_kesco-starter/artifacts/4ljo53dx_logo-color_4Ns2pLCrAB.svg" 
                alt="KESCO Logo" 
                className="h-10 w-auto mb-4"
              />
              <p className="text-slate-400 text-sm leading-relaxed">
                Powering your future with reliable and sustainable energy solutions.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Services</h4>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Power Supply</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Maintenance</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Support</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Company</h4>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Legal</h4>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8 text-center text-slate-400 text-sm">
            <p>&copy; 2025 KESCO. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Welcome;

import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, MessageCircle, Home, MapPin, Mail, ChevronRight } from 'lucide-react';
import logo from '../logo.png';

interface LayoutProps {
  children: React.ReactNode;
  activePage: string;
  onNavigate: (page: string) => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, activePage, onNavigate }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Home page has a dark hero, others have light backgrounds at the top
  const isHome = activePage === 'home';
  const forceLightNavbar = !isHome;
  const useLightStyles = scrolled || forceLightNavbar;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'Properties', id: 'properties' },
    { name: 'Services', id: 'services' },
    { name: 'About Us', id: 'about' },
    { name: 'Contact', id: 'contact' },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navbar */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${useLightStyles ? 'bg-slate-900/95 backdrop-blur-sm shadow-lg py-3' : 'bg-transparent py-5'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center cursor-pointer" onClick={() => onNavigate('home')}>
            <img src={logo} alt="Choudhary Estate Logo" className="h-16 w-auto" />
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex space-x-8">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => onNavigate(link.id)}
                className={`text-sm font-bold transition-all relative group text-white/90 hover:text-white ${activePage === link.id ? 'text-amber-600' : ''
                  }`}
              >
                {link.name}
                <span className={`absolute -bottom-1 left-0 w-0 h-0.5 bg-amber-500 transition-all group-hover:w-full ${activePage === link.id ? 'w-full' : 'w-0'}`}></span>
              </button>
            ))}
          </div>

          <div className="hidden md:block">
            <button
              onClick={() => onNavigate('contact')}
              className={`px-6 py-2.5 rounded-xl font-bold transition-all transform hover:scale-105 shadow-xl bg-amber-600 text-white hover:bg-amber-500`}
            >
              Enquire Now
            </button>
          </div>

          {/* Mobile Toggle */}
          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? (
              <X className="text-white" />
            ) : (
              <Menu className="text-white" />
            )}
          </button>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-slate-900 shadow-2xl border-t border-slate-800 animate-fade-in-down">
            <div className="flex flex-col p-6 space-y-4">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => {
                    onNavigate(link.id);
                    setIsMenuOpen(false);
                  }}
                  className={`text-left text-lg font-bold py-2 ${activePage === link.id ? 'text-amber-500 border-l-4 border-amber-500 pl-4' : 'text-white pl-4'}`}
                >
                  {link.name}
                </button>
              ))}
              <div className="pt-4 border-t border-slate-100">
                <button
                  onClick={() => { onNavigate('contact'); setIsMenuOpen(false); }}
                  className="w-full bg-slate-900 text-white py-4 rounded-2xl font-bold text-center"
                >
                  Book Consultation
                </button>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-white pt-16 pb-8 mt-auto">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center mb-6">
                <img src={logo} alt="Choudhary Estate Logo" className="h-12 w-auto bg-white/10 p-1 rounded" />
              </div>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">
                Your trusted partner for RERA-approved residential projects in the Palghar region. Led by Kishan Choudhary, helping families find their perfect home with honesty and expertise.
              </p>
              <div className="flex space-x-4">
                <a href="tel:+918149234859" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-amber-600 transition-colors">
                  <Phone size={18} />
                </a>
                <a href="https://wa.me/918149234859" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-amber-600 transition-colors">
                  <MessageCircle size={18} />
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-6">Quick Links</h4>
              <ul className="space-y-4">
                {navLinks.map(link => (
                  <li key={link.id}>
                    <button
                      onClick={() => onNavigate(link.id)}
                      className="text-slate-400 hover:text-amber-500 text-sm font-medium flex items-center group transition-all"
                    >
                      <ChevronRight size={14} className="mr-2 group-hover:translate-x-1 transition-transform" />
                      {link.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-6">Services</h4>
              <ul className="space-y-4 text-sm font-medium text-slate-400">
                <li>Property Consultation</li>
                <li>Legal Verification</li>
                <li>Site Visit Coordination</li>
                <li>Home Loan Assistance</li>
                <li>Documentation Support</li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-6">Contact Us</h4>
              <ul className="space-y-4 text-sm text-slate-400">
                <li className="flex items-start">
                  <MapPin size={18} className="text-amber-500 mr-3 shrink-0" />
                  <span>Shop No. 6, Bldg No. 1, Siddhivinayak Residency, Ganeshan CHS, Office No. 13, Near Railway Station Bridge, Station Road, Vevoor, Palghar - 401404</span>
                </li>
                <li className="flex items-center">
                  <Phone size={18} className="text-amber-500 mr-3 shrink-0" />
                  <span>+91 81492 34859 / +91 83901 22980</span>
                </li>
                <li className="flex items-center">
                  <Mail size={18} className="text-amber-500 mr-3 shrink-0" />
                  <span>info@choudharyestate.com</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/5 pt-8 text-center text-slate-500 text-xs">
            <p>© {new Date().getFullYear()} Choudhary Estate. Founder: Kishan Choudhary. All rights reserved. | RERA Registered Agent</p>
          </div>
        </div>
      </footer>

      {/* Floating Buttons */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col space-y-4">
        <a
          href="https://wa.me/918149234859"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-2xl transform hover:scale-110 transition-all group relative"
        >
          <MessageCircle size={24} />
          <span className="absolute right-full mr-4 bg-slate-900 text-white text-[10px] py-1 px-3 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap top-1/2 -translate-y-1/2 font-bold pointer-events-none">Chat with us</span>
        </a>
      </div>
    </div>
  );
};

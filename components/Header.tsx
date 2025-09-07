
'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const scrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
    closeMobileMenu();
  }

  return (
    <header className="bg-gray-900 shadow-lg sticky top-0 z-50">
      <nav className="px-6 py-4">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <div className="flex items-center space-x-2">
            <img 
              src="https://static.readdy.ai/image/9c844f4816776f873bbb80c2ca63b06a/9e1a2f1365c4b32994f6e9720fdaf933.png" 
              alt="BicycleFix UAE Logo"
              width="160"
              height="40"
              className="h-10 w-auto"
            />
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <Link href="#home" className="text-gray-300 hover:text-green-400 transition-colors cursor-pointer">
              Home
            </Link>
            <Link href="#services" className="text-gray-300 hover:text-green-400 transition-colors cursor-pointer">
              Services
            </Link>
            <Link href="#about" className="text-gray-300 hover:text-green-400 transition-colors cursor-pointer">
              About
            </Link>
            <Link href="#testimonials" className="text-gray-300 hover:text-green-400 transition-colors cursor-pointer">
              Reviews
            </Link>
            <Link href="#contact" className="text-gray-300 hover:text-green-400 transition-colors cursor-pointer">
              Contact
            </Link>
          </div>
          <div className="hidden md:flex items-center gap-4">
            <button 
              onClick={scrollToContact}
              className="bg-green-500 text-white px-6 py-2 rounded-full font-semibold hover:bg-green-600 transition-colors whitespace-nowrap cursor-pointer"
            >
              Book Service
            </button>
            <button 
              onClick={() => window.open('tel:+971547828406', '_self')}
              className="border-2 border-green-500 text-green-400 px-6 py-2 rounded-full font-semibold hover:bg-green-500 hover:text-white transition-colors whitespace-nowrap cursor-pointer"
            >
              Call +971 54782 8406
            </button>
          </div>
          <button onClick={toggleMobileMenu} className="md:hidden p-2" aria-label="Open main menu">
            <div className="w-6 h-6 flex items-center justify-center">
              <i className={`ri-${isMobileMenuOpen ? 'close' : 'menu'}-line text-xl text-gray-300`}></i>
            </div>
          </button>
        </div>
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-gray-700">
            <div className="flex flex-col space-y-4 pt-4">
              <Link 
                href="#home" 
                onClick={closeMobileMenu}
                className="text-gray-300 hover:text-green-400 transition-colors cursor-pointer py-2"
              >
                Home
              </Link>
              <Link 
                href="#services" 
                onClick={closeMobileMenu}
                className="text-gray-300 hover:text-green-400 transition-colors cursor-pointer py-2"
              >
                Services
              </Link>
              <Link 
                href="#about" 
                onClick={closeMobileMenu}
                className="text-gray-300 hover:text-green-400 transition-colors cursor-pointer py-2"
              >
                About
              </Link>
              <Link 
                href="#testimonials" 
                onClick={closeMobileMenu}
                className="text-gray-300 hover:text-green-400 transition-colors cursor-pointer py-2"
              >
                Reviews
              </Link>
              <Link 
                href="#contact" 
                onClick={closeMobileMenu}
                className="text-gray-300 hover:text-green-400 transition-colors cursor-pointer py-2"
              >
                Contact
              </Link>
              <button 
                onClick={() => {
                  const contactSection = document.getElementById('contact');
                  if (contactSection) {
                    contactSection.scrollIntoView({ behavior: 'smooth' });
                  }
                  closeMobileMenu();
                }}
                className="bg-green-500 text-white px-6 py-3 rounded-full hover:bg-green-600 transition-colors whitespace-nowrap cursor-pointer w-full mt-4"
              >
                Book Service
              </button>
              <button 
                onClick={() => window.open('tel:+971547828406', '_self')}
                className="border-2 border-green-500 text-green-400 px-6 py-3 rounded-full font-semibold hover:bg-green-500 hover:text-white transition-colors whitespace-nowrap cursor-pointer w-full mt-4"
              >
                Call +971 54782 8406
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}

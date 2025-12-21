
'use client';

import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-2 mb-6">
              <Image 
                src="https://bicyclefix.ae/9e1a2f1365c4b32994f6e9720fdaf933.png" 
                alt="BicycleFix UAE Logo"
                width={160}
                height={40}
                className="h-8 w-auto filter brightness-0 invert"
              />
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed max-w-md">
              UAE's trusted bicycle repair service since 2018. Professional repairs, maintenance, 
              and mobile service across all 7 Emirates. Your bike, our expertise.
            </p>
            <div className="flex space-x-4">
              <a href="#" aria-label="Facebook" className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center hover:bg-green-700 transition-colors cursor-pointer">
                <i className="ri-facebook-fill text-lg"></i>
              </a>
              <a href="#" aria-label="Instagram" className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center hover:bg-green-700 transition-colors cursor-pointer">
                <i className="ri-instagram-line text-lg"></i>
              </a>
              <a href="#" aria-label="Twitter" className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center hover:bg-green-700 transition-colors cursor-pointer">
                <i className="ri-twitter-line text-lg"></i>
              </a>
              <a 
                href="https://wa.me/971547828406" 
                target="_blank" 
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center hover:bg-green-600 transition-colors cursor-pointer"
              >
                <i className="ri-whatsapp-line text-lg"></i>
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-6">Services</h4>
            <ul className="space-y-3">
              <li><Link href="#" className="text-gray-300 hover:text-white transition-colors cursor-pointer">Bike Tune-up</Link></li>
              <li><Link href="#" className="text-gray-300 hover:text-white transition-colors cursor-pointer">Brake Repair</Link></li>
              <li><Link href="#" className="text-gray-300 hover:text-white transition-colors cursor-pointer">Gear Service</Link></li>
              <li><Link href="#" className="text-gray-300 hover:text-white transition-colors cursor-pointer">Wheel & Tire</Link></li>
              <li><Link href="#" className="text-gray-300 hover:text-white transition-colors cursor-pointer">Chain Service</Link></li>
              <li><Link href="#" className="text-gray-300 hover:text-white transition-colors cursor-pointer">Mobile Repair</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-6">Service Areas</h4>
            <ul className="space-y-3">
              <li><span className="text-gray-300">Dubai</span></li>
              <li><span className="text-gray-300">Sharjah</span></li>
              <li><Link href="#contact" className="text-green-400 hover:text-green-300 transition-colors cursor-pointer">View All Areas</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-6">
              <p className="text-gray-400 text-sm">
                2024 BicycleFix UAE. All rights reserved.
              </p>
              <div className="flex items-center space-x-6 text-sm">
                <Link href="#" className="text-gray-400 hover:text-white transition-colors cursor-pointer">Privacy Policy</Link>
                <Link href="#" className="text-gray-400 hover:text-white transition-colors cursor-pointer">Terms of Service</Link>
                <Link href="#" className="text-gray-400 hover:text-white transition-colors cursor-pointer">Cookie Policy</Link>
              </div>
            </div>
            
            <div className="flex items-center space-x-4 text-sm text-gray-400">
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 flex items-center justify-center">
                  <i className="ri-phone-line"></i>
                </div>
                <a href="tel:+971547828406" className="hover:text-green-400 transition-colors">+971 54782 8406</a>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 flex items-center justify-center">
                  <i className="ri-mail-line"></i>
                </div>
                <span>info@bicyclefix.ae</span>
              </div>
            </div>
          </div>
        </div>
              
      </div>
    </footer>
  );
}

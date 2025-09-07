'use client';

import React from 'react';

// --- Data for Service Packages ---
const services = [
  { name: 'Inspect brake and gear operation', base: true, plus: true, prime: true },
  { name: 'Lube chain and components', base: true, plus: true, prime: true },
  { name: 'Re-grease seat post', base: true, plus: true, prime: true },
  { name: 'Gear check and tuning', base: true, plus: true, prime: true },
  { name: 'Inspect brake pads and set brakes', base: true, plus: true, prime: true },
  { name: 'Check tire damage & air pressure', base: true, plus: true, prime: true },
  { name: 'Chain lubrication', base: false, plus: true, prime: true },
  { name: 'Wheel inspection & air filling', base: false, plus: true, prime: true },
  { name: 'Hub bearing inspection', base: false, plus: true, prime: true },
  { name: 'BB bearing check', base: false, plus: true, prime: true },
  { name: 'Bike cleaning & polishing', base: false, plus: true, prime: true },
  { name: 'Gear cable replacement', base: false, plus: true, prime: true },
  { name: 'Wheel alignment', base: false, plus: true, prime: true },
  { name: 'Full bike wash (shampoo & degreasers)', base: false, plus: true, prime: true },
  { name: 'Rust removal', base: 'Basic', plus: 'Maximum', prime: 'Maximum' },
  { name: 'BB service', base: false, plus: 'Basic', prime: true },
  { name: 'MTB suspension service*', base: false, plus: 'Basic', prime: true },
  { name: 'Inner brake cable replacement', base: false, plus: 'Optional', prime: true },
  { name: 'Headset bearing check', base: false, plus: false, prime: true },
  { name: 'Front/Rear hub service', base: false, plus: false, prime: true },
  { name: 'Headset service', base: false, plus: false, prime: true },
  { name: 'Full dismantling, greasing & factory reassembly', base: false, plus: false, prime: true },
];

const pricing = [
  { type: 'Road/Touring / TT Bike', base: 'AED 225', plus: 'AED 325', prime: 'AED 550' },
  { type: 'MTB/Hybrid/ City / Ladies Bike', base: 'AED 170', plus: 'AED 225', prime: 'AED 330' },
  { type: 'Child Bike (With Gear, < 24 inch)', base: 'AED 125', plus: 'AED 190', prime: 'AED 275' },
  { type: 'Child Bike (No Gear, < 24 inch)', base: 'AED 85', plus: 'AED 125', prime: null },
];

// --- Helper component for checkmarks ---
const CheckIcon = ({ className = "w-6 h-6" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

export default function ServicePackagesSection() {

  const handleBookNow = (packageName: string) => {
    const messageTextarea = document.getElementById('message') as HTMLTextAreaElement;
    if (messageTextarea) {
      const value = `I would like to book the "${packageName}" service package.`;
      
      const nativeInputValueSetter = Object.getOwnPropertyDescriptor(window.HTMLTextAreaElement.prototype, 'value')?.set;
      nativeInputValueSetter?.call(messageTextarea, value);

      const event = new Event('input', { bubbles: true });
      messageTextarea.dispatchEvent(event);
      
      const contactSection = document.getElementById('contact');
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Service Packages</h2>
          <p className="text-xl text-gray-600">Reliable. Professional. Right at your doorstep.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* BASE Card */}
          <div className="bg-white rounded-2xl shadow-lg p-8 flex flex-col">
            <h3 className="text-2xl font-bold text-gray-900">BASE</h3>
            <p className="text-gray-500 mb-6">Essential tune-up & safety check</p>
            <p className="text-4xl font-bold text-gray-900 mb-6">from AED 85</p>
            <ul className="space-y-4 text-gray-700 mb-8 flex-grow">
              {services.filter(s => s.base).map((service, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckIcon className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                  <span>{service.name} {typeof service.base === 'string' && `(${service.base})`}</span>
                </li>
              ))}
            </ul>
            <button onClick={() => handleBookNow('BASE')} className="mt-auto w-full bg-gray-200 text-gray-800 px-6 py-3 rounded-lg font-semibold hover:bg-gray-300 transition-colors">
              Book Now
            </button>
          </div>

          {/* PLUS Card (Most Popular) */}
          <div className="bg-green-600 text-white rounded-2xl shadow-xl p-8 flex flex-col relative ring-4 ring-green-300">
             <div className="absolute top-0 -translate-y-1/2 left-1/2 -translate-x-1/2 bg-yellow-400 text-green-900 px-4 py-1 rounded-full text-sm font-bold">
              MOST POPULAR
            </div>
            <h3 className="text-2xl font-bold">PLUS</h3>
            <p className="text-green-200 mb-6">Comprehensive service & cleaning</p>
            <p className="text-4xl font-bold mb-6">from AED 125</p>
            <ul className="space-y-4 text-green-100 mb-8 flex-grow">
              <li className="flex items-start gap-3">
                <CheckIcon className="w-6 h-6 text-yellow-400 flex-shrink-0 mt-1" />
                <span className="font-bold">Everything in BASE, plus:</span>
              </li>
              {services.filter(s => s.plus && !s.base).map((service, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckIcon className="w-6 h-6 text-yellow-400 flex-shrink-0 mt-1" />
                  <span>{service.name} {typeof service.plus === 'string' && `(${service.plus})`}</span>
                </li>
              ))}
            </ul>
            <button onClick={() => handleBookNow('PLUS')} className="mt-auto w-full bg-white text-green-600 px-6 py-3 rounded-lg font-semibold hover:bg-green-100 transition-colors">
              Book Now
            </button>
          </div>

          {/* PRIME Card */}
          <div className="bg-white rounded-2xl shadow-lg p-8 flex flex-col">
            <h3 className="text-2xl font-bold text-gray-900">PRIME</h3>
            <p className="text-gray-500 mb-6">The ultimate overhaul service</p>
            <p className="text-4xl font-bold text-gray-900 mb-6">from AED 275</p>
            <ul className="space-y-4 text-gray-700 mb-8 flex-grow">
              <li className="flex items-start gap-3">
                <CheckIcon className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                <span className="font-bold">Everything in PLUS, plus:</span>
              </li>
              {services.filter(s => s.prime && !s.plus).map((service, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckIcon className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                  <span>{service.name} {typeof service.prime === 'string' && `(${service.prime})`}</span>
                </li>
              ))}
            </ul>
             <button onClick={() => handleBookNow('PRIME')} className="mt-auto w-full bg-gray-200 text-gray-800 px-6 py-3 rounded-lg font-semibold hover:bg-gray-300 transition-colors">
              Book Now
            </button>
          </div>
        </div>

        <div className="mt-20">
            <h3 className="text-3xl font-bold text-center text-gray-900 mb-10">Detailed Pricing by Bike Type</h3>
            <div className="bg-white rounded-2xl shadow-md overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-gray-100">
                            <tr>
                                <th className="p-4 text-sm font-semibold text-gray-600">BIKE TYPE</th>
                                <th className="p-4 text-sm font-semibold text-gray-600 text-center">BASE</th>
                                <th className="p-4 text-sm font-semibold text-gray-600 text-center">PLUS</th>
                                <th className="p-4 text-sm font-semibold text-gray-600 text-center">PRIME</th>
                            </tr>
                        </thead>
                        <tbody>
                            {pricing.map((item, index) => (
                                <tr key={index} className="border-t border-gray-200">
                                    <td className="p-4 font-medium text-gray-800">{item.type}</td>
                                    <td className="p-4 text-gray-700 text-center">{item.base || '—'}</td>
                                    <td className="p-4 text-gray-700 text-center">{item.plus || '—'}</td>
                                    <td className="p-4 text-gray-700 text-center">{item.prime || '—'}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
             <p className="text-center text-gray-500 mt-6 text-sm">
                Free Pickup & Drop Available in Dubai and Sharjah. Any additional costs for parts or tire tubes will be communicated after diagnosis and will be charged separately.
            </p>
        </div>
      </div>
    </section>
  );
}


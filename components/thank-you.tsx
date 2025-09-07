'use client';

import React, { useEffect, useState } from 'react';

export default function ThankYouPage() {
  const [name, setName] = useState('Valued Customer');

  useEffect(() => {
    // Use standard browser APIs to get URL parameters
    const searchParams = new URLSearchParams(window.location.search);
    const customerName = searchParams.get('name');
    if (customerName) {
      setName(customerName);
    }
  }, []); // Empty dependency array ensures this runs only once on component mount

  const handleBackToHome = () => {
    // Use standard browser API for navigation
    window.location.href = '/'; 
  };

  return (
    <section id="thank-you" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center py-16">
          <div className="mb-6">
            <svg
              className="mx-auto h-16 w-16 text-green-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Thank You, {name}!
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Your booking request has been received. You will get a call from BicycleFix soon.
          </p>
          <button
            onClick={handleBackToHome}
            className="bg-green-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-green-700 transition-colors"
          >
            Back to Home
          </button>
        </div>
      </div>
    </section>
  );
}


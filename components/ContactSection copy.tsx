'use client';

import React, { useState } from 'react';

type FormData = {
  name: string;
  email: string;
  phone: string;
  brand: string;
  bikeType: string;
  service: string;
  location: string;
  message: string;
};

// Use Partial<Record<keyof FormData, string>> so we can index by field names dynamically
type FormErrors = Partial<Record<keyof FormData, string>>;

export default function ContactSection() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    brand: '',
    bikeType: '',
    service: '',
    location: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submitStatus, setSubmitStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [errors, setErrors] = useState<FormErrors>({});

  const validateForm = () => {
    const newErrors: FormErrors = {};

    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = 'Full name is required';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    // Phone validation
    const phoneRegex = /^(?:\+971|971|0)?[0-9]{8,9}$/;
    const normalizedPhone = formData.phone.replace(/[\s-]/g, '');
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!phoneRegex.test(normalizedPhone)) {
      newErrors.phone = 'Please enter a valid UAE phone number';
    }

    // Brand validation
    if (!formData.brand.trim()) {
      newErrors.brand = 'Bicycle brand is required';
    }

    // Bike type validation
    if (!formData.bikeType) {
      newErrors.bikeType = 'Bicycle type is required';
    }

    // Service validation
    if (!formData.service) {
      newErrors.service = 'Service type is required';
    }

    // Location validation
    if (!formData.location) {
      newErrors.location = 'Location is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    const key = name as keyof FormData;

    setFormData(prev => ({
      ...prev,
      [key]: value
    }));

    if (errors[key]) {
      setErrors(prev => ({
        ...prev,
        [key]: undefined
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const response = await fetch(e.currentTarget.action, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          to_email: 'ridewellall@gmail.com' // Send recipient email in payload
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'An unknown error occurred.');
      }
      
      setSubmitStatus({ type: 'success', message: 'Thank you! Your booking has been received. We will contact you shortly.' });
      // Reset form on success
      setFormData({
        name: '', email: '', phone: '', brand: '', bikeType: '', service: '', location: '', message: ''
      });

    } catch (error: any) {
      console.error("Fetch Error:", error);
      setSubmitStatus({ type: 'error', message: error.message || 'Failed to send your message. Please check your internet connection.' });
    } finally {
      setIsSubmitting(false);
    }
  };


  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Get Your Bike Fixed Today
          </h2>
          <p className="text-xl text-gray-600">
            Book your bicycle repair service or get a free quote
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <form
              onSubmit={handleSubmit}
              className="bg-gray-50 rounded-2xl p-8"
              id="bike-repair-booking"
              action="https://bicyclefix.ae/send-email.php" // Ensure this is the correct HTTPS endpoint
              method="POST"
            >
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:border-transparent text-sm ${
                      errors.name ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-green-500'
                    }`}
                    placeholder="Enter your full name"
                    required
                  />
                  {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:border-transparent text-sm ${
                      errors.email ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-green-500'
                    }`}
                    placeholder="your.email@example.com"
                    required
                  />
                  {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:border-transparent text-sm ${
                      errors.phone ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-green-500'
                    }`}
                    placeholder="+971-XXX-XXXX"
                    required
                  />
                  {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                </div>

                <div>
                  <label htmlFor="brand" className="block text-sm font-medium text-gray-700 mb-2">
                    Bicycle Brand *
                  </label>
                  <input
                    type="text"
                    id="brand"
                    name="brand"
                    value={formData.brand}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:border-transparent text-sm ${
                      errors.brand ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-green-500'
                    }`}
                    placeholder="e.g. Trek, Giant, Specialized, etc."
                    required
                  />
                  {errors.brand && <p className="text-red-500 text-xs mt-1">{errors.brand}</p>}
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label htmlFor="bikeType" className="block text-sm font-medium text-gray-700 mb-2">
                    Bicycle Type *
                  </label>
                  <div className="relative">
                    <select
                      id="bikeType"
                      name="bikeType"
                      value={formData.bikeType}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:border-transparent appearance-none pr-8 text-sm ${
                        errors.bikeType ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-green-500'
                      }`}
                      required
                    >
                      <option value="">Select bicycle type</option>
                      <option value="mountain">Mountain Bike</option>
                      <option value="road">Road Bike</option>
                      <option value="hybrid">Hybrid Bike</option>
                      <option value="electric">Electric Bike (E-bike)</option>
                      <option value="bmx">BMX Bike</option>
                      <option value="folding">Folding Bike</option>
                      <option value="cruiser">Cruiser Bike</option>
                      <option value="kids">Kids Bike</option>
                      <option value="other">Other</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                      <i className="ri-arrow-down-s-line text-gray-400"></i>
                    </div>
                  </div>
                  {errors.bikeType && <p className="text-red-500 text-xs mt-1">{errors.bikeType}</p>}
                </div>

                <div>
                  <label htmlFor="service" className="block text-sm font-medium text-gray-700 mb-2">
                    Service Required *
                  </label>
                  <div className="relative">
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:border-transparent appearance-none pr-8 text-sm ${
                        errors.service ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-green-500'
                      }`}
                      required
                    >
                      <option value="">Select a service</option>
                      <option value="tune-up">Complete Bike Tune-up</option>
                      <option value="brakes">Brake Repair & Replacement</option>
                      <option value="gears">Gear System Service</option>
                      <option value="wheels">Wheel & Tire Service</option>
                      <option value="chain">Chain & Drivetrain</option>
                      <option value="battery">E-bike Battery Service</option>
                      <option value="mobile">Mobile Repair Service</option>
                      <option value="other">Other (specify in message)</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                      <i className="ri-arrow-down-s-line text-gray-400"></i>
                    </div>
                  </div>
                  {errors.service && <p className="text-red-500 text-xs mt-1">{errors.service}</p>}
                </div>
              </div>

              <div className="mb-6">
                <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-2">
                  Location in UAE *
                </label>
                <div className="relative">
                  <select
                    id="location"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:border-transparent appearance-none pr-8 text-sm ${
                      errors.location ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-green-500'
                    }`}
                    required
                  >
                    <option value="">Select your emirate</option>
                    <option value="dubai">Dubai</option>
                    <option value="sharjah">Sharjah</option>
                  </select>
                  <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                    <i className="ri-arrow-down-s-line text-gray-400"></i>
                  </div>
                </div>
                {errors.location && <p className="text-red-500 text-xs mt-1">{errors.location}</p>}
              </div>

              <div className="mb-6">
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                  Additional Details
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  maxLength={500}
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none text-sm"
                  placeholder="Tell us about your bike issue, preferred appointment time, or any special requirements..."
                ></textarea>
                <div className="text-right text-xs text-gray-500 mt-1">
                  {formData.message.length}/500 characters
                </div>
              </div>

              {submitStatus && (
                <div className={`mb-6 p-4 border rounded-lg ${submitStatus.type === 'success' ? 'bg-green-100 border-green-300' : 'bg-red-100 border-red-300'}`}>
                    <p className={`text-sm ${submitStatus.type === 'success' ? 'text-green-700' : 'text-red-700'}`}>{submitStatus.message}</p>
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-green-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-green-700 transition-colors disabled:opacity-50 whitespace-nowrap cursor-pointer"
              >
                {isSubmitting ? 'Booking...' : 'Book Repair Service'}
              </button>
            </form>
          </div>

          <div className="space-y-8">
            <div className="bg-blue-50 rounded-2xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Contact Information</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <i className="ri-phone-fill text-blue-600 w-6 h-6 flex items-center justify-center"></i>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Phone</h4>
                    <a href="tel:+971547828406" className="text-gray-600 hover:text-blue-600 transition-colors">+971 54782 8406</a>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                    <i className="ri-whatsapp-fill text-green-600 w-6 h-6 flex items-center justify-center"></i>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">WhatsApp</h4>
                    <a
                      href="https://wa.me/971547828406?text=Hi%2C%20I%20need%20bicycle%20repair%20service"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-green-600 hover:text-green-700 cursor-pointer"
                    >
                      +971 54782 8406
                    </a>
                  </div>
                </div>
              </div>
            </div>
            
          </div>
        </div>
      </div>
    </section>
  );
}


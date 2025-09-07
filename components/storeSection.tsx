'use client';

import React from 'react';

export default function StoreSection() {
  return (
    <section id="store" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Visit Our Online Store
          </h2>
          <p className="text-xl text-gray-600">
             <a href="https://ridewell.store" target="_blank" rel="noopener noreferrer" className="inline-block align-middle">
                <img src="https://ridewell.store/wp-content/uploads/2022/07/logo-1.png" alt="ridewell.store logo" className="h-14 inline" />
             </a>
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Card 1: Bicycles */}
          <a href="https://ridewell.store/product-category/bicycle" target="_blank" rel="noopener noreferrer" className="block bg-white rounded-2xl p-8 shadow-md hover:shadow-lg transition-shadow duration-300">
            <div className="flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-6">
              <i className="ri-bike-line text-3xl text-green-600"></i>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Buy Bicycles</h3>
            <p className="text-gray-600 mb-6">Explore our curated collection of road, mountain, and hybrid bikes for all skill levels.</p>
            <span className="font-semibold text-green-600 hover:text-green-700 flex items-center">
              Shop Now <i className="ri-arrow-right-s-line ml-1"></i>
            </span>
          </a>
          {/* Card 2: Accessories */}
          <a href="https://ridewell.store/product-category/bicycle-accessories" target="_blank" rel="noopener noreferrer" className="block bg-white rounded-2xl p-8 shadow-md hover:shadow-lg transition-shadow duration-300">
            <div className="flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-6">
              <i className="ri-shopping-bag-3-line text-3xl text-blue-600"></i>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Buy Accessories</h3>
            <p className="text-gray-600 mb-6">From helmets to lights, find all the essential gear to enhance your safety and comfort.</p>
            <span className="font-semibold text-blue-600 hover:text-blue-700 flex items-center">
              Shop Now <i className="ri-arrow-right-s-line ml-1"></i>
            </span>
          </a>
          {/* Card 3: Parts */}
          <a href="https://ridewell.store/product-category/bicycle-parts" target="_blank" rel="noopener noreferrer" className="block bg-white rounded-2xl p-8 shadow-md hover:shadow-lg transition-shadow duration-300">
            <div className="flex items-center justify-center w-16 h-16 bg-orange-100 rounded-full mb-6">
              <i className="ri-settings-3-line text-3xl text-orange-600"></i>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Buy Bicycle Parts</h3>
            <p className="text-gray-600 mb-6">Upgrade or replace components with our wide selection of high-quality bike parts.</p>
            <span className="font-semibold text-orange-600 hover:text-orange-700 flex items-center">
              Shop Now <i className="ri-arrow-right-s-line ml-1"></i>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

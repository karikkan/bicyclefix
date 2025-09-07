'use client';

export default function LocationSection() {
  const serviceAreas = [
    { name: "Dubai", areas: ["Dubai Marina", "Downtown Dubai", "Jumeirah", "Business Bay", "DIFC", "Dubai Hills"] },
    { name: "Sharjah", areas: ["Sharjah City", "Al Nahda", "Muweilah", "University City", "Al Majaz", "Al Qasimia"] },
    ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Serving Cyclists Across Dubai & Sharjah
          </h2>
          <p className="text-xl text-gray-600">
            Professional bicycle repair services available Dubai and Sharjah
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Our Service Areas</h3>
              
              <div className="grid md:grid-cols-2 gap-6">
                {serviceAreas.map((emirate, index) => (
                  <div key={index} className="border-l-4 border-blue-600 pl-4">
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">{emirate.name}</h4>
                    <ul className="space-y-1">
                      {emirate.areas.map((area, areaIndex) => (
                        <li key={areaIndex} className="text-gray-600 text-sm flex items-center">
                          <div className="w-4 h-4 flex items-center justify-center mr-2">
                            <i className="ri-map-pin-2-line text-xs text-blue-600"></i>
                          </div>
                          {area}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              
              <div className="mt-8 p-4 bg-blue-50 rounded-lg">
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 flex items-center justify-center">
                    <i className="ri-truck-line text-blue-600 text-xl"></i>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Free Pickup and delivery Available</h4>
                    <p className="text-gray-600 text-sm">
                      Hassle-free bike service at your doorstep! We offer free pickup and drop-off for all repairs, ensuring convenience across all our service areas.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="space-y-6">
            <div className="bg-white rounded-2xl overflow-hidden shadow-lg">
              <div className="p-6 border-b">
                <h3 className="text-xl font-bold text-gray-900 mb-2">Find Us on the Map</h3>
                <p className="text-gray-600">Serving customers across all UAE Emirates</p>
              </div>
              
              <div className="relative h-96">
                <iframe src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d7228.38274772209!2d55.241745!3d25.061502!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f43640a74c6e5%3A0x81c2597a4020ecdd!2sRIDE%20WELL%20BICYCLES%20-%20BICYCLEFIX%20%3A%20service%20%26%20sales%20centre%20for%20road%20bike%2CMTB%20%2C%20hybrid%20%2Ccity%2C%20child%20bike%2C%20e%20bike%2C%20e%20scooter%20ETC!5e0!3m2!1sen!2sae!4v1754121968724!5m2!1sen!2sae" 
                width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="BicycleFix UAE Service Areas"
                ></iframe>
              </div>
            </div>
            
            {/* <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl p-6 shadow-lg text-center">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="ri-time-line text-xl text-green-600"></i>
                </div>
                <h4 className="font-bold text-gray-900 mb-2">Quick Response</h4>
                <p className="text-gray-600 text-sm">Mobile service reaches you within 2 hours across Dubai, Abu Dhabi, and Sharjah</p>
              </div>
              
              <div className="bg-white rounded-xl p-6 shadow-lg text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="ri-map-pin-range-line text-xl text-blue-600"></i>
                </div>
                <h4 className="font-bold text-gray-900 mb-2">Wide Coverage</h4>
                <p className="text-gray-600 text-sm">Complete coverage of all 7 Emirates with local knowledge and expertise</p>
              </div>
            </div> */}
          </div>
        </div>
      </div>
    </section>
  );
}
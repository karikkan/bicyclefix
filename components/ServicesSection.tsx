'use client';

export default function ServicesSection() {
  const services = [
    {
      icon: "ri-tools-line",
      title: "Complete Bike Tune-up",
      description: "Comprehensive maintenance including brake adjustment, gear tuning, chain lubrication, and safety inspection.",
      price: "Starting from AED 75",
      image: "https://bicyclefix.ae/e3fc0cd2ad672dc21eb52734ba55db6b.jpg"
    },
    {
      icon: "ri-hammer-line",
      title: "Brake Repair & Replacement",
      description: "Professional brake service including pad replacement, cable adjustment, and hydraulic brake maintenance.",
      price: "Starting from AED 30",
      image: "https://bicyclefix.ae/6bfbed05d819c53f86804a36c01d1c8b.jpg"
    },
    {
      icon: "ri-settings-3-line",
      title: "Service Packages",
      description: "Diifferent service packages tailored to your bike's needs, from basic check-ups to full overhauls.",
      price: "Starting from AED 85",
      image: "https://bicyclefix.ae/56409d2044bb732a4321106d6411de1b.jpg"
    },
    {
      icon: "ri-refresh-line",
      title: "Wheel & Tire Service",
      description: "Wheel truing, spoke replacement, tire installation, and tube replacement for all bicycle types.",
      price: "Starting from AED 35",
      image: "https://bicyclefix.ae/465c4cbe2cf3ad292e62626ae5c13aa7.jpg"
    },
    {
      icon: "ri-water-flash-line",
      title: "Bike wash & Drivetrain Service",
      description: "Deep cleaning of your bike and drivetrain to ensure smooth performance and longevity.",
      price: "Starting from AED 70",
      image: "https://bicyclefix.ae/da2fc660ae2b46ac5c464603d5adbcd3.jpg"
    },
    {
      icon: "ri-truck-line",
      title: "Pickup & Delivery",
      description: "We come to you! Pickup and delivery service across Dubai and Sharjah.",
      price: "Free!",
      image: "https://bicyclefix.ae/3b07c1b43b5ccc39a50d4e9f5f51ed68.jpg"
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Professional Bicycle Repair Services
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From quick fixes to complete overhauls, our certified mechanics provide expert service 
            for all types of bicycles across Dubai & Sharjah.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow overflow-hidden">
              <div className="h-48 bg-cover bg-center bg-no-repeat" 
                   style={{ backgroundImage: `url('${service.image}')` }}>
              </div>
              <div className="p-6">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                  <i className={`${service.icon} text-xl text-blue-600`}></i>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-4 leading-relaxed">{service.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-semibold text-blue-600">{service.price}</span>
                  <a
                    href="#contact"
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors whitespace-nowrap cursor-pointer block text-center"
                  >
                    Book Now
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <button className="bg-blue-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-blue-700 transition-colors whitespace-nowrap cursor-pointer">
            View All Services
          </button>
        </div>
      </div>
    </section>
  );
}
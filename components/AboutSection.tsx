
'use client';

export default function AboutSection() {
  const scrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              UAE's Trusted Bicycle Repair Experts Since 2019
            </h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              BicycleFix has been serving the cycling community across Dubai & Sharjah with professional, 
              reliable bicycle repair and maintenance services. Our team of certified mechanics 
              brings years of experience and passion for cycling to every repair.
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              From basic tune-ups to complex repairs, we handle all types of bicycles including 
              mountain bikes, road bikes, hybrid bikes, and electric bikes. We use only genuine 
              parts and offer warranty on all our services.
            </p>
            
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 flex items-center justify-center">
                  <i className="ri-check-double-line text-green-500 text-xl"></i>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Certified Mechanics</h4>
                  <p className="text-gray-600 text-sm">Trained professionals with international certifications</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 flex items-center justify-center">
                  <i className="ri-time-line text-green-500 text-xl"></i>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Quick Turnaround</h4>
                  <p className="text-gray-600 text-sm">Most repairs completed within 24 hours</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 flex items-center justify-center">
                  <i className="ri-shield-check-line text-green-500 text-xl"></i>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Quality Assurance</h4>
                  <p className="text-gray-600 text-sm"> We use only high quality products </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 flex items-center justify-center">
                  <i className="ri-map-pin-line text-green-500 text-xl"></i>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Dubai And Sharjah Support</h4>
                  <p className="text-gray-600 text-sm">Serving 2 Emirates with free pickup service</p>
                </div>
              </div>
            </div>
            
            <button 
              onClick={scrollToContact}
              className="bg-blue-600 text-white px-8 py-4 rounded-full font-semibold hover:bg-blue-700 transition-colors whitespace-nowrap cursor-pointer"
            >
              Learn More About Us
            </button>
          </div>
          
          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://bicyclefix.ae/f0bdb2b0a9b988f20ec42a194d6697f4.jpg"
                alt="BicycleFix Workshop"
                className="w-full h-full object-cover object-top"
              />
            </div>
            
            <div className="absolute -bottom-6 -right-6 bg-yellow-400 text-blue-900 p-6 rounded-xl shadow-lg">
              <div className="text-2xl font-bold mb-1">5000+</div>
              <div className="text-sm font-medium">Happy Customers</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

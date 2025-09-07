
'use client';

export default function HeroSection() {
  const scrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCall = () => {
    window.open('tel:+971547828406', '_self');
  };

  const handleWhatsApp = () => {
    window.open('https://wa.me/971547828406?text=Hi%2C%20I%20need%20bicycle%20repair%20service', '_blank');
  };

  return (
    <section id="home" className="relative min-h-screen bg-cover bg-center bg-no-repeat" 
             style={{
               backgroundImage: `linear-gradient(135deg, rgba(32, 70, 46, 0.8) 0%, rgba(14, 53, 28, 0.6) 100%), url('https://bicyclefix.ae/7a4be99c8f4751faa56936a21280b2f1.jpg')`
             }}>
      <div className="w-full px-6 py-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center min-h-[80vh]">
            <div className="text-white">
              <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
                Expert Bicycle
                <br />
                <span className="text-lime-300">Repair Services</span>
                <br />
                Across UAE
              </h1>
              <p className="text-xl mb-8 leading-relaxed opacity-90">
                Professional bike repair and maintenance services across Dubai, Sharjah . 
                Quick fixes, complete overhauls, and expert tune-ups for all bicycle types.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <button 
                  onClick={scrollToContact}
                  className="bg-lime-400 text-green-900 px-8 py-4 rounded-full font-semibold text-lg hover:bg-lime-300 transition-colors whitespace-nowrap cursor-pointer"
                >
                  Book Repair Service
                </button>
                <button 
                  onClick={handleCall}
                  className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white hover:text-green-600 transition-colors whitespace-nowrap cursor-pointer flex items-center justify-center gap-2"
                >
                  <i className="ri-phone-fill w-5 h-5 flex items-center justify-center"></i>
                  Call +971 54782 8406
                </button>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <button 
                  onClick={handleWhatsApp}
                  className="bg-green-500 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-green-400 transition-colors whitespace-nowrap cursor-pointer flex items-center justify-center gap-2"
                >
                  <i className="ri-whatsapp-fill w-5 h-5 flex items-center justify-center"></i>
                  WhatsApp +971 54782 8406
                </button>
              </div>
              
              <div className="grid grid-cols-3 gap-6 pt-8 border-t border-white/20">
                <div className="text-center">
                  <div className="text-3xl font-bold mb-2">10,000+</div>
                  <div className="text-sm opacity-80">Bikes Repaired</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold mb-2">15 Mins<sup>*</sup></div>
                  <div className="text-sm opacity-80">Quick Response </div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold mb-2">Free </div>
                  <div className="text-sm opacity-80">Pickup & Delivery across Dubai & Sharjah</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

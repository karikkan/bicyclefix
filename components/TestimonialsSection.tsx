'use client';

export default function TestimonialsSection() {
  const testimonials = [
    {
      name: "Ahmed Al Mansouri",
      location: "Dubai Marina",
      rating: 5,
      review: "Excellent service! They fixed my mountain bike's gear system perfectly. Very professional and quick turnaround. Highly recommend BicycleFix for any bicycle repair needs in Dubai.",
      avatar: "https://bicyclefix.ae/52855fb5fff470920d70659a665c1a1c.jpg"
    },
    {
      name: "Sarah Johnson",
      location: "Al Barsha",
      rating: 5,
      review: "Amazing mobile service! They came to my office and fixed my bike's brakes on the spot. The mechanic was knowledgeable and explained everything clearly. Will definitely use again.",
      avatar: "https://bicyclefix.ae/63441b21c6340bc2430da50634266a51.jpg"
    },
    {
      name: "Mohammad Hassan",
      location: "Sharjah",
      rating: 5,
      review: "Best bicycle repair service in Dubai! They completely overhauled my road bike and it rides like new. Fair pricing, genuine parts, and excellent customer service. Thank you BicycleFix!",
      avatar: "https://bicyclefix.ae/d8907f1381fbbf8c353f95728eade9e0.jpg"
    },
    {
      name: "Lisa Chen",
      location: "Dubai Hills",
      rating: 5,
      review: "Outstanding service and attention to detail. My electric bike had complex issues and they diagnosed and fixed everything perfectly. Professional team with great expertise.",
      avatar: "https://bicyclefix.ae/220f76135ee6c7960d597793e649275a.jpg"
    },
    {
      name: "Omar Al Zaabi",
      location: "Al Ain",
      rating: 5,
      review: "Great experience with BicycleFix! Quick appointment booking, transparent pricing, and quality work. My hybrid bike works perfectly now. Definitely the best in Dubai.",
      avatar: "https://bicyclefix.ae/8018417020d9c8080fc1d91f780630dd.jpg"
    },
    {
      name: "Jennifer Martinez",
      location: "Ajman",
      rating: 5,
      review: "Incredible mobile repair service! They saved my cycling weekend by fixing my bike's chain issue at home. Professional, efficient, and reasonably priced. Highly recommend!",
      avatar: "https://bicyclefix.ae/3af7becb8a66b9fdc4b670f2ec07806c.jpg"
    }
  ];

  return (
    <section id="testimonials" className="py-20 bg-blue-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            What Our Customers Say
          </h2>
          <p className="text-xl text-gray-600">
            Trusted by cyclists across Dubai & Sharjah for professional bicycle repair services
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
              <div className="flex items-center mb-4">
                <img 
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover mr-4"
                />
                <div>
                  <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                  <p className="text-gray-500 text-sm">{testimonial.location}</p>
                </div>
              </div>
              
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <div key={i} className="w-5 h-5 flex items-center justify-center">
                    <i className="ri-star-fill text-yellow-400"></i>
                  </div>
                ))}
              </div>
              
              <p className="text-gray-600 leading-relaxed">
                "{testimonial.review}"
              </p>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <div className="inline-flex items-center space-x-4 bg-white rounded-full px-8 py-4 shadow-lg">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="w-6 h-6 flex items-center justify-center">
                  <i className="ri-star-fill text-yellow-400 text-lg"></i>
                </div>
              ))}
            </div>
            <span className="text-lg font-semibold text-gray-900">4.9/5</span>
            <span className="text-gray-600">from 200+ reviews</span>
          </div>
        </div>
      </div>
    </section>
  );
}
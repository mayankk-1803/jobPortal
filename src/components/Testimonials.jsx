const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      role: "Software Engineer",
      company: "TechCorp",
      content: "AI JobPortal helped me land my dream job in just 2 weeks! The AI matching was incredibly accurate and saved me hours of searching.",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b9ba8c99?w=150&h=150&fit=crop&crop=faces",
      rating: 5,
      salary_increase: "40%"
    },
    {
      id: 2, 
      name: "Michael Chen",
      role: "Data Scientist",
      company: "DataFlow Inc",
      content: "The resume analyzer gave me valuable insights that improved my application success rate dramatically. Highly recommend!",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=faces",
      rating: 5,
      salary_increase: "35%"
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      role: "Product Manager", 
      company: "InnovateLabs",
      content: "As a busy professional, the AI-powered job matching saved me countless hours. Found 3 interviews in my first week!",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=faces",
      rating: 5,
      salary_increase: "50%"
    },
    {
      id: 4,
      name: "David Thompson",
      role: "DevOps Engineer",
      company: "CloudTech",
      content: "The platform's AI suggestions were spot-on. I got my current role through a match I wouldn't have found otherwise.",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=faces",
      rating: 5,
      salary_increase: "45%"
    },
    {
      id: 5,
      name: "Lisa Wang",
      role: "UX Designer",
      company: "DesignStudio",
      content: "The application process was seamless. One-click applications with AI-optimized profiles made job hunting so much easier.",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=faces",
      rating: 5,
      salary_increase: "30%"
    },
    {
      id: 6,
      name: "James Wilson",
      role: "Marketing Director",
      company: "GrowthTech",
      content: "From job seeker to dream role in 3 weeks! The AI matching technology is revolutionary for career advancement.",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=faces",
      rating: 5,
      salary_increase: "60%"
    }
  ];

  const stats = [
    { number: "95%", label: "Success Rate" },
    { number: "2.5x", label: "Faster Hiring" },
    { number: "40%", label: "Higher Salaries" },
    { number: "50K+", label: "Happy Users" }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Success <span className="text-primary-600">Stories</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Join thousands of professionals who found their dream jobs using our AI-powered platform
          </p>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl font-bold text-primary-600 mb-2">{stat.number}</div>
              <div className="text-gray-600 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300 hover-lift">
              {/* Stars */}
              <div className="flex items-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* Content */}
              <p className="text-gray-700 mb-6 leading-relaxed">"{testimonial.content}"</p>

              {/* Profile */}
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                    <p className="text-sm text-gray-600">{testimonial.role}</p>
                    <p className="text-xs text-gray-500">{testimonial.company}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-accent-600 font-bold text-lg">+{testimonial.salary_increase}</div>
                  <div className="text-xs text-gray-500">salary increase</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <div className="bg-gradient-to-r from-primary-600 to-secondary-600 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">Ready to Write Your Success Story?</h3>
            <p className="text-lg mb-6 opacity-90">Join thousands of professionals who transformed their careers with AI</p>
            <button className="bg-white text-primary-600 px-8 py-3 rounded-lg hover:bg-gray-100 transition-colors font-semibold shadow-lg">
              Start Your Journey Today
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
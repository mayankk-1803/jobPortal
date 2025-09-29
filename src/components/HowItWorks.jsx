const HowItWorks = () => {
  const steps = [
    {
      number: 1,
      title: "Create Profile",
      description: "Sign up and create your professional profile with your skills and preferences",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
      ),
      color: "from-primary-500 to-primary-600"
    },
    {
      number: 2,
      title: "Upload Resume",
      description: "Upload your resume and let our AI analyze your skills and experience",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
        </svg>
      ),
      color: "from-secondary-500 to-secondary-600"
    },
    {
      number: 3,
      title: "Get AI Matches",
      description: "Receive personalized job recommendations based on your profile and preferences",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      color: "from-accent-500 to-accent-600"
    },
    {
      number: 4,
      title: "Apply Instantly",
      description: "Apply to jobs with one click using your optimized profile and AI-enhanced applications",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
        </svg>
      ),
      color: "from-purple-500 to-purple-600"
    }
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            How It <span className="text-primary-600">Works</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Get hired faster with our AI-powered job matching system. Follow these simple steps to find your dream job.
          </p>
        </div>

        <div className="relative">
          {/* Connection Lines */}
          <div className="hidden lg:block absolute top-24 left-1/2 transform -translate-x-1/2 w-full max-w-4xl">
            <div className="flex justify-between items-center px-16">
              <div className="flex-1 h-0.5 bg-gradient-to-r from-primary-300 to-secondary-300"></div>
              <div className="w-4 h-4 bg-secondary-400 rounded-full mx-4"></div>
              <div className="flex-1 h-0.5 bg-gradient-to-r from-secondary-300 to-accent-300"></div>
              <div className="w-4 h-4 bg-accent-400 rounded-full mx-4"></div>
              <div className="flex-1 h-0.5 bg-gradient-to-r from-accent-300 to-purple-300"></div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div key={step.number} className="relative">
                <div className="text-center group">
                  {/* Step Number */}
                  <div className={`w-16 h-16 bg-gradient-to-r ${step.color} rounded-full mx-auto mb-6 flex items-center justify-center text-white font-bold text-xl shadow-lg group-hover:shadow-xl transition-all duration-300 transform group-hover:scale-110`}>
                    {step.number}
                  </div>

                  {/* Step Content */}
                  <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-all duration-300 hover-lift">
                    <div className={`w-16 h-16 bg-gradient-to-r ${step.color} rounded-full mx-auto mb-4 flex items-center justify-center text-white`}>
                      {step.icon}
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{step.description}</p>
                  </div>
                </div>

                {/* Mobile Connection Line */}
                {index < steps.length - 1 && (
                  <div className="lg:hidden flex justify-center mt-8 mb-8">
                    <div className="w-0.5 h-8 bg-gradient-to-b from-gray-300 to-gray-400"></div>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <button className="bg-gradient-to-r from-primary-600 to-secondary-600 text-white px-8 py-4 rounded-xl hover:from-primary-700 hover:to-secondary-700 transition-all duration-300 font-semibold text-lg shadow-lg hover:shadow-xl transform hover:scale-105">
              Get Started Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
import { useState } from 'react';

const HeroSection = () => {
  const [jobTitle, setJobTitle] = useState('');
  const [location, setLocation] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    console.log('Searching for:', { jobTitle, location });
  };

  return (
    <section className="relative bg-gradient-to-br from-primary-50 via-white to-secondary-50 py-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-10 left-10 w-20 h-20 bg-primary-200 rounded-full opacity-60 animate-bounce-gentle"></div>
        <div className="absolute top-32 right-20 w-16 h-16 bg-secondary-200 rounded-full opacity-60 animate-bounce-gentle" style={{animationDelay: '1s'}}></div>
        <div className="absolute bottom-20 left-1/4 w-12 h-12 bg-accent-200 rounded-full opacity-60 animate-bounce-gentle" style={{animationDelay: '2s'}}></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left animate-slide-up">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Find Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-secondary-600">Dream Job</span> with AI
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 mb-8 max-w-2xl">
              Get personalized job recommendations powered by AI. Our smart matching algorithm connects you with opportunities that perfectly fit your skills and aspirations.
            </p>

            {/* Search Form */}
            <form onSubmit={handleSearch} className="max-w-2xl">
              <div className="flex flex-col sm:flex-row gap-4 p-2 bg-white rounded-xl shadow-lg">
                <div className="flex-1">
                  <input
                    type="text"
                    placeholder="Job Title or Keywords"
                    value={jobTitle}
                    onChange={(e) => setJobTitle(e.target.value)}
                    className="w-full px-4 py-3 border-0 focus:outline-none focus:ring-0 text-gray-700 placeholder-gray-400"
                  />
                </div>
                <div className="flex-1 sm:border-l border-gray-200">
                  <input
                    type="text"
                    placeholder="Location"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full px-4 py-3 border-0 focus:outline-none focus:ring-0 text-gray-700 placeholder-gray-400"
                  />
                </div>
                <button
                  type="submit"
                  className="bg-primary-600 text-white px-8 py-3 rounded-lg hover:bg-primary-700 transition-all duration-300 font-semibold hover:shadow-lg transform hover:scale-105"
                >
                  Search Jobs
                </button>
              </div>
            </form>

            {/* Stats */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-8 mt-12">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary-600">50K+</div>
                <div className="text-gray-600">Active Jobs</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-secondary-600">25K+</div>
                <div className="text-gray-600">Companies</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-accent-600">100K+</div>
                <div className="text-gray-600">Job Seekers</div>
              </div>
            </div>
          </div>

          {/* Right Content - Illustration */}
          <div className="relative animate-fade-in">
            <div className="relative w-full h-96 bg-gradient-to-br from-primary-100 to-secondary-100 rounded-2xl p-8 flex items-center justify-center">
              <div className="text-center">
                <div className="w-24 h-24 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full mx-auto mb-4 flex items-center justify-center animate-pulse">
                  <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">AI-Powered Matching</h3>
                <p className="text-gray-600">Smart algorithms working 24/7 to find your perfect job match</p>
              </div>

              {/* Floating Elements */}
              <div className="absolute top-4 right-4 w-16 h-16 bg-white rounded-lg shadow-lg p-3 animate-bounce-gentle">
                <div className="w-full h-2 bg-primary-200 rounded mb-2"></div>
                <div className="w-3/4 h-2 bg-primary-200 rounded mb-2"></div>
                <div className="w-1/2 h-2 bg-primary-200 rounded"></div>
              </div>
              <div className="absolute bottom-4 left-4 w-20 h-12 bg-white rounded-lg shadow-lg p-2 animate-bounce-gentle" style={{animationDelay: '1s'}}>
                <div className="flex items-center space-x-2">
                  <div className="w-6 h-6 bg-accent-500 rounded-full"></div>
                  <div className="flex-1 h-2 bg-gray-200 rounded"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
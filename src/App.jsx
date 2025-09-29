import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import FeaturedJobs from './components/FeaturedJobs';
import AIResumeAnalyzer from './components/AIResumeAnalyzer';
import HowItWorks from './components/HowItWorks';
import EmployerDashboard from './components/EmployerDashboard';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <FeaturedJobs />
      <AIResumeAnalyzer />
      <HowItWorks />
      <EmployerDashboard />
      <Testimonials />
      <Footer />
    </div>
  );
}

export default App;
import { useState, useEffect } from 'react';
import { Heart, Menu, X } from 'lucide-react';

const Navbar = ({ onLoginClick, onRegisterClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <>
      <nav 
        className={`fixed top-4 left-4 right-4 z-50 rounded-full px-6 py-4 transition-all duration-300 ${
          isScrolled ? 'glass-nav shadow-lg' : 'glass-nav'
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Heart className="w-8 h-8 text-brand-coral fill-brand-coral" />
            <span className="text-2xl font-fredoka font-bold text-brand-charcoal">
              PetCare
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <button 
              onClick={() => scrollToSection('home')}
              data-testid="nav-home-link"
              className="text-brand-charcoal hover:text-brand-teal font-medium transition-colors"
            >
              Home
            </button>
            <button 
              onClick={() => scrollToSection('features')}
              data-testid="nav-features-link"
              className="text-brand-charcoal hover:text-brand-teal font-medium transition-colors"
            >
              Features
            </button>
            <button 
              onClick={() => scrollToSection('services')}
              data-testid="nav-services-link"
              className="text-brand-charcoal hover:text-brand-teal font-medium transition-colors"
            >
              Services
            </button>
            <button 
              onClick={() => scrollToSection('about')}
              data-testid="nav-about-link"
              className="text-brand-charcoal hover:text-brand-teal font-medium transition-colors"
            >
              About
            </button>
            <button 
              onClick={() => scrollToSection('help')}
              data-testid="nav-help-link"
              className="text-brand-charcoal hover:text-brand-teal font-medium transition-colors"
            >
              Help
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              data-testid="nav-contact-link"
              className="text-brand-charcoal hover:text-brand-teal font-medium transition-colors"
            >
              Contact
            </button>
          </div>

          {/* Desktop Auth Buttons */}
          <div className="hidden md:flex items-center gap-4">
            <button 
              onClick={onLoginClick}
              data-testid="nav-login-button"
              className="px-6 py-2 text-brand-teal font-semibold hover:text-brand-teal/80 transition-colors"
            >
              Login
            </button>
            <button 
              onClick={onRegisterClick}
              data-testid="nav-register-button"
              className="px-6 py-3 bg-brand-teal text-white font-semibold rounded-full hover:bg-brand-teal/90 btn-hover shadow-[0_4px_14px_0_rgba(42,157,143,0.39)]"
            >
              Get Started
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            data-testid="mobile-menu-button"
            className="md:hidden text-brand-charcoal"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 z-40 bg-white md:hidden"
          style={{ top: '80px' }}
        >
          <div className="flex flex-col items-center gap-6 py-8">
            <button 
              onClick={() => scrollToSection('home')}
              data-testid="mobile-nav-home-link"
              className="text-brand-charcoal hover:text-brand-teal font-medium text-lg transition-colors"
            >
              Home
            </button>
            <button 
              onClick={() => scrollToSection('features')}
              data-testid="mobile-nav-features-link"
              className="text-brand-charcoal hover:text-brand-teal font-medium text-lg transition-colors"
            >
              Features
            </button>
            <button 
              onClick={() => scrollToSection('services')}
              data-testid="mobile-nav-services-link"
              className="text-brand-charcoal hover:text-brand-teal font-medium text-lg transition-colors"
            >
              Services
            </button>
            <button 
              onClick={() => scrollToSection('about')}
              data-testid="mobile-nav-about-link"
              className="text-brand-charcoal hover:text-brand-teal font-medium text-lg transition-colors"
            >
              About
            </button>
            <button 
              onClick={() => scrollToSection('help')}
              data-testid="mobile-nav-help-link"
              className="text-brand-charcoal hover:text-brand-teal font-medium text-lg transition-colors"
            >
              Help
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              data-testid="mobile-nav-contact-link"
              className="text-brand-charcoal hover:text-brand-teal font-medium text-lg transition-colors"
            >
              Contact
            </button>
            <div className="flex flex-col gap-4 mt-4 w-full px-8">
              <button 
                onClick={() => {
                  onLoginClick();
                  setIsMobileMenuOpen(false);
                }}
                data-testid="mobile-nav-login-button"
                className="px-6 py-3 text-brand-teal font-semibold border-2 border-brand-teal rounded-full hover:bg-brand-teal/10 transition-colors"
              >
                Login
              </button>
              <button 
                onClick={() => {
                  onRegisterClick();
                  setIsMobileMenuOpen(false);
                }}
                data-testid="mobile-nav-register-button"
                className="px-6 py-3 bg-brand-teal text-white font-semibold rounded-full hover:bg-brand-teal/90 btn-hover shadow-[0_4px_14px_0_rgba(42,157,143,0.39)]"
              >
                Get Started
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;

import { Heart, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-charcoal text-white py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Heart className="w-8 h-8 text-brand-coral fill-brand-coral" />
              <span className="text-2xl font-fredoka font-bold">PetCare</span>
            </div>
            <p className="text-gray-400 leading-relaxed mb-4">
              Your trusted partner in pet wellness. Connecting pet parents with the care their furry friends deserve.
            </p>
            <div className="flex gap-4">
              <a 
                href="#" 
                data-testid="footer-facebook-link"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-brand-teal transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                data-testid="footer-twitter-link"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-brand-teal transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                data-testid="footer-instagram-link"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-brand-teal transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                data-testid="footer-linkedin-link"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-brand-teal transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-fredoka font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <button 
                  onClick={() => document.getElementById('home').scrollIntoView({ behavior: 'smooth' })}
                  data-testid="footer-home-link"
                  className="text-gray-400 hover:text-brand-teal transition-colors"
                >
                  Home
                </button>
              </li>
              <li>
                <button 
                  onClick={() => document.getElementById('features').scrollIntoView({ behavior: 'smooth' })}
                  data-testid="footer-features-link"
                  className="text-gray-400 hover:text-brand-teal transition-colors"
                >
                  Features
                </button>
              </li>
              <li>
                <button 
                  onClick={() => document.getElementById('services').scrollIntoView({ behavior: 'smooth' })}
                  data-testid="footer-services-link"
                  className="text-gray-400 hover:text-brand-teal transition-colors"
                >
                  Services
                </button>
              </li>
              <li>
                <button 
                  onClick={() => document.getElementById('about').scrollIntoView({ behavior: 'smooth' })}
                  data-testid="footer-about-link"
                  className="text-gray-400 hover:text-brand-teal transition-colors"
                >
                  About Us
                </button>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-fredoka font-semibold text-lg mb-4">Support</h3>
            <ul className="space-y-3">
              <li>
                <button 
                  onClick={() => document.getElementById('help').scrollIntoView({ behavior: 'smooth' })}
                  data-testid="footer-help-link"
                  className="text-gray-400 hover:text-brand-teal transition-colors"
                >
                  Help Center
                </button>
              </li>
              <li>
                <button 
                  onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
                  data-testid="footer-contact-link"
                  className="text-gray-400 hover:text-brand-teal transition-colors"
                >
                  Contact Us
                </button>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-brand-teal transition-colors">Privacy Policy</a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-brand-teal transition-colors">Terms of Service</a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-fredoka font-semibold text-lg mb-4">Stay Updated</h3>
            <p className="text-gray-400 mb-4">Subscribe to our newsletter for pet care tips and updates.</p>
            <div className="flex gap-2">
              <input
                type="email"
                data-testid="footer-newsletter-input"
                placeholder="Your email"
                className="flex-1 px-4 py-2 rounded-full bg-white/10 border border-white/20 focus:outline-none focus:ring-2 focus:ring-brand-teal text-white placeholder-gray-500"
              />
              <button 
                data-testid="footer-newsletter-submit"
                className="px-6 py-2 bg-brand-teal rounded-full hover:bg-brand-teal/90 transition-colors font-semibold"
              >
                Join
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 text-center text-gray-400">
          <p>© {currentYear} PetCare. All rights reserved. Made with ❤️ for pets and their humans.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for contacting us! We will get back to you soon.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" className="py-24 md:py-32 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-sm font-semibold text-brand-teal uppercase tracking-widest">
            Contact Us
          </span>
          <h2 className="text-4xl md:text-5xl font-fredoka font-semibold tracking-tight text-brand-charcoal mt-4">
            Get in Touch
          </h2>
          <p className="text-lg text-gray-600 mt-4">
            We're here to help with any questions or concerns
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Info */}
          <div className="space-y-6">
            <div className="bg-gradient-to-br from-brand-teal/10 to-brand-teal/5 rounded-3xl p-6 border border-brand-teal/20">
              <div className="w-12 h-12 bg-brand-teal rounded-xl flex items-center justify-center text-white mb-4">
                <Mail className="w-6 h-6" />
              </div>
              <h3 className="font-fredoka font-semibold text-brand-charcoal mb-2">Email Us</h3>
              <p className="text-gray-600">support@petcare.com</p>
              <p className="text-gray-600">info@petcare.com</p>
            </div>

            <div className="bg-gradient-to-br from-brand-orange/10 to-brand-orange/5 rounded-3xl p-6 border border-brand-orange/20">
              <div className="w-12 h-12 bg-brand-orange rounded-xl flex items-center justify-center text-white mb-4">
                <Phone className="w-6 h-6" />
              </div>
              <h3 className="font-fredoka font-semibold text-brand-charcoal mb-2">Call Us</h3>
              <p className="text-gray-600">+1 (555) 123-4567</p>
              <p className="text-gray-600 text-sm">Mon-Fri: 9AM - 6PM</p>
            </div>

            <div className="bg-gradient-to-br from-brand-coral/10 to-brand-coral/5 rounded-3xl p-6 border border-brand-coral/20">
              <div className="w-12 h-12 bg-brand-coral rounded-xl flex items-center justify-center text-white mb-4">
                <MapPin className="w-6 h-6" />
              </div>
              <h3 className="font-fredoka font-semibold text-brand-charcoal mb-2">Visit Us</h3>
              <p className="text-gray-600">123 Pet Street</p>
              <p className="text-gray-600">San Francisco, CA 94102</p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="bg-brand-cream rounded-3xl p-8 border border-stone-100">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-brand-charcoal mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    data-testid="contact-name-input"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-brand-teal focus:border-transparent"
                    placeholder="Your Name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-brand-charcoal mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    data-testid="contact-email-input"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-brand-teal focus:border-transparent"
                    placeholder="name@example.com"
                  />
                </div>
              </div>

              <div className="mb-6">
                <label htmlFor="subject" className="block text-sm font-semibold text-brand-charcoal mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  data-testid="contact-subject-input"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-brand-teal focus:border-transparent"
                  placeholder="How can we help?"
                />
              </div>

              <div className="mb-6">
                <label htmlFor="message" className="block text-sm font-semibold text-brand-charcoal mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  data-testid="contact-message-input"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="6"
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-brand-teal focus:border-transparent resize-none"
                  placeholder="Tell us more about your inquiry..."
                ></textarea>
              </div>

              <button
                type="submit"
                data-testid="contact-submit-button"
                className="w-full px-8 py-4 bg-brand-teal text-white font-bold rounded-full btn-hover shadow-[0_4px_14px_0_rgba(42,157,143,0.39)] flex items-center justify-center gap-2"
              >
                Send Message
                <Send className="w-5 h-5" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

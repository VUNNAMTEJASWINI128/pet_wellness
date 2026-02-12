import { X, Mail, Lock, User } from 'lucide-react';
import { useState } from 'react';

const RegisterModal = ({ isOpen, onClose, onSwitchToLogin }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match!');
      return;
    }
    alert('Registration functionality will be implemented in the next phase!');
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-3xl max-w-md w-full p-8 relative shadow-2xl animate-in fade-in zoom-in duration-200">
        <button
          onClick={onClose}
          data-testid="register-modal-close"
          className="absolute top-6 right-6 w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
        >
          <X className="w-6 h-6 text-gray-600" />
        </button>

        <div className="text-center mb-8">
          <h2 className="text-3xl font-fredoka font-bold text-brand-charcoal mb-2">Join PetCare</h2>
          <p className="text-gray-600">Create an account to get started</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="register-name" className="block text-sm font-semibold text-brand-charcoal mb-2">
              Full Name
            </label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                id="register-name"
                name="name"
                data-testid="register-name-input"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-brand-teal focus:border-transparent"
                placeholder="John Doe"
              />
            </div>
          </div>

          <div>
            <label htmlFor="register-email" className="block text-sm font-semibold text-brand-charcoal mb-2">
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="email"
                id="register-email"
                name="email"
                data-testid="register-email-input"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-brand-teal focus:border-transparent"
                placeholder="you@example.com"
              />
            </div>
          </div>

          <div>
            <label htmlFor="register-password" className="block text-sm font-semibold text-brand-charcoal mb-2">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="password"
                id="register-password"
                name="password"
                data-testid="register-password-input"
                value={formData.password}
                onChange={handleChange}
                required
                className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-brand-teal focus:border-transparent"
                placeholder="••••••••"
              />
            </div>
          </div>

          <div>
            <label htmlFor="register-confirm-password" className="block text-sm font-semibold text-brand-charcoal mb-2">
              Confirm Password
            </label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="password"
                id="register-confirm-password"
                name="confirmPassword"
                data-testid="register-confirm-password-input"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
                className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-brand-teal focus:border-transparent"
                placeholder="••••••••"
              />
            </div>
          </div>

          <div className="flex items-start gap-2">
            <input type="checkbox" required className="w-4 h-4 mt-1 rounded border-gray-300 text-brand-teal focus:ring-brand-teal" />
            <span className="text-sm text-gray-600">
              I agree to the{' '}
              <a href="#" className="text-brand-teal hover:text-brand-teal/80 font-semibold">
                Terms of Service
              </a>
              {' '}and{' '}
              <a href="#" className="text-brand-teal hover:text-brand-teal/80 font-semibold">
                Privacy Policy
              </a>
            </span>
          </div>

          <button
            type="submit"
            data-testid="register-submit-button"
            className="w-full px-8 py-4 bg-brand-teal text-white font-bold rounded-full btn-hover shadow-[0_4px_14px_0_rgba(42,157,143,0.39)]"
          >
            Create Account
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-gray-600">
            Already have an account?{' '}
            <button
              onClick={onSwitchToLogin}
              data-testid="register-switch-to-login"
              className="text-brand-teal hover:text-brand-teal/80 font-semibold"
            >
              Log In
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default RegisterModal;

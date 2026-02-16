import { ArrowRight, Sparkles } from 'lucide-react';

const Hero = ({ onGetStarted }) => {
  return (
    <section id="home" className="relative py-24 md:py-32 px-6 min-h-screen flex items-center overflow-hidden">
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
           <div className="space-y-8">
            {/*<div className="inline-flex items-center gap-2 px-4 py-2 bg-brand-teal/10 rounded-full">
              <Sparkles className="w-4 h-4 text-brand-teal" />
              <span className="text-sm font-semibold text-brand-teal uppercase tracking-widest">
                All-in-One Pet Wellness
              </span>
            </div> */}
            
            <h1 className="text-5xl md:text-7xl font-fredoka font-semibold tracking-tight leading-[1.1] text-brand-charcoal">
              Your Pet's Health,{' '}
              <span className="text-brand-teal">Our Priority</span>
            </h1>
            
            <p className="text-lg leading-relaxed text-gray-600 max-w-xl">
              Manage your pet's health, book vet appointments, track vaccinations, and shop for supplies - all in one beautiful platform designed for pet parents who care.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={onGetStarted}
                data-testid="hero-get-started-button"
                className="px-8 py-4 bg-brand-teal text-white font-bold rounded-full btn-hover shadow-[0_4px_14px_0_rgba(42,157,143,0.39)] flex items-center justify-center gap-2"
              >
                Get Started Free
                <ArrowRight className="w-5 h-5" />
              </button>
              <button 
                onClick={() => document.getElementById('features').scrollIntoView({ behavior: 'smooth' })}
                data-testid="hero-learn-more-button"
                className="px-8 py-4 bg-white text-brand-teal font-bold rounded-full border-2 border-brand-teal hover:bg-brand-teal/10 transition-all"
              >
                Learn More
              </button>
            </div>

            <div className="flex items-center gap-8 pt-4">
              <div>
                <div className="text-3xl font-fredoka font-bold text-brand-charcoal">10K+</div>
                <div className="text-sm text-gray-600">Happy Pet Parents</div>
              </div>
              <div className="h-12 w-px bg-gray-300"></div>
              <div>
                <div className="text-3xl font-fredoka font-bold text-brand-charcoal">50K+</div>
                <div className="text-sm text-gray-600">Pets Registered</div>
              </div>
              <div className="h-12 w-px bg-gray-300"></div>
              <div>
                <div className="text-3xl font-fredoka font-bold text-brand-charcoal">500+</div>
                <div className="text-sm text-gray-600">Vets Connected</div>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <div className="hero-blob absolute inset-0 bg-gradient-to-br from-brand-teal/20 to-brand-coral/20 -z-10"></div>
            <img 
              src="https://images.unsplash.com/photo-1764660248995-24f8c70b8d06?crop=entropy&cs=srgb&fm=jpg&q=85"
              alt="Happy Corgi in sunlight"
              className="rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] w-full h-[500px] object-cover"
            />
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 right-20 w-20 h-20 bg-brand-orange/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-20 w-32 h-32 bg-brand-coral/20 rounded-full blur-3xl"></div>
    </section>
  );
};

export default Hero;

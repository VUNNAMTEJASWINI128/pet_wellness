import { Target, Users, Award, Heart } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-24 md:py-32 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            <span className="text-sm font-semibold text-brand-teal uppercase tracking-widest">
              About Us
            </span>
            <h2 className="text-4xl md:text-5xl font-fredoka font-semibold tracking-tight text-brand-charcoal mt-4 mb-6">
              Dedicated to Pet Wellness Since 2020
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              PetCare was born from a simple idea: every pet deserves the best care, and every pet parent deserves peace of mind. We're a team of passionate pet lovers, veterinarians, and tech experts who came together to revolutionize pet wellness management.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed mb-8">
              Our platform connects pet parents with trusted veterinarians, provides easy health tracking, and offers a curated marketplace - all designed to make pet care simpler, smarter, and more accessible.
            </p>

            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <Target className="w-10 h-10 text-brand-teal mb-2" />
                <h4 className="font-fredoka font-semibold text-brand-charcoal text-lg">Our Mission</h4>
                <p className="text-gray-600 text-sm">Making quality pet care accessible to everyone, everywhere.</p>
              </div>
              <div className="space-y-2">
                <Heart className="w-10 h-10 text-brand-coral mb-2" />
                <h4 className="font-fredoka font-semibold text-brand-charcoal text-lg">Our Values</h4>
                <p className="text-gray-600 text-sm">Compassion, trust, and innovation in everything we do.</p>
              </div>
            </div>
          </div>

          {/* Right Stats */}
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-brand-teal/10 to-brand-teal/5 rounded-3xl p-8 border border-brand-teal/20">
              <Users className="w-12 h-12 text-brand-teal mb-4" />
              <div className="text-4xl font-fredoka font-bold text-brand-charcoal mb-2">50K+</div>
              <div className="text-gray-600">Registered Pets</div>
            </div>
            
            <div className="bg-gradient-to-br from-brand-orange/10 to-brand-orange/5 rounded-3xl p-8 border border-brand-orange/20 mt-8">
              <Award className="w-12 h-12 text-brand-orange mb-4" />
              <div className="text-4xl font-fredoka font-bold text-brand-charcoal mb-2">500+</div>
              <div className="text-gray-600">Verified Vets</div>
            </div>
            
            <div className="bg-gradient-to-br from-brand-coral/10 to-brand-coral/5 rounded-3xl p-8 border border-brand-coral/20 -mt-8">
              <Heart className="w-12 h-12 text-brand-coral mb-4" />
              <div className="text-4xl font-fredoka font-bold text-brand-charcoal mb-2">100K+</div>
              <div className="text-gray-600">Appointments</div>
            </div>
            
            <div className="bg-gradient-to-br from-purple-100 to-purple-50 rounded-3xl p-8 border border-purple-200">
              <Target className="w-12 h-12 text-purple-600 mb-4" />
              <div className="text-4xl font-fredoka font-bold text-brand-charcoal mb-2">4.9★</div>
              <div className="text-gray-600">User Rating</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

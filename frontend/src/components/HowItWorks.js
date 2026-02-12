import { UserPlus, PawPrint, Calendar, Heart } from 'lucide-react';

const HowItWorks = () => {
  const steps = [
    {
      icon: <UserPlus className="w-8 h-8" />,
      title: 'Create Your Account',
      description: 'Sign up in seconds and set up your profile with your preferences.',
      number: '01',
    },
    {
      icon: <PawPrint className="w-8 h-8" />,
      title: 'Add Your Pets',
      description: 'Register your furry friends with their details, breed, and medical history.',
      number: '02',
    },
    {
      icon: <Calendar className="w-8 h-8" />,
      title: 'Book & Track',
      description: 'Schedule vet appointments and track health records all in one place.',
      number: '03',
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: 'Stay Connected',
      description: 'Get reminders, shop supplies, and keep your pet healthy and happy.',
      number: '04',
    },
  ];

  return (
    <section className="py-24 md:py-32 px-6 bg-brand-cream relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-sm font-semibold text-brand-teal uppercase tracking-widest">
            How It Works
          </span>
          <h2 className="text-4xl md:text-5xl font-fredoka font-semibold tracking-tight text-brand-charcoal mt-4">
            Get Started in 4 Simple Steps
          </h2>
          <p className="text-lg text-gray-600 mt-4 max-w-2xl mx-auto">
            Join thousands of pet parents who trust PetCare for their pet wellness needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div 
              key={index}
              data-testid={`how-it-works-step-${index}`}
              className="relative"
            >
              <div className="bg-white rounded-3xl p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-stone-100 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 hover:-translate-y-1">
                <div className="absolute -top-4 -right-4 w-16 h-16 bg-brand-teal rounded-full flex items-center justify-center">
                  <span className="text-2xl font-fredoka font-bold text-white">{step.number}</span>
                </div>
                
                <div className="w-16 h-16 bg-brand-teal/10 rounded-2xl flex items-center justify-center text-brand-teal mb-6">
                  {step.icon}
                </div>
                
                <h3 className="text-xl font-fredoka font-semibold text-brand-charcoal mb-3">
                  {step.title}
                </h3>
                
                <p className="text-gray-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
              
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-brand-teal/30"></div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-10 left-10 w-24 h-24 bg-brand-orange/10 rounded-full blur-2xl"></div>
      <div className="absolute bottom-10 right-10 w-32 h-32 bg-brand-coral/10 rounded-full blur-2xl"></div>
    </section>
  );
};

export default HowItWorks;

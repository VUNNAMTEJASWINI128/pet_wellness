import { Heart, Calendar, ShoppingBag, Activity, Bell, Users } from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: <Heart className="w-8 h-8" />,
      title: 'Pet Health Records',
      description: 'Keep all your pet\'s medical records, vaccination history, and health data in one secure place.',
      color: 'bg-red-50',
      iconColor: 'text-brand-coral',
    },
    {
      icon: <Calendar className="w-8 h-8" />,
      title: 'Appointment Booking',
      description: 'Schedule vet appointments with ease and get instant confirmation from verified veterinarians.',
      color: 'bg-blue-50',
      iconColor: 'text-brand-teal',
    },
    {
      icon: <Bell className="w-8 h-8" />,
      title: 'Smart Reminders',
      description: 'Never miss vaccinations, medications, or checkups with intelligent reminder notifications.',
      color: 'bg-amber-50',
      iconColor: 'text-brand-orange',
    },
    {
      icon: <ShoppingBag className="w-8 h-8" />,
      title: 'Pet Marketplace',
      description: 'Shop for pet food, toys, accessories, and essential supplies from trusted brands.',
      color: 'bg-green-50',
      iconColor: 'text-green-600',
    },
    {
      icon: <Activity className="w-8 h-8" />,
      title: 'Health Tracking',
      description: 'Monitor your pet\'s weight, activity levels, and overall wellness with detailed analytics.',
      color: 'bg-purple-50',
      iconColor: 'text-purple-600',
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Vet Network',
      description: 'Connect with experienced veterinarians and get expert advice for your furry friends.',
      color: 'bg-pink-50',
      iconColor: 'text-pink-600',
    },
  ];

  return (
    <section id="features" className="py-24 md:py-32 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-sm font-semibold text-brand-teal uppercase tracking-widest">
            Features
          </span>
          <h2 className="text-4xl md:text-5xl font-fredoka font-semibold tracking-tight text-brand-charcoal mt-4">
            Everything Your Pet Needs
          </h2>
          <p className="text-lg text-gray-600 mt-4 max-w-2xl mx-auto">
            Comprehensive tools and features to manage every aspect of your pet's wellness journey
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div 
              key={index}
              data-testid={`feature-card-${index}`}
              className="feature-card bg-white rounded-3xl p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-stone-100 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)]"
            >
              <div className={`w-16 h-16 ${feature.color} rounded-2xl flex items-center justify-center ${feature.iconColor} mb-6`}>
                {feature.icon}
              </div>
              <h3 className="text-2xl font-fredoka font-semibold text-brand-charcoal mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;

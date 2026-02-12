import { Stethoscope, Package, FileText, Phone } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: <Stethoscope className="w-12 h-12" />,
      title: 'Veterinary Care',
      description: 'Connect with certified veterinarians for consultations, emergency care, and routine checkups.',
      image: 'https://images.unsplash.com/photo-1733783506192-653df6185a7d?crop=entropy&cs=srgb&fm=jpg&q=85',
      gradient: 'from-brand-teal/20 to-blue-100',
    },
    {
      icon: <Package className="w-12 h-12" />,
      title: 'Pet Supplies Store',
      description: 'Premium pet food, toys, grooming products, and accessories delivered to your doorstep.',
      image: 'https://images.unsplash.com/photo-1733783489145-f3d3ee7a9ccf?crop=entropy&cs=srgb&fm=jpg&q=85',
      gradient: 'from-brand-orange/20 to-amber-100',
    },
    {
      icon: <FileText className="w-12 h-12" />,
      title: 'Health Management',
      description: 'Digital health records, vaccination tracking, and medication reminders all in one place.',
      image: 'https://images.unsplash.com/photo-1763569673263-cbce1f0598f2?crop=entropy&cs=srgb&fm=jpg&q=85',
      gradient: 'from-brand-coral/20 to-pink-100',
    },
    {
      icon: <Phone className="w-12 h-12" />,
      title: '24/7 Support',
      description: 'Round-the-clock customer support and emergency vet hotline for urgent situations.',
      image: 'https://images.unsplash.com/photo-1764660248995-24f8c70b8d06?crop=entropy&cs=srgb&fm=jpg&q=85',
      gradient: 'from-purple-200 to-purple-100',
    },
  ];

  return (
    <section id="services" className="py-24 md:py-32 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-sm font-semibold text-brand-teal uppercase tracking-widest">
            Our Services
          </span>
          <h2 className="text-4xl md:text-5xl font-fredoka font-semibold tracking-tight text-brand-charcoal mt-4">
            Comprehensive Pet Care Solutions
          </h2>
          <p className="text-lg text-gray-600 mt-4 max-w-2xl mx-auto">
            Everything you need to keep your pets healthy, happy, and thriving
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              data-testid={`service-card-${index}`}
              className="group relative bg-white rounded-3xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-stone-100 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 hover:-translate-y-1"
            >
              <div className="relative h-64 overflow-hidden">
                <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient}`}></div>
                <img 
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover mix-blend-overlay"
                />
              </div>
              
              <div className="p-8">
                <div className="w-16 h-16 bg-brand-teal rounded-2xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform">
                  {service.icon}
                </div>
                
                <h3 className="text-2xl font-fredoka font-semibold text-brand-charcoal mb-3">
                  {service.title}
                </h3>
                
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;

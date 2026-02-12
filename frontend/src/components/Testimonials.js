import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Dog Mom',
      image: 'https://i.pravatar.cc/150?img=5',
      rating: 5,
      text: 'PetCare has transformed how I manage my dog\'s health. The appointment booking is so easy, and I never miss a vaccination anymore!',
    },
    {
      name: 'Michael Chen',
      role: 'Cat Parent',
      image: 'https://i.pravatar.cc/150?img=13',
      rating: 5,
      text: 'The health tracking features are amazing! I can monitor everything from weight to activity levels. My vet loves having all the data organized.',
    },
    {
      name: 'Emily Rodriguez',
      role: 'Multi-Pet Owner',
      image: 'https://i.pravatar.cc/150?img=9',
      rating: 5,
      text: 'Managing three pets used to be overwhelming. PetCare keeps everything organized and the marketplace saves me so much time on shopping.',
    },
    {
      name: 'David Thompson',
      role: 'Bird Enthusiast',
      image: 'https://i.pravatar.cc/150?img=12',
      rating: 5,
      text: 'Finally, a platform that works for all types of pets! The vet network is extensive and I found a specialist for my parrot easily.',
    },
  ];

  return (
    <section className="py-24 md:py-32 px-6 bg-brand-cream relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-sm font-semibold text-brand-teal uppercase tracking-widest">
            Testimonials
          </span>
          <h2 className="text-4xl md:text-5xl font-fredoka font-semibold tracking-tight text-brand-charcoal mt-4">
            Loved by Pet Parents Everywhere
          </h2>
          <p className="text-lg text-gray-600 mt-4 max-w-2xl mx-auto">
            See what our community has to say about their experience
          </p>
        </div>

        <div className="flex gap-6 overflow-x-auto pb-12 snap-x snap-mandatory scrollbar-hide">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              data-testid={`testimonial-card-${index}`}
              className="testimonial-card bg-white rounded-3xl p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-stone-100 flex-shrink-0"
            >
              <div className="flex items-start justify-between mb-6">
                <Quote className="w-10 h-10 text-brand-teal/20" />
                <div className="flex gap-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-brand-orange fill-brand-orange" />
                  ))}
                </div>
              </div>
              
              <p className="text-gray-700 leading-relaxed mb-6 text-lg">
                "{testimonial.text}"
              </p>
              
              <div className="flex items-center gap-4">
                <img 
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-14 h-14 rounded-full object-cover border-2 border-brand-teal"
                />
                <div>
                  <div className="font-semibold text-brand-charcoal">{testimonial.name}</div>
                  <div className="text-sm text-gray-600">{testimonial.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 right-10 w-20 h-20 bg-brand-coral/10 rounded-full blur-2xl"></div>
      <div className="absolute bottom-20 left-10 w-24 h-24 bg-brand-teal/10 rounded-full blur-2xl"></div>
    </section>
  );
};

export default Testimonials;

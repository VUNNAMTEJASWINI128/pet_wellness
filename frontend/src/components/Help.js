import { ChevronDown } from 'lucide-react';
import { useState } from 'react';

const Help = () => {
  const [openFaq, setOpenFaq] = useState(null);

  const faqs = [
    {
      question: 'How do I register my pet on PetCare?',
      answer: 'Simply create an account, navigate to "Add Pet" in your dashboard, and fill in your pet\'s details including name, breed, age, and medical history. You can add multiple pets to a single account.',
    },
    {
      question: 'Is my pet\'s medical data secure?',
      answer: 'Absolutely! We use bank-level encryption to protect all pet health records and personal information. Your data is stored securely and is only accessible to you and authorized veterinarians with your permission.',
    },
    {
      question: 'How do I book a vet appointment?',
      answer: 'Go to the Appointments section, browse available vets by specialty or location, select a convenient time slot, and confirm your booking. You\'ll receive instant confirmation and reminders before your appointment.',
    },
    {
      question: 'Can I track multiple pets with one account?',
      answer: 'Yes! You can manage unlimited pets under a single PetCare account. Each pet will have their own profile with separate health records, appointments, and reminders.',
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit cards, debit cards, and digital wallets. Payment information is securely processed and never stored on our servers.',
    },
    {
      question: 'Do you offer emergency vet services?',
      answer: 'Yes! We have a 24/7 emergency hotline that connects you with on-call veterinarians. Premium members get priority access to emergency consultations.',
    },
  ];

  return (
    <section id="help" className="py-24 md:py-32 px-6 bg-brand-cream">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-sm font-semibold text-brand-teal uppercase tracking-widest">
            Help Center
          </span>
          <h2 className="text-4xl md:text-5xl font-fredoka font-semibold tracking-tight text-brand-charcoal mt-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-gray-600 mt-4">
            Everything you need to know about PetCare
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index}
              data-testid={`faq-item-${index}`}
              className="bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-stone-100 overflow-hidden"
            >
              <button
                onClick={() => setOpenFaq(openFaq === index ? null : index)}
                data-testid={`faq-question-${index}`}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 transition-colors"
              >
                <h3 className="text-lg font-semibold text-brand-charcoal pr-4">
                  {faq.question}
                </h3>
                <ChevronDown 
                  className={`w-6 h-6 text-brand-teal flex-shrink-0 transition-transform ${
                    openFaq === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
              
              {openFaq === index && (
                <div 
                  data-testid={`faq-answer-${index}`}
                  className="px-6 pb-6 text-gray-600 leading-relaxed"
                >
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-4">Still have questions?</p>
          <button 
            onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
            data-testid="help-contact-button"
            className="px-8 py-3 bg-brand-teal text-white font-semibold rounded-full hover:bg-brand-teal/90 btn-hover shadow-[0_4px_14px_0_rgba(42,157,143,0.39)]"
          >
            Contact Support
          </button>
        </div>
      </div>
    </section>
  );
};

export default Help;

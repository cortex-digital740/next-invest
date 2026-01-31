import { useState } from 'react';
import { Layout } from '@/components/layout/Layout';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    id: 1,
    question: 'What is mutual fund investing?',
    answer:
      'A mutual fund is a type of investment fund where money from multiple investors is pooled together to purchase a diversified portfolio of securities such as stocks, bonds, and other assets. Professional fund managers manage these portfolios to achieve the fund\'s investment objective.',
  },
  {
    id: 2,
    question: 'How do I start investing with Next Invest?',
    answer:
      'Starting is simple! Visit our Schemes section to explore available investment options, create an account on our platform, complete KYC verification, and start investing with your preferred amount. Our team is available to assist you throughout the process.',
  },
  {
    id: 3,
    question: 'What is the minimum investment amount?',
    answer:
      'The minimum investment amount varies by scheme. Most of our schemes allow you to start with as low as ₹500 through the Systematic Investment Plan (SIP) option, while lump sum investments typically require a minimum of ₹1,000 to ₹5,000 depending on the fund.',
  },
  {
    id: 4,
    question: 'Are my investments safe?',
    answer:
      'Yes. All mutual funds offered through Next Invest are registered with SEBI (Securities and Exchange Board of India) and are managed by professional fund managers. Your investments are held in custody with custodians, ensuring complete safety and transparency.',
  },
  {
    id: 5,
    question: 'How can I check my investment returns?',
    answer:
      'You can view your investment details, returns, and performance at any time through your account dashboard on our platform. We also provide quarterly statements and annual reports. Contact our support team for detailed performance analysis.',
  },
  {
    id: 6,
    question: 'What is SIP (Systematic Investment Plan)?',
    answer:
      'SIP is a disciplined way of investing a fixed amount of money at regular intervals (monthly, quarterly, etc.) in a mutual fund. This helps you benefit from rupee cost averaging and is ideal for long-term wealth creation. You can start an SIP with amounts as low as ₹500 per month.',
  },
];

const FAQ = () => {
  const [expandedId, setExpandedId] = useState<number | null>(null);

  return (
    <Layout>
      {/* Hero */}
      <section className="hero-gradient py-16">
        <div className="container-width">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Frequently Asked <span className="text-green-400">Questions</span>
          </h1>
          <p className="text-navy-100/90 text-lg max-w-2xl">
            Find answers to common questions about investing and our services.
          </p>
        </div>
      </section>

      <div className="container-width py-12">
        <div className="max-w-3xl mx-auto">
          <div className="space-y-3">
            {faqs.map((faq) => (
              <div key={faq.id} className="card-elevated">
                <button
                  onClick={() => setExpandedId(expandedId === faq.id ? null : faq.id)}
                  className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-muted/50"
                >
                  <h3 className="text-lg font-semibold text-foreground">{faq.question}</h3>
                  <ChevronDown
                    className={`h-5 w-5 text-secondary flex-shrink-0 ${
                      expandedId === faq.id ? 'transform rotate-180' : ''
                    }`}
                  />
                </button>
                {expandedId === faq.id && (
                  <div className="px-6 py-4 border-t border-border text-foreground text-base leading-relaxed">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Additional Support */}
        <div className="mt-16 card-elevated p-8 max-w-3xl mx-auto text-center">
          <h2 className="text-2xl font-bold text-foreground mb-4">Didn't find your answer?</h2>
          <p className="text-foreground mb-6">
            Our support team is available 24/7 to help you with any questions or concerns.
          </p>
          <a href="/contact" className="btn-cta">
            Contact Us
          </a>
        </div>
      </div>
    </Layout>
  );
};

export default FAQ;

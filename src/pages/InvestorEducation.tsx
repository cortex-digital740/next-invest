import { Layout } from '@/components/layout/Layout';
import { BookOpen, TrendingUp, AlertCircle, Lightbulb } from 'lucide-react';

const sections = [
  {
    id: 1,
    icon: BookOpen,
    title: 'Introduction to Investing',
    content: [
      'Investing is the process of putting your money into financial instruments with the goal of generating returns over time. Whether you\'re saving for retirement, education, or wealth creation, investing is a fundamental tool for building financial security.',
      'The power of investing lies in compound growth – your money grows not just from your initial investment, but also from the returns earned on that growth. Starting early, even with small amounts, can lead to significant wealth accumulation over the long term.',
      'Before you invest, understand your financial goals, time horizon, and risk tolerance. Different investment goals may require different strategies. For example, money needed within 2-3 years should be invested conservatively, while long-term goals (10+ years) can afford higher risk.',
    ],
  },
  {
    id: 2,
    icon: TrendingUp,
    title: 'Investment Types',
    content: [
      'Equity Mutual Funds: These invest in stocks of companies. They offer higher growth potential but come with higher volatility. Suitable for long-term investors with moderate to high risk tolerance.',
      'Debt Mutual Funds: These invest in bonds and fixed-income securities. They provide stable returns with lower risk. Ideal for conservative investors or as a portfolio stabilizer.',
      'Balanced/Hybrid Funds: These combine both equity and debt in varying proportions. They offer a middle ground between growth and stability, making them suitable for most investors.',
      'Liquid Funds: These invest in very short-term securities and offer high liquidity with minimal risk. Perfect for emergency funds or parking surplus cash.',
      'Index Funds: These track market indices like Sensex or Nifty, offering low-cost, diversified investment. Great for passive investors who believe in market growth.',
    ],
  },
  {
    id: 3,
    icon: AlertCircle,
    title: 'Risk vs Reward',
    content: [
      'Higher returns come with higher risk. This is a fundamental principle in investing. Money invested in equities can fluctuate significantly in the short term but historically provides the best returns over long periods.',
      'Diversification is your best defense against risk. By spreading investments across different asset classes, sectors, and fund types, you reduce the impact of any single investment underperforming.',
      'Market volatility is normal. Stock markets experience ups and downs, but historically, investors who stayed invested through market cycles have been rewarded. Panic selling during downturns often locks in losses.',
      'Risk capacity vs Risk tolerance: Risk capacity is how much loss you can financially afford. Risk tolerance is how much loss you are psychologically comfortable with. Both should guide your investment decisions.',
    ],
  },
  {
    id: 4,
    icon: Lightbulb,
    title: 'Beginner Tips',
    content: [
      '1. Start with clear goals: Define what you\'re investing for – retirement, children\'s education, home purchase, etc. Clear goals help you choose appropriate investment vehicles.',
      '2. Invest regularly through SIP: Systematic Investment Plans (SIPs) of ₹500-₹5,000 per month help you invest consistently, reduce timing risk, and build the discipline of regular investing.',
      '3. Avoid emotional decisions: Don\'t buy on hype or sell in panic. Markets have cycles. Stick to your investment plan even when markets are volatile.',
      '4. Understand fees and expenses: Higher expense ratios eat into your returns. Choose funds with reasonable expense ratios and transparent fee structures.',
      '5. Review periodically, not constantly: Review your portfolio quarterly or annually, not daily. Frequent monitoring can lead to emotional decisions.',
      '6. Educate yourself continuously: Read financial news, understand fund fact sheets, and keep learning. An informed investor makes better decisions.',
      '7. Seek professional advice: If investing feels overwhelming, consider consulting a financial advisor. They can help create a personalized investment strategy.',
    ],
  },
];

const InvestorEducation = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="hero-gradient py-16">
        <div className="container-width">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Investor <span className="text-green-400">Education</span>
          </h1>
          <p className="text-navy-100/90 text-lg max-w-2xl">
            Learn the fundamentals of investing and build a strong financial foundation.
          </p>
        </div>
      </section>

      <div className="container-width py-12">
        <div className="space-y-12">
          {sections.map((section) => {
            const IconComponent = section.icon;
            return (
              <section key={section.id} className="card-elevated p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center">
                    <IconComponent className="h-6 w-6 text-secondary" />
                  </div>
                  <h2 className="text-2xl font-bold text-foreground">{section.title}</h2>
                </div>

                <div className="space-y-4">
                  {section.content.map((paragraph, idx) => (
                    <p key={idx} className="text-foreground text-base leading-relaxed">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </section>
            );
          })}
        </div>

        {/* Call to Action */}
        <section className="mt-16 card-elevated p-8 text-center bg-secondary/5">
          <h2 className="text-2xl font-bold text-foreground mb-4">Ready to Start Investing?</h2>
          <p className="text-foreground mb-6 max-w-2xl mx-auto">
            Explore our curated selection of investment schemes designed for different goals and risk profiles.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <a href="/schemes" className="btn-cta">
              Explore Schemes
            </a>
            <a href="/calculators" className="btn-secondary">
              Use Calculator
            </a>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default InvestorEducation;

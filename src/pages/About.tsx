import { Layout } from '@/components/layout/Layout';
import { Award, Users, Target, TrendingUp, Building, Shield, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const teamMembers = [
  {
    name: 'Vikram Mehta',
    role: 'Managing Director & CEO',
    experience: '30+ years in Asset Management',
    avatar: 'VM',
  },
  {
    name: 'Anita Sharma',
    role: 'Chief Investment Officer',
    experience: '25+ years in Fund Management',
    avatar: 'AS',
  },
  {
    name: 'Rajesh Kumar',
    role: 'Head of Equity',
    experience: '20+ years in Equity Research',
    avatar: 'RK',
  },
  {
    name: 'Priya Desai',
    role: 'Head of Fixed Income',
    experience: '18+ years in Debt Markets',
    avatar: 'PD',
  },
  {
    name: 'Suresh Iyer',
    role: 'Chief Risk Officer',
    experience: '22+ years in Risk Management',
    avatar: 'SI',
  },
  {
    name: 'Meera Joshi',
    role: 'Head of Operations',
    experience: '15+ years in Operations',
    avatar: 'MJ',
  },
];

const awards = [
  { year: '2024', title: 'Best Fund House - Equity', org: 'Value Research' },
  { year: '2024', title: 'Excellence in Investor Service', org: 'AMFI' },
  { year: '2023', title: 'Best Large Cap Fund', org: 'Morningstar' },
  { year: '2023', title: 'Most Trusted AMC', org: 'Economic Times' },
  { year: '2022', title: 'Best SIP Provider', org: 'Outlook Money' },
  { year: '2022', title: 'Innovation in Digital', org: 'NASSCOM' },
];

const milestones = [
  { year: '1999', event: 'Founded with a vision to democratize investing' },
  { year: '2005', event: 'Crossed ₹1,000 Cr AUM milestone' },
  { year: '2010', event: 'Launched digital investment platform' },
  { year: '2015', event: 'Reached 1 lakh investor families' },
  { year: '2020', event: 'Crossed ₹25,000 Cr AUM' },
  { year: '2024', event: '5 lakh+ happy investors, ₹45,000+ Cr AUM' },
];

const About = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="hero-gradient hero-pattern py-20 md:py-32">
        <div className="container-width">
          <div className="max-w-3xl text-white">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Building Wealth,
              <span className="block text-green-400">Building Trust</span>
            </h1>
            <p className="text-xl text-navy-100/90 leading-relaxed">
              For over 25 years, Next Invest has been helping millions of Indians achieve their 
              financial dreams through disciplined and transparent investing.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding bg-background">
        <div className="container-width">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="card-elevated p-8">
              <div className="w-14 h-14 rounded-xl bg-secondary/10 flex items-center justify-center mb-6">
                <Target className="h-7 w-7 text-secondary" />
              </div>
              <h2 className="text-2xl font-bold text-foreground mb-4">Our Mission</h2>
              <p className="text-muted-foreground leading-relaxed">
                To empower every Indian with access to professional investment management, 
                helping them build long-term wealth through disciplined, transparent, and 
                research-driven investment strategies.
              </p>
            </div>
            
            <div className="card-elevated p-8">
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                <TrendingUp className="h-7 w-7 text-primary" />
              </div>
              <h2 className="text-2xl font-bold text-foreground mb-4">Our Vision</h2>
              <p className="text-muted-foreground leading-relaxed">
                To be India's most trusted asset management company, recognized for our 
                commitment to investor success, innovation in financial products, and 
                excellence in customer service.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Company Profile */}
      <section className="section-padding bg-muted/50">
        <div className="container-width">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-foreground mb-6">
                25+ Years of <span className="text-gradient">Excellence</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Founded in 1999, Next Invest has grown from a small team of passionate 
                investors to one of India's leading asset management companies. Our journey 
                has been marked by a relentless focus on delivering value to our investors 
                through all market cycles.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Today, we manage over ₹45,000 crores across 50+ schemes, serving more than 
                5 lakh investor families. Our investment philosophy combines rigorous 
                research with disciplined risk management to deliver consistent, long-term 
                returns.
              </p>
              
              <div className="grid grid-cols-2 gap-6">
                {[
                  { icon: Building, value: 'SEBI Registered', label: 'AMC License' },
                  { icon: Shield, value: 'ISO 27001', label: 'Certified' },
                  { icon: Users, value: '500+', label: 'Employees' },
                  { icon: Award, value: '50+', label: 'Industry Awards' },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center">
                      <item.icon className="h-5 w-5 text-secondary" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">{item.value}</p>
                      <p className="text-xs text-muted-foreground">{item.label}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Timeline */}
            <div className="relative">
              <h3 className="text-2xl font-bold text-foreground mb-8">Our Journey</h3>
              <div className="space-y-6">
                {milestones.map((milestone, index) => (
                  <div key={milestone.year} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center text-secondary-foreground font-bold text-sm">
                        {milestone.year.slice(2)}
                      </div>
                      {index < milestones.length - 1 && (
                        <div className="w-0.5 h-full bg-border mt-2" />
                      )}
                    </div>
                    <div className="pb-6">
                      <p className="font-semibold text-foreground">{milestone.year}</p>
                      <p className="text-muted-foreground text-sm">{milestone.event}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section id="team" className="section-padding bg-background">
        <div className="container-width">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              Our <span className="text-gradient">Leadership Team</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Experienced professionals with decades of combined expertise in asset management
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {teamMembers.map((member) => (
              <div key={member.name} className="card-elevated p-6 text-center">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                  {member.avatar}
                </div>
                <h3 className="text-xl font-semibold text-foreground">{member.name}</h3>
                <p className="text-secondary font-medium text-sm mt-1">{member.role}</p>
                <p className="text-muted-foreground text-sm mt-2">{member.experience}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards */}
      <section className="section-padding bg-muted/50">
        <div className="container-width">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              Awards & <span className="text-gradient">Recognition</span>
            </h2>
            <p className="text-muted-foreground text-lg">
              Our commitment to excellence has been recognized by leading industry bodies
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {awards.map((award) => (
              <div key={award.title} className="card-elevated p-6 flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-yellow-100 flex items-center justify-center">
                  <Award className="h-6 w-6 text-yellow-600" />
                </div>
                <div>
                  <span className="text-sm text-secondary font-medium">{award.year}</span>
                  <h3 className="font-semibold text-foreground mt-1">{award.title}</h3>
                  <p className="text-sm text-muted-foreground">{award.org}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding hero-gradient">
        <div className="container-width text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Join Our Growing Family of Investors
          </h2>
          <p className="text-xl text-navy-100/90 max-w-2xl mx-auto mb-8">
            Experience the Next Invest difference with our award-winning investment solutions
          </p>
          <Link to="/schemes">
            <Button size="lg" className="btn-cta text-lg gap-2">
              Explore Our Funds
              <ChevronRight className="h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>
    </Layout>
  );
};

export default About;

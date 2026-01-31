import { Link } from 'react-router-dom';
import { ArrowRight, TrendingUp, Shield, Users, Award, ChevronRight, Star, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Layout } from '@/components/layout/Layout';

// Featured Funds Data
const featuredFunds = [
  {
    id: 1,
    name: 'Next Invest Bluechip Fund',
    category: 'Large Cap Equity',
    returns: { '1Y': 18.5, '3Y': 15.2, '5Y': 14.8 },
    risk: 'Moderate',
    rating: 5,
    aum: '₹12,500 Cr',
    minInvestment: '₹500',
  },
  {
    id: 2,
    name: 'Next Invest Growth Fund',
    category: 'Mid Cap Equity',
    returns: { '1Y': 24.3, '3Y': 19.8, '5Y': 17.2 },
    risk: 'High',
    rating: 5,
    aum: '₹8,200 Cr',
    minInvestment: '₹1,000',
  },
  {
    id: 3,
    name: 'Next Invest Balanced Fund',
    category: 'Hybrid',
    returns: { '1Y': 12.8, '3Y': 11.5, '5Y': 10.9 },
    risk: 'Low',
    rating: 4,
    aum: '₹15,800 Cr',
    minInvestment: '₹500',
  },
];

const stats = [
  { label: 'Assets Under Management', value: '₹45,000+', suffix: 'Cr' },
  { label: 'Happy Investors', value: '5,00,000+', suffix: '' },
  { label: 'Years of Excellence', value: '25+', suffix: '' },
  { label: 'Schemes Offered', value: '50+', suffix: '' },
];

const testimonials = [
  {
    name: 'Rajesh Sharma',
    role: 'Business Owner',
    content: 'Next Invest has been instrumental in growing my wealth over the past 8 years. Their SIP plans are perfect for disciplined investing.',
    avatar: 'RS',
  },
  {
    name: 'Priya Patel',
    role: 'IT Professional',
    content: 'The user-friendly platform and expert guidance make investing simple. I highly recommend their equity funds for long-term goals.',
    avatar: 'PP',
  },
  {
    name: 'Amit Verma',
    role: 'Doctor',
    content: 'Transparent, reliable, and consistent returns. Next Invest is my go-to for all mutual fund investments.',
    avatar: 'AV',
  },
];

const news = [
  {
    date: 'Jan 25, 2024',
    title: 'Next Invest launches new ESG-focused equity fund',
    excerpt: 'Committed to sustainable investing with our latest environment-conscious fund...',
  },
  {
    date: 'Jan 20, 2024',
    title: 'Q3 Results: Bluechip Fund outperforms benchmark by 3.2%',
    excerpt: 'Our flagship fund continues to deliver superior risk-adjusted returns...',
  },
  {
    date: 'Jan 15, 2024',
    title: 'Next Invest wins Best Fund House Award 2024',
    excerpt: 'Recognized for excellence in fund management and investor service...',
  },
];

const Index = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative hero-gradient hero-pattern min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-navy-900/95 via-navy-800/90 to-transparent" />
        
        <div className="container-width relative z-10 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-white space-y-8 animate-fade-in">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm text-sm">
                <Award className="h-4 w-4 text-green-400" />
                <span>Rated #1 AMC by Value Research</span>
              </div>
              
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
                Build Your 
                <span className="block text-green-400">Financial Future</span>
              </h1>
              
              <p className="text-xl text-navy-100/90 max-w-xl leading-relaxed">
                Join 5 lakh+ investors who trust Next Invest for wealth creation. 
                Start your investment journey with India's leading mutual fund company.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <Link to="/schemes">
                  <Button size="lg" className="btn-cta text-lg gap-2">
                    Start Investing
                    <ArrowRight className="h-5 w-5" />
                  </Button>
                </Link>
                <Link to="/calculators">
                  <Button
                    size="lg"
                    variant="outline"
                    className="text-lg gap-2 border-white/30 text-white bg-transparent hover:bg-white/10 hover:text-white"
                  >
                    <Play className="h-5 w-5" />
                    Calculate Returns
                  </Button>
                </Link>
              </div>
              
              <div className="flex items-center gap-8 pt-4">
                <div className="flex items-center gap-2">
                  <Shield className="h-5 w-5 text-green-400" />
                  <span className="text-sm text-navy-200">SEBI Registered</span>
                </div>
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-green-400" />
                  <span className="text-sm text-navy-200">25+ Years Trust</span>
                </div>
              </div>
            </div>
            
            {/* Hero Stats Cards */}
            <div className="hidden lg:grid grid-cols-2 gap-4">
              {stats.map((stat, index) => (
                <div 
                  key={stat.label}
                  className={`bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/10 animate-slide-up stagger-${index + 1}`}
                >
                  <div className="number-highlight mb-2">{stat.value}</div>
                  <p className="text-navy-200 text-sm">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        {/* Floating Elements */}
        <div className="absolute bottom-10 right-10 w-64 h-64 bg-green-500/20 rounded-full blur-3xl animate-float" />
        <div className="absolute top-20 right-1/4 w-32 h-32 bg-blue-500/20 rounded-full blur-2xl animate-float" style={{ animationDelay: '2s' }} />
      </section>

      {/* Mobile Stats */}
      <section className="lg:hidden bg-primary py-8">
        <div className="container-width">
          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl font-bold text-green-400">{stat.value}</div>
                <p className="text-xs text-primary-foreground/70">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Funds Section */}
      <section className="section-padding bg-background">
        <div className="container-width">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Top Performing <span className="text-gradient">Funds</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Explore our best-performing mutual funds with consistent returns and expert management
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredFunds.map((fund, index) => (
              <div 
                key={fund.id} 
                className={`fund-card animate-slide-up stagger-${index + 1}`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <span className="text-xs font-medium text-secondary bg-accent px-2 py-1 rounded-full">
                      {fund.category}
                    </span>
                    <h3 className="text-xl font-semibold mt-2 text-foreground">{fund.name}</h3>
                  </div>
                  <div className="flex gap-0.5">
                    {Array.from({ length: fund.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </div>
                
                <div className="grid grid-cols-3 gap-4 py-4 border-y border-border">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-secondary">{fund.returns['1Y']}%</p>
                    <p className="text-xs text-muted-foreground">1Y Returns</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-foreground">{fund.returns['3Y']}%</p>
                    <p className="text-xs text-muted-foreground">3Y Returns</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-foreground">{fund.returns['5Y']}%</p>
                    <p className="text-xs text-muted-foreground">5Y Returns</p>
                  </div>
                </div>
                
                <div className="flex items-center justify-between mt-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">Risk: </span>
                    <span className={`font-medium ${
                      fund.risk === 'Low' ? 'text-green-600' : 
                      fund.risk === 'Moderate' ? 'text-yellow-600' : 'text-red-500'
                    }`}>{fund.risk}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Min: </span>
                    <span className="font-medium text-foreground">{fund.minInvestment}</span>
                  </div>
                </div>
                
                <div className="flex gap-3 mt-6">
                  <Link to={`/schemes/${fund.id}`} className="flex-1">
                    <Button variant="outline" className="w-full">View Details</Button>
                  </Link>
                  <Link to="/schemes" className="flex-1">
                    <Button className="w-full bg-secondary hover:bg-secondary/90">Invest</Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-10">
            <Link to="/schemes">
              <Button variant="outline" size="lg" className="gap-2">
                View All Schemes
                <ChevronRight className="h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding bg-muted/50">
        <div className="container-width">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                Why Investors <span className="text-gradient">Choose Us</span>
              </h2>
              <p className="text-muted-foreground text-lg mb-8">
                With over 25 years of experience, we've helped millions of investors achieve their financial goals through disciplined investing.
              </p>
              
              <div className="space-y-6">
                {[
                  { icon: TrendingUp, title: 'Consistent Performance', desc: 'Our funds have consistently outperformed benchmarks over the long term' },
                  { icon: Shield, title: 'Secure & Transparent', desc: 'SEBI registered with complete transparency in all operations' },
                  { icon: Users, title: 'Expert Management', desc: 'Experienced fund managers with proven track records' },
                  { icon: Award, title: 'Award Winning', desc: 'Multiple accolades for fund performance and investor service' },
                ].map((item) => (
                  <div key={item.title} className="flex gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center">
                      <item.icon className="h-6 w-6 text-secondary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">{item.title}</h3>
                      <p className="text-muted-foreground text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="stat-card">
                    <div className="number-highlight">₹45,000+</div>
                    <p className="text-muted-foreground mt-2">Cr AUM</p>
                  </div>
                  <div className="stat-card">
                    <div className="number-highlight">98%</div>
                    <p className="text-muted-foreground mt-2">Customer Satisfaction</p>
                  </div>
                </div>
                <div className="space-y-4 pt-8">
                  <div className="stat-card">
                    <div className="number-highlight">5L+</div>
                    <p className="text-muted-foreground mt-2">Happy Investors</p>
                  </div>
                  <div className="stat-card">
                    <div className="number-highlight">50+</div>
                    <p className="text-muted-foreground mt-2">Mutual Fund Schemes</p>
                  </div>
                </div>
              </div>
              <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-secondary/20 rounded-full blur-3xl" />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding bg-background">
        <div className="container-width">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              What Our <span className="text-gradient">Investors Say</span>
            </h2>
            <p className="text-muted-foreground text-lg">
              Join thousands of satisfied investors who trust Next Invest
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div 
                key={testimonial.name} 
                className={`testimonial-card animate-slide-up stagger-${index + 1}`}
              >
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-foreground mb-6 leading-relaxed">"{testimonial.content}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-semibold">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* News Section */}
      <section className="section-padding bg-muted/50">
        <div className="container-width">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-12 gap-4">
            <div>
              <h2 className="text-4xl font-bold text-foreground mb-2">Latest News</h2>
              <p className="text-muted-foreground">Stay updated with market insights and company news</p>
            </div>
            <Link to="/insights">
              <Button variant="outline" className="gap-2">
                View All News
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {news.map((item, index) => (
              <article 
                key={item.title} 
                className={`card-elevated p-6 animate-slide-up stagger-${index + 1}`}
              >
                <span className="text-sm text-secondary font-medium">{item.date}</span>
                <h3 className="text-xl font-semibold text-foreground mt-2 mb-3 line-clamp-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm line-clamp-2">{item.excerpt}</p>
                <Link to="/insights" className="inline-flex items-center gap-1 text-secondary font-medium mt-4 hover:gap-2 transition-all">
                  Read More <ChevronRight className="h-4 w-4" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding hero-gradient">
        <div className="container-width text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Start Your Investment Journey?
          </h2>
          <p className="text-xl text-navy-100/90 max-w-2xl mx-auto mb-8">
            Open your account in minutes and start building wealth with SIP as low as ₹500
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/schemes">
              <Button size="lg" className="btn-cta text-lg gap-2">
                Start Investing Now
                <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
            <Link to="/contact">
              <Button 
                size="lg" 
                variant="outline" 
                className="text-lg border-white/30 text-white hover:bg-white/10 hover:text-white"
              >
                Talk to an Expert
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;

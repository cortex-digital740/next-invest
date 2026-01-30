import { Layout } from '@/components/layout/Layout';
import { Calendar, ArrowRight, TrendingUp, BarChart3, Newspaper } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Link } from 'react-router-dom';

const marketUpdates = [
  {
    id: 1,
    date: 'Jan 28, 2024',
    title: 'Markets hit all-time high as FII inflows surge',
    excerpt: 'Nifty 50 crosses 22,000 mark for the first time, led by banking and IT sectors...',
    category: 'Market Update',
    readTime: '3 min',
  },
  {
    id: 2,
    date: 'Jan 25, 2024',
    title: 'RBI keeps repo rate unchanged at 6.5%',
    excerpt: 'The Monetary Policy Committee maintains status quo, signaling continued focus on inflation control...',
    category: 'Economy',
    readTime: '4 min',
  },
  {
    id: 3,
    date: 'Jan 22, 2024',
    title: 'Budget 2024: Key expectations for mutual fund investors',
    excerpt: 'What investors should watch out for in the upcoming Union Budget...',
    category: 'Analysis',
    readTime: '5 min',
  },
];

const pressReleases = [
  {
    id: 1,
    date: 'Jan 26, 2024',
    title: 'Next Invest launches new ESG-focused equity fund',
    excerpt: 'Committed to sustainable investing with our latest environment-conscious fund offering...',
  },
  {
    id: 2,
    date: 'Jan 20, 2024',
    title: 'Next Invest AUM crosses ₹45,000 Crore milestone',
    excerpt: 'A testament to investor trust and our commitment to wealth creation...',
  },
  {
    id: 3,
    date: 'Jan 15, 2024',
    title: 'Next Invest wins Best Fund House Award 2024',
    excerpt: 'Recognized for excellence in fund management and investor service by Value Research...',
  },
];

const blogs = [
  {
    id: 1,
    date: 'Jan 27, 2024',
    title: 'The Power of Compounding: Why starting early matters',
    excerpt: 'Understanding how time and consistent investing can multiply your wealth exponentially...',
    author: 'Vikram Mehta',
    readTime: '6 min',
  },
  {
    id: 2,
    date: 'Jan 23, 2024',
    title: 'SIP vs Lumpsum: Which is right for you?',
    excerpt: 'A comprehensive comparison to help you choose the best investment approach...',
    author: 'Anita Sharma',
    readTime: '5 min',
  },
  {
    id: 3,
    date: 'Jan 19, 2024',
    title: 'Understanding market volatility: A guide for new investors',
    excerpt: 'How to stay calm and make rational decisions during market fluctuations...',
    author: 'Rajesh Kumar',
    readTime: '7 min',
  },
  {
    id: 4,
    date: 'Jan 14, 2024',
    title: 'Tax planning with ELSS: Maximize your 80C benefits',
    excerpt: 'How Equity Linked Savings Schemes offer dual benefits of tax savings and wealth creation...',
    author: 'Priya Desai',
    readTime: '4 min',
  },
];

const Insights = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="hero-gradient py-16">
        <div className="container-width">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            News & <span className="text-green-400">Insights</span>
          </h1>
          <p className="text-navy-100/90 text-lg max-w-2xl">
            Stay informed with the latest market updates, investment insights, and company news
          </p>
        </div>
      </section>

      <div className="container-width py-12">
        <Tabs defaultValue="all" className="w-full">
          <TabsList className="mb-8">
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="market">Market Updates</TabsTrigger>
            <TabsTrigger value="press">Press Releases</TabsTrigger>
            <TabsTrigger value="blog">Blog</TabsTrigger>
          </TabsList>

          {/* All Content */}
          <TabsContent value="all">
            {/* Featured Article */}
            <article className="card-elevated p-8 mb-12">
              <div className="grid lg:grid-cols-2 gap-8 items-center">
                <div className="bg-gradient-to-br from-primary to-secondary rounded-xl h-64 flex items-center justify-center">
                  <TrendingUp className="h-24 w-24 text-white/50" />
                </div>
                <div>
                  <Badge className="mb-4 bg-secondary/10 text-secondary">Featured</Badge>
                  <h2 className="text-3xl font-bold text-foreground mb-4">
                    2024 Investment Outlook: Opportunities and Strategies
                  </h2>
                  <p className="text-muted-foreground mb-6">
                    Our CIO Anita Sharma shares her perspective on the market outlook for 2024 and key investment 
                    themes to watch. From sectoral opportunities to global trends, get insights to shape your portfolio.
                  </p>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      Jan 28, 2024
                    </span>
                    <span>10 min read</span>
                  </div>
                  <Button className="gap-2">
                    Read Full Article
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </article>

            {/* Content Grid */}
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Market Updates Column */}
              <div>
                <div className="flex items-center gap-2 mb-6">
                  <BarChart3 className="h-5 w-5 text-secondary" />
                  <h2 className="text-xl font-bold text-foreground">Market Updates</h2>
                </div>
                <div className="space-y-4">
                  {marketUpdates.map((item) => (
                    <article key={item.id} className="card-elevated p-5">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant="outline" className="text-xs">{item.category}</Badge>
                        <span className="text-xs text-muted-foreground">{item.date}</span>
                      </div>
                      <h3 className="font-semibold text-foreground mb-2 line-clamp-2">{item.title}</h3>
                      <p className="text-sm text-muted-foreground line-clamp-2">{item.excerpt}</p>
                      <Link to="#" className="inline-flex items-center gap-1 text-secondary text-sm font-medium mt-3 hover:gap-2 transition-all">
                        Read More <ArrowRight className="h-3 w-3" />
                      </Link>
                    </article>
                  ))}
                </div>
              </div>

              {/* Press Releases Column */}
              <div>
                <div className="flex items-center gap-2 mb-6">
                  <Newspaper className="h-5 w-5 text-primary" />
                  <h2 className="text-xl font-bold text-foreground">Press Releases</h2>
                </div>
                <div className="space-y-4">
                  {pressReleases.map((item) => (
                    <article key={item.id} className="card-elevated p-5">
                      <span className="text-xs text-muted-foreground">{item.date}</span>
                      <h3 className="font-semibold text-foreground mt-2 mb-2 line-clamp-2">{item.title}</h3>
                      <p className="text-sm text-muted-foreground line-clamp-2">{item.excerpt}</p>
                      <Link to="#" className="inline-flex items-center gap-1 text-secondary text-sm font-medium mt-3 hover:gap-2 transition-all">
                        Read More <ArrowRight className="h-3 w-3" />
                      </Link>
                    </article>
                  ))}
                </div>
              </div>

              {/* Blog Column */}
              <div>
                <div className="flex items-center gap-2 mb-6">
                  <TrendingUp className="h-5 w-5 text-green-600" />
                  <h2 className="text-xl font-bold text-foreground">Blog</h2>
                </div>
                <div className="space-y-4">
                  {blogs.slice(0, 3).map((item) => (
                    <article key={item.id} className="card-elevated p-5">
                      <span className="text-xs text-muted-foreground">{item.date}</span>
                      <h3 className="font-semibold text-foreground mt-2 mb-2 line-clamp-2">{item.title}</h3>
                      <p className="text-sm text-muted-foreground line-clamp-2">{item.excerpt}</p>
                      <div className="flex items-center justify-between mt-3">
                        <span className="text-xs text-muted-foreground">By {item.author}</span>
                        <Link to="#" className="inline-flex items-center gap-1 text-secondary text-sm font-medium hover:gap-2 transition-all">
                          Read <ArrowRight className="h-3 w-3" />
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Market Updates Tab */}
          <TabsContent value="market">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {marketUpdates.map((item) => (
                <article key={item.id} className="card-elevated p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <Badge variant="outline">{item.category}</Badge>
                    <span className="text-sm text-muted-foreground">{item.readTime}</span>
                  </div>
                  <span className="text-sm text-muted-foreground">{item.date}</span>
                  <h3 className="text-xl font-semibold text-foreground mt-2 mb-3">{item.title}</h3>
                  <p className="text-muted-foreground mb-4">{item.excerpt}</p>
                  <Link to="#" className="inline-flex items-center gap-1 text-secondary font-medium hover:gap-2 transition-all">
                    Read Full Article <ArrowRight className="h-4 w-4" />
                  </Link>
                </article>
              ))}
            </div>
          </TabsContent>

          {/* Press Releases Tab */}
          <TabsContent value="press">
            <div className="space-y-6">
              {pressReleases.map((item) => (
                <article key={item.id} className="card-elevated p-6 flex flex-col md:flex-row md:items-center gap-4">
                  <div className="md:w-32 text-sm text-muted-foreground">{item.date}</div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-foreground mb-2">{item.title}</h3>
                    <p className="text-muted-foreground">{item.excerpt}</p>
                  </div>
                  <Link to="#">
                    <Button variant="outline" size="sm" className="gap-1">
                      Read <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                </article>
              ))}
            </div>
          </TabsContent>

          {/* Blog Tab */}
          <TabsContent value="blog">
            <div className="grid md:grid-cols-2 gap-6">
              {blogs.map((item) => (
                <article key={item.id} className="card-elevated p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm text-muted-foreground">{item.date}</span>
                    <span className="text-sm text-muted-foreground">{item.readTime}</span>
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">{item.title}</h3>
                  <p className="text-muted-foreground mb-4">{item.excerpt}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-foreground">By {item.author}</span>
                    <Link to="#" className="inline-flex items-center gap-1 text-secondary font-medium hover:gap-2 transition-all">
                      Read More <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* Newsletter CTA */}
        <section className="mt-16 p-8 rounded-2xl hero-gradient text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Never Miss an Update</h2>
          <p className="text-navy-100/90 mb-6 max-w-xl mx-auto">
            Subscribe to our newsletter for weekly market insights, investment tips, and exclusive content
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-white/30"
            />
            <Button className="btn-cta">Subscribe</Button>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default Insights;

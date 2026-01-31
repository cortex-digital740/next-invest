import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Youtube, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import logo from '@/assets/logo.png';

const footerLinks = {
  company: [
    { name: 'About Us', path: '/about' },
    { name: 'Our Team', path: '/about#team' },
    { name: 'Careers', path: '/careers' },
    { name: 'Press', path: '/insights' },
  ],
  products: [
    { name: 'All Schemes', path: '/schemes' },
    { name: 'Equity Funds', path: '/schemes?category=equity' },
    { name: 'Debt Funds', path: '/schemes?category=debt' },
    { name: 'SIP Plans', path: '/calculators' },
  ],
  resources: [
    { name: 'Calculators', path: '/calculators' },
    { name: 'Market Insights', path: '/insights' },
    { name: 'FAQs', path: '/education' },
    { name: 'Investor Education', path: '/education' },
  ],
  legal: [
    { name: 'Privacy Policy', path: '/legal/privacy' },
    { name: 'Terms of Service', path: '/legal/terms' },
    { name: 'Disclaimer', path: '/legal/disclaimer' },
    { name: 'Regulatory Filings', path: '/legal/regulatory' },
  ],
};

export const Footer = () => {
  return (
    <footer className="bg-navy-900 text-navy-100">
      {/* Newsletter Section */}
      <div className="border-b border-navy-700">
        <div className="container-width py-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl font-semibold text-white mb-2">Stay Updated</h3>
              <p className="text-navy-200">Get market insights and investment tips delivered to your inbox</p>
            </div>
            <div className="flex w-full md:w-auto gap-3">
              <Input
                type="email"
                placeholder="Enter your email"
                className="bg-navy-800 border-navy-600 text-white placeholder:text-navy-400 min-w-[280px]"
              />
              <Button className="bg-secondary hover:bg-secondary/90 text-secondary-foreground gap-2">
                Subscribe
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="container-width py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <img src={logo} alt="Next Invest" className="h-14 w-auto mb-6 brightness-0 invert" />
            <p className="text-navy-200 mb-6 leading-relaxed">
              Building wealth through disciplined investing. Trusted by over 500,000 investors across the United States.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 rounded-full bg-navy-800 hover:bg-navy-700 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="p-2 rounded-full bg-navy-800 hover:bg-navy-700 transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="p-2 rounded-full bg-navy-800 hover:bg-navy-700 transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="#" className="p-2 rounded-full bg-navy-800 hover:bg-navy-700 transition-colors">
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Links Columns */}
          <div>
            <h4 className="text-white font-semibold mb-4">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className="text-navy-200 hover:text-white transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Products</h4>
            <ul className="space-y-3">
              {footerLinks.products.map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className="text-navy-200 hover:text-white transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Resources</h4>
            <ul className="space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className="text-navy-200 hover:text-white transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-secondary mt-0.5" />
                <span className="text-navy-200">1800-123-4567</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-secondary mt-0.5" />
                <span className="text-navy-200">support@nextinvest.com</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-secondary mt-0.5" />
                <span className="text-navy-200">New York, NY, USA</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-navy-700">
        <div className="container-width py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-navy-300">
            <p>© 2024 Next Invest. All rights reserved. | SEC Registration No: 123-45-6789</p>
            <div className="flex gap-6">
              {footerLinks.legal.map((link) => (
                <Link key={link.name} to={link.path} className="hover:text-white transition-colors">
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="bg-navy-800/50">
        <div className="container-width py-4">
          <p className="text-xs text-navy-400 text-center">
            Investment products are subject to market risks. Please read all product related documents carefully before investing.
            Past performance is not indicative of future returns. This website is for informational purposes only.
          </p>
        </div>
      </div>
    </footer>
  );
};

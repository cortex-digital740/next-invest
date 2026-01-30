import { useState } from 'react';
import { Layout } from '@/components/layout/Layout';
import { Phone, Mail, MapPin, Clock, Send, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';

const offices = [
  {
    city: 'Mumbai (Head Office)',
    address: 'Next Invest Tower, Bandra Kurla Complex, Mumbai - 400051',
    phone: '+91 22 1234 5678',
    email: 'mumbai@nextinvest.com',
  },
  {
    city: 'Delhi',
    address: '123 Financial District, Connaught Place, New Delhi - 110001',
    phone: '+91 11 2345 6789',
    email: 'delhi@nextinvest.com',
  },
  {
    city: 'Bangalore',
    address: '456 Tech Park, Whitefield, Bangalore - 560066',
    phone: '+91 80 3456 7890',
    email: 'bangalore@nextinvest.com',
  },
  {
    city: 'Chennai',
    address: '789 Business Center, Anna Nagar, Chennai - 600040',
    phone: '+91 44 4567 8901',
    email: 'chennai@nextinvest.com',
  },
];

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    toast({
      title: "Message Sent!",
      description: "We'll get back to you within 24 hours.",
    });
    
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    setIsSubmitting(false);
  };

  return (
    <Layout>
      {/* Hero */}
      <section className="hero-gradient py-16">
        <div className="container-width">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Get in <span className="text-green-400">Touch</span>
          </h1>
          <p className="text-navy-100/90 text-lg max-w-2xl">
            Have questions about investing? Our team is here to help you on your wealth-building journey.
          </p>
        </div>
      </section>

      <div className="container-width py-12">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="card-elevated p-8">
              <h2 className="text-2xl font-bold text-foreground mb-6">Send us a Message</h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="John Doe"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="john@example.com"
                      required
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="subject">Subject *</Label>
                    <Select
                      value={formData.subject}
                      onValueChange={(value) => setFormData({ ...formData, subject: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select a topic" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="investment">Investment Query</SelectItem>
                        <SelectItem value="account">Account Related</SelectItem>
                        <SelectItem value="technical">Technical Support</SelectItem>
                        <SelectItem value="complaint">Complaint</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Message *</Label>
                  <Textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="How can we help you?"
                    rows={5}
                    required
                  />
                </div>

                <Button 
                  type="submit" 
                  className="btn-cta gap-2"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                  <Send className="h-4 w-4" />
                </Button>
              </form>
            </div>
          </div>

          {/* Contact Info Sidebar */}
          <div className="space-y-6">
            {/* Quick Contact */}
            <div className="card-elevated p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Quick Contact</h3>
              
              <div className="space-y-4">
                <a href="tel:18001234567" className="flex items-center gap-3 text-foreground hover:text-secondary transition-colors">
                  <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center">
                    <Phone className="h-5 w-5 text-secondary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Toll Free</p>
                    <p className="font-medium">1800-123-4567</p>
                  </div>
                </a>
                
                <a href="mailto:support@nextinvest.com" className="flex items-center gap-3 text-foreground hover:text-secondary transition-colors">
                  <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center">
                    <Mail className="h-5 w-5 text-secondary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Email Us</p>
                    <p className="font-medium">support@nextinvest.com</p>
                  </div>
                </a>
                
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center">
                    <Clock className="h-5 w-5 text-secondary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Working Hours</p>
                    <p className="font-medium">Mon-Sat: 9AM - 6PM</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center">
                    <MessageCircle className="h-5 w-5 text-secondary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Live Chat</p>
                    <p className="font-medium">Available 24/7</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Investor Grievance */}
            <div className="card-elevated p-6 bg-accent/50">
              <h3 className="text-lg font-semibold text-foreground mb-2">Investor Grievance</h3>
              <p className="text-sm text-muted-foreground mb-4">
                For any complaints or grievances, please contact our dedicated investor grievance cell.
              </p>
              <p className="text-sm">
                <strong>Email:</strong> grievance@nextinvest.com<br />
                <strong>SEBI SCORES:</strong> scores.gov.in
              </p>
            </div>
          </div>
        </div>

        {/* Office Locations */}
        <section className="mt-16">
          <h2 className="text-3xl font-bold text-foreground mb-8 text-center">Our Offices</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {offices.map((office) => (
              <div key={office.city} className="card-elevated p-6">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <MapPin className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{office.city}</h3>
                <p className="text-sm text-muted-foreground mb-4">{office.address}</p>
                <div className="space-y-1 text-sm">
                  <p className="text-foreground">{office.phone}</p>
                  <p className="text-secondary">{office.email}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Map Placeholder */}
        <section className="mt-16">
          <div className="rounded-xl overflow-hidden h-96 bg-muted flex items-center justify-center">
            <div className="text-center">
              <MapPin className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">Interactive map would be displayed here</p>
              <p className="text-sm text-muted-foreground">Integration with Google Maps or similar service</p>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default Contact;

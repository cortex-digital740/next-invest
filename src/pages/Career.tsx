import { useState } from 'react';
import { Layout } from '@/components/layout/Layout';
import { Briefcase, Plus } from 'lucide-react';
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

const positions = [
  {
    id: 1,
    title: 'Senior Investment Advisor',
    department: 'Investment Services',
    experience: '3-5 years',
    location: 'Mumbai',
  },
  {
    id: 2,
    title: 'Financial Analyst',
    department: 'Research',
    experience: '1-3 years',
    location: 'Bangalore',
  },
  {
    id: 3,
    title: 'Customer Success Manager',
    department: 'Operations',
    experience: '2-4 years',
    location: 'Delhi',
  },
  {
    id: 4,
    title: 'Full Stack Developer',
    department: 'Technology',
    experience: '2-5 years',
    location: 'Bangalore',
  },
  {
    id: 5,
    title: 'Content Writer',
    department: 'Marketing',
    experience: '1-3 years',
    location: 'Remote',
  },
  {
    id: 6,
    title: 'Compliance Officer',
    department: 'Compliance',
    experience: '4-7 years',
    location: 'Mumbai',
  },
];

const Career = () => {
  const { toast } = useToast();
  const [selectedPosition, setSelectedPosition] = useState<typeof positions[0] | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    position: '',
    resumeUrl: '',
    coverLetter: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000));

    toast({
      title: "Application Submitted!",
      description: "We'll review your application and get back to you soon.",
    });

    setFormData({ name: '', email: '', phone: '', position: '', resumeUrl: '', coverLetter: '' });
    setSelectedPosition(null);
    setIsSubmitting(false);
  };

  return (
    <Layout>
      {/* Hero */}
      <section className="hero-gradient py-16">
        <div className="container-width">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Join Our <span className="text-green-400">Team</span>
          </h1>
          <p className="text-navy-100/90 text-lg max-w-2xl">
            Build a rewarding career in wealth management and investment advisory.
          </p>
        </div>
      </section>

      <div className="container-width py-12">
        {/* Why Work With Us */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-foreground mb-6">Why Work With Us</h2>
          <div className="card-elevated p-8">
            <p className="text-foreground text-lg leading-relaxed">
              At Next Invest, we believe in creating an environment where talent thrives and innovation flourishes. 
              With over 25 years of excellence in the financial services industry, we offer competitive compensation, 
              professional development opportunities, and a collaborative culture focused on delivering exceptional 
              value to our investors. Join us and be part of a team dedicated to building India's financial future.
            </p>
          </div>
        </section>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Positions List */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-foreground mb-6">Open Positions</h2>
            <div className="space-y-3">
              {positions.map((position) => (
                <div
                  key={position.id}
                  className={`card-elevated p-6 cursor-pointer ${
                    selectedPosition?.id === position.id ? 'border-primary border-2' : ''
                  }`}
                  onClick={() => setSelectedPosition(position)}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Briefcase className="h-5 w-5 text-secondary" />
                        <h3 className="text-lg font-semibold text-foreground">{position.title}</h3>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{position.department}</p>
                      <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
                        <span>{position.experience}</span>
                        <span>•</span>
                        <span>{position.location}</span>
                      </div>
                    </div>
                    <Plus className="h-5 w-5 text-secondary" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Application Form */}
          <div>
            {selectedPosition ? (
              <div className="card-elevated p-8">
                <h3 className="text-lg font-semibold text-foreground mb-6">Apply for {selectedPosition.title}</h3>

                <form onSubmit={handleSubmit} className="space-y-4">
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

                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number *</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="resumeUrl">Resume Link *</Label>
                    <Input
                      id="resumeUrl"
                      type="url"
                      value={formData.resumeUrl}
                      onChange={(e) => setFormData({ ...formData, resumeUrl: e.target.value })}
                      placeholder="https://drive.google.com/..."
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="coverLetter">Cover Letter</Label>
                    <Textarea
                      id="coverLetter"
                      value={formData.coverLetter}
                      onChange={(e) => setFormData({ ...formData, coverLetter: e.target.value })}
                      placeholder="Tell us why you're a great fit..."
                      rows={4}
                    />
                  </div>

                  <Button
                    type="submit"
                    className="btn-cta w-full"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Submitting...' : 'Submit Application'}
                  </Button>
                </form>
              </div>
            ) : (
              <div className="card-elevated p-8 text-center">
                <Briefcase className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">Select a position to apply</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Career;

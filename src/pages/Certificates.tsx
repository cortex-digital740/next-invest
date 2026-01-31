import { Layout } from '@/components/layout/Layout';
import { FileText, CheckCircle, Award, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Certificates = () => {
  const certificates = [
    {
      id: 1,
      icon: FileText,
      title: 'Company Registration',
      description: 'Official business registration and incorporation documents',
      details: [
        'Certificate of Incorporation',
        'Business License',
        'Tax Identification Number (TIN)',
        'Registration Date: January 15, 2024',
      ],
      status: 'Verified',
    },
    {
      id: 2,
      icon: Award,
      title: 'Government Approval',
      description: 'Regulatory approvals and certifications from government agencies',
      details: [
        'Securities Commission Registration',
        'Financial Services Authority License',
        'Anti-Money Laundering (AML) Compliance',
        'Know Your Customer (KYC) Approved',
        'Approval Date: February 28, 2024',
      ],
      status: 'Verified',
    },
    {
      id: 3,
      icon: Shield,
      title: 'Compliance Statement',
      description: 'Compliance with international and local standards',
      details: [
        'ISO 27001 - Information Security Management',
        'ISO 9001 - Quality Management System',
        'SOC 2 Type II - Security and Availability',
        'GDPR Compliant',
        'Data Protection Act Compliant',
        'Certification Date: March 10, 2024',
      ],
      status: 'Verified',
    },
  ];

  const legalDocuments = [
    { name: 'Terms of Service', date: '2024-01-15', size: '245 KB', link: '/legal/terms' },
    { name: 'Privacy Policy', date: '2024-01-15', size: '189 KB', link: '/legal/privacy' },
    { name: 'Disclaimer', date: '2024-02-01', size: '156 KB', link: '/legal/disclaimer' },
    { name: 'Risk Disclosure', date: '2024-02-15', size: '312 KB', link: '/legal/regulatory' },
  ];

  return (
    <Layout>
      {/* Hero */}
      <section className="hero-gradient py-16">
        <div className="container-width">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Legal <span className="text-green-400">Certificates</span>
          </h1>
          <p className="text-navy-100/90 text-lg max-w-2xl">
            Our company certifications, approvals, and compliance documentation
          </p>
        </div>
      </section>

      <div className="container-width py-12">
        {/* Certificate Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {certificates.map((cert) => {
            const Icon = cert.icon;
            return (
              <div key={cert.id} className="card-elevated p-8">
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center flex-shrink-0">
                    <Icon className="h-6 w-6 text-secondary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-foreground">{cert.title}</h3>
                    <div className="flex items-center gap-2 mt-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span className="text-xs font-semibold text-green-600">{cert.status}</span>
                    </div>
                  </div>
                </div>
                
                <p className="text-sm text-muted-foreground mb-4">{cert.description}</p>
                
                <div className="space-y-2 border-t border-border pt-4">
                  {cert.details.map((detail, idx) => (
                    <div key={idx} className="flex items-start gap-2">
                      <span className="text-secondary text-lg leading-none mt-0.5">•</span>
                      <span className="text-sm text-foreground">{detail}</span>
                    </div>
                  ))}
                </div>

                <Button variant="outline" className="w-full mt-6">
                  View Certificate
                </Button>
              </div>
            );
          })}
        </div>

        {/* Trust Section */}
        <section className="card-elevated p-8 mb-16 bg-secondary/5">
          <h2 className="text-2xl font-bold text-foreground mb-4">Why You Can Trust Us</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-semibold text-foreground mb-3">Regulatory Compliance</h3>
              <p className="text-foreground text-base leading-relaxed">
                We operate under strict regulatory frameworks and maintain all necessary licenses and approvals from government authorities. Our compliance team ensures we adhere to all local and international standards.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-3">Security & Privacy</h3>
              <p className="text-foreground text-base leading-relaxed">
                Your data and investments are protected using industry-leading encryption and security protocols. We maintain ISO 27001 certification and comply with international data protection regulations.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-3">Regular Audits</h3>
              <p className="text-foreground text-base leading-relaxed">
                We undergo regular independent audits and compliance checks to ensure we maintain the highest standards of service quality, security, and regulatory adherence.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-3">Transparent Operations</h3>
              <p className="text-foreground text-base leading-relaxed">
                We maintain complete transparency in our operations and are committed to providing clear information about our services, fees, and any risks involved in investing.
              </p>
            </div>
          </div>
        </section>

        {/* Legal Documents */}
        <section className="card-elevated p-8">
          <h2 className="text-2xl font-bold text-foreground mb-6">Legal Documents</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Document</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Date</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Size</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Action</th>
                </tr>
              </thead>
              <tbody>
                {legalDocuments.map((doc) => (
                  <tr key={doc.name} className="border-b border-border last:border-0 hover:bg-muted/50">
                    <td className="py-4 px-4 text-foreground font-medium flex items-center gap-2">
                      <FileText className="h-4 w-4 text-secondary" />
                      {doc.name}
                    </td>
                    <td className="py-4 px-4 text-muted-foreground">{doc.date}</td>
                    <td className="py-4 px-4 text-muted-foreground">{doc.size}</td>
                    <td className="py-4 px-4">
                      <a href={doc.link} className="text-secondary hover:underline text-sm font-medium">
                        View
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Contact for Verification */}
        <div className="card-elevated p-8 mt-12 text-center bg-secondary/5">
          <h2 className="text-2xl font-bold text-foreground mb-4">Need to Verify Our Credentials?</h2>
          <p className="text-foreground mb-6 max-w-2xl mx-auto">
            All our certificates and licenses are registered with government authorities and can be independently verified. 
            Contact us if you need additional documentation or have questions about our compliance status.
          </p>
          <a href="/contact" className="btn-cta">
            Contact Us for Verification
          </a>
        </div>
      </div>
    </Layout>
  );
};

export default Certificates;

import { Layout } from '@/components/layout/Layout';
import { Link, useLocation } from 'react-router-dom';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const Legal = () => {
  const location = useLocation();
  const tab = location.pathname.split('/').pop() || 'terms';

  return (
    <Layout>
      {/* Hero */}
      <section className="hero-gradient py-16">
        <div className="container-width">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Legal & <span className="text-green-400">Compliance</span>
          </h1>
          <p className="text-navy-100/90 text-lg max-w-2xl">
            Important legal information and regulatory disclosures
          </p>
        </div>
      </section>

      <div className="container-width py-12">
        <Tabs defaultValue={tab} className="w-full">
          <TabsList className="mb-8 flex-wrap h-auto gap-2">
            <TabsTrigger value="terms" asChild>
              <Link to="/legal/terms">Terms of Service</Link>
            </TabsTrigger>
            <TabsTrigger value="privacy" asChild>
              <Link to="/legal/privacy">Privacy Policy</Link>
            </TabsTrigger>
            <TabsTrigger value="disclaimer" asChild>
              <Link to="/legal/disclaimer">Disclaimer</Link>
            </TabsTrigger>
            <TabsTrigger value="regulatory" asChild>
              <Link to="/legal/regulatory">Regulatory Filings</Link>
            </TabsTrigger>
          </TabsList>

          {/* Terms of Service */}
          <TabsContent value="terms">
            <div className="card-elevated p-8 prose prose-slate max-w-none">
              <h2 className="text-2xl font-bold text-foreground mb-6">Terms of Service</h2>
              <p className="text-muted-foreground mb-4">Last updated: January 1, 2024</p>
              
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="item-1">
                  <AccordionTrigger>1. Acceptance of Terms</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    By accessing and using the Next Invest website and services, you accept and agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services. We reserve the right to modify these terms at any time, and such modifications will be effective immediately upon posting.
                  </AccordionContent>
                </AccordionItem>
                
                <AccordionItem value="item-2">
                  <AccordionTrigger>2. Services Description</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    Next Invest provides mutual fund investment services, portfolio management, and related financial services. All investments are subject to market risks, and past performance does not guarantee future results. Our services are intended for Indian residents who are of legal age to enter into investment contracts.
                  </AccordionContent>
                </AccordionItem>
                
                <AccordionItem value="item-3">
                  <AccordionTrigger>3. User Responsibilities</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    Users must provide accurate and complete information during registration. You are responsible for maintaining the confidentiality of your account credentials and for all activities under your account. Users must not use the platform for any unlawful purposes or in violation of any applicable regulations.
                  </AccordionContent>
                </AccordionItem>
                
                <AccordionItem value="item-4">
                  <AccordionTrigger>4. Investment Risks</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    Mutual fund investments are subject to market risks. Please read all scheme-related documents carefully before investing. The NAV of units may go up or down depending on market conditions. There is no assurance that the fund objectives will be achieved.
                  </AccordionContent>
                </AccordionItem>
                
                <AccordionItem value="item-5">
                  <AccordionTrigger>5. Limitation of Liability</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    Next Invest shall not be liable for any direct, indirect, incidental, special, or consequential damages arising from the use of our services or any investment decisions made based on information provided. Our liability is limited to the extent permitted by applicable law.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </TabsContent>

          {/* Privacy Policy */}
          <TabsContent value="privacy">
            <div className="card-elevated p-8">
              <h2 className="text-2xl font-bold text-foreground mb-6">Privacy Policy</h2>
              <p className="text-muted-foreground mb-6">Last updated: January 1, 2024</p>
              
              <div className="space-y-6 text-muted-foreground">
                <section>
                  <h3 className="text-lg font-semibold text-foreground mb-3">Information We Collect</h3>
                  <p>We collect personal information that you provide directly, including name, email, phone number, PAN, address, and bank details. We also collect information automatically through cookies and analytics.</p>
                </section>
                
                <section>
                  <h3 className="text-lg font-semibold text-foreground mb-3">How We Use Your Information</h3>
                  <ul className="list-disc list-inside space-y-2">
                    <li>To process your investment transactions</li>
                    <li>To comply with KYC and regulatory requirements</li>
                    <li>To send transaction confirmations and account statements</li>
                    <li>To improve our services and user experience</li>
                    <li>To send marketing communications (with your consent)</li>
                  </ul>
                </section>
                
                <section>
                  <h3 className="text-lg font-semibold text-foreground mb-3">Data Security</h3>
                  <p>We implement industry-standard security measures to protect your data, including SSL encryption, secure servers, and regular security audits. Access to personal data is restricted to authorized personnel only.</p>
                </section>
                
                <section>
                  <h3 className="text-lg font-semibold text-foreground mb-3">Your Rights</h3>
                  <p>You have the right to access, correct, or delete your personal information. To exercise these rights, please contact our Data Protection Officer at privacy@nextinvest.com.</p>
                </section>
              </div>
            </div>
          </TabsContent>

          {/* Disclaimer */}
          <TabsContent value="disclaimer">
            <div className="card-elevated p-8">
              <h2 className="text-2xl font-bold text-foreground mb-6">Disclaimer</h2>
              
              <div className="space-y-6 text-muted-foreground">
                <div className="p-4 bg-destructive/10 rounded-lg border border-destructive/20">
                  <p className="font-semibold text-destructive">
                    MUTUAL FUND INVESTMENTS ARE SUBJECT TO MARKET RISKS. READ ALL SCHEME RELATED DOCUMENTS CAREFULLY.
                  </p>
                </div>
                
                <section>
                  <h3 className="text-lg font-semibold text-foreground mb-3">Investment Disclaimer</h3>
                  <p>The information provided on this website is for general informational purposes only and should not be construed as investment advice. Past performance is not indicative of future results. The value of investments and income from them can go down as well as up.</p>
                </section>
                
                <section>
                  <h3 className="text-lg font-semibold text-foreground mb-3">No Guarantee of Returns</h3>
                  <p>There is no assurance or guarantee that the objectives of any scheme will be achieved. Returns shown are for illustrative purposes only and actual returns may vary. Tax benefits are subject to changes in tax laws.</p>
                </section>
                
                <section>
                  <h3 className="text-lg font-semibold text-foreground mb-3">Third-Party Content</h3>
                  <p>Any third-party content, including ratings and rankings, is provided for informational purposes only. We do not endorse or guarantee the accuracy of such content.</p>
                </section>
                
                <section>
                  <h3 className="text-lg font-semibold text-foreground mb-3">Regulatory Information</h3>
                  <p>Next Invest Asset Management Company Ltd. is registered with SEBI as an Asset Management Company. SEBI Registration No: INZ000123456. CIN: U65100MH1999PLC123456.</p>
                </section>
              </div>
            </div>
          </TabsContent>

          {/* Regulatory Filings */}
          <TabsContent value="regulatory">
            <div className="card-elevated p-8">
              <h2 className="text-2xl font-bold text-foreground mb-6">Regulatory Filings</h2>
              
              <div className="space-y-8">
                <section>
                  <h3 className="text-lg font-semibold text-foreground mb-4">SEBI Filings</h3>
                  <div className="space-y-3">
                    {[
                      { name: 'Monthly Portfolio Disclosure - January 2024', date: 'Feb 10, 2024' },
                      { name: 'Half-Yearly Unaudited Results - H1 FY24', date: 'Nov 15, 2023' },
                      { name: 'Annual Report FY 2022-23', date: 'Jul 30, 2023' },
                      { name: 'Scheme Information Document - All Schemes', date: 'Jan 01, 2024' },
                    ].map((doc) => (
                      <div key={doc.name} className="flex items-center justify-between p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors">
                        <div>
                          <p className="font-medium text-foreground">{doc.name}</p>
                          <p className="text-sm text-muted-foreground">{doc.date}</p>
                        </div>
                        <a href="#" className="text-secondary hover:underline text-sm">Download PDF</a>
                      </div>
                    ))}
                  </div>
                </section>
                
                <section>
                  <h3 className="text-lg font-semibold text-foreground mb-4">AMFI Disclosures</h3>
                  <div className="space-y-3">
                    {[
                      { name: 'Total Expense Ratio - All Schemes', date: 'Jan 15, 2024' },
                      { name: 'Investor Complaints Status - Q3 FY24', date: 'Jan 10, 2024' },
                      { name: 'Fund Manager Details', date: 'Jan 01, 2024' },
                    ].map((doc) => (
                      <div key={doc.name} className="flex items-center justify-between p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors">
                        <div>
                          <p className="font-medium text-foreground">{doc.name}</p>
                          <p className="text-sm text-muted-foreground">{doc.date}</p>
                        </div>
                        <a href="#" className="text-secondary hover:underline text-sm">Download PDF</a>
                      </div>
                    ))}
                  </div>
                </section>
                
                <section>
                  <h3 className="text-lg font-semibold text-foreground mb-4">Key Regulatory Information</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="p-4 rounded-lg bg-muted/50">
                      <p className="text-sm text-muted-foreground">SEBI Registration Number</p>
                      <p className="font-medium text-foreground">INZ000123456</p>
                    </div>
                    <div className="p-4 rounded-lg bg-muted/50">
                      <p className="text-sm text-muted-foreground">CIN</p>
                      <p className="font-medium text-foreground">U65100MH1999PLC123456</p>
                    </div>
                    <div className="p-4 rounded-lg bg-muted/50">
                      <p className="text-sm text-muted-foreground">AMFI Registration Number</p>
                      <p className="font-medium text-foreground">ARN-123456</p>
                    </div>
                    <div className="p-4 rounded-lg bg-muted/50">
                      <p className="text-sm text-muted-foreground">Registered Office</p>
                      <p className="font-medium text-foreground">Mumbai, Maharashtra</p>
                    </div>
                  </div>
                </section>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
};

export default Legal;

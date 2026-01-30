import { useState, useMemo } from 'react';
import { Layout } from '@/components/layout/Layout';
import { Search, Filter, Star, TrendingUp, ArrowUpDown, Download, BarChart3, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Checkbox } from '@/components/ui/checkbox';
import { Link } from 'react-router-dom';

interface Fund {
  id: number;
  name: string;
  category: string;
  subCategory: string;
  returns: { '1Y': number; '3Y': number; '5Y': number };
  risk: 'Low' | 'Moderate' | 'High' | 'Very High';
  rating: number;
  aum: string;
  minInvestment: string;
  nav: number;
  expenseRatio: number;
  exitLoad: string;
}

const allFunds: Fund[] = [
  { id: 1, name: 'Next Invest Bluechip Fund', category: 'Equity', subCategory: 'Large Cap', returns: { '1Y': 18.5, '3Y': 15.2, '5Y': 14.8 }, risk: 'Moderate', rating: 5, aum: '₹12,500 Cr', minInvestment: '₹500', nav: 245.67, expenseRatio: 1.8, exitLoad: '1% if < 1 year' },
  { id: 2, name: 'Next Invest Growth Fund', category: 'Equity', subCategory: 'Mid Cap', returns: { '1Y': 24.3, '3Y': 19.8, '5Y': 17.2 }, risk: 'High', rating: 5, aum: '₹8,200 Cr', minInvestment: '₹1,000', nav: 189.34, expenseRatio: 2.0, exitLoad: '1% if < 1 year' },
  { id: 3, name: 'Next Invest Balanced Fund', category: 'Hybrid', subCategory: 'Balanced Advantage', returns: { '1Y': 12.8, '3Y': 11.5, '5Y': 10.9 }, risk: 'Low', rating: 4, aum: '₹15,800 Cr', minInvestment: '₹500', nav: 78.45, expenseRatio: 1.5, exitLoad: 'Nil' },
  { id: 4, name: 'Next Invest Small Cap Fund', category: 'Equity', subCategory: 'Small Cap', returns: { '1Y': 32.5, '3Y': 24.1, '5Y': 19.8 }, risk: 'Very High', rating: 4, aum: '₹4,500 Cr', minInvestment: '₹1,000', nav: 156.78, expenseRatio: 2.2, exitLoad: '1% if < 1 year' },
  { id: 5, name: 'Next Invest Liquid Fund', category: 'Debt', subCategory: 'Liquid', returns: { '1Y': 6.8, '3Y': 5.9, '5Y': 5.5 }, risk: 'Low', rating: 5, aum: '₹22,000 Cr', minInvestment: '₹500', nav: 2456.23, expenseRatio: 0.2, exitLoad: 'Nil' },
  { id: 6, name: 'Next Invest Corporate Bond Fund', category: 'Debt', subCategory: 'Corporate Bond', returns: { '1Y': 8.2, '3Y': 7.5, '5Y': 7.1 }, risk: 'Low', rating: 4, aum: '₹9,800 Cr', minInvestment: '₹1,000', nav: 34.56, expenseRatio: 0.5, exitLoad: 'Nil' },
  { id: 7, name: 'Next Invest Flexi Cap Fund', category: 'Equity', subCategory: 'Flexi Cap', returns: { '1Y': 21.5, '3Y': 17.8, '5Y': 15.9 }, risk: 'High', rating: 5, aum: '₹11,200 Cr', minInvestment: '₹500', nav: 312.45, expenseRatio: 1.9, exitLoad: '1% if < 1 year' },
  { id: 8, name: 'Next Invest ELSS Tax Saver', category: 'Equity', subCategory: 'ELSS', returns: { '1Y': 19.8, '3Y': 16.2, '5Y': 14.5 }, risk: 'High', rating: 4, aum: '₹6,700 Cr', minInvestment: '₹500', nav: 167.89, expenseRatio: 1.8, exitLoad: '3 year lock-in' },
  { id: 9, name: 'Next Invest Dynamic Bond Fund', category: 'Debt', subCategory: 'Dynamic Bond', returns: { '1Y': 7.5, '3Y': 6.8, '5Y': 6.4 }, risk: 'Moderate', rating: 4, aum: '₹7,500 Cr', minInvestment: '₹1,000', nav: 45.67, expenseRatio: 0.8, exitLoad: 'Nil' },
  { id: 10, name: 'Next Invest Equity Hybrid Fund', category: 'Hybrid', subCategory: 'Aggressive Hybrid', returns: { '1Y': 15.2, '3Y': 13.5, '5Y': 12.1 }, risk: 'Moderate', rating: 5, aum: '₹13,400 Cr', minInvestment: '₹500', nav: 89.34, expenseRatio: 1.6, exitLoad: '1% if < 1 year' },
];

const categories = ['All', 'Equity', 'Debt', 'Hybrid'];
const riskLevels = ['Low', 'Moderate', 'High', 'Very High'];
const sortOptions = [
  { value: 'returns-1y', label: '1Y Returns' },
  { value: 'returns-3y', label: '3Y Returns' },
  { value: 'returns-5y', label: '5Y Returns' },
  { value: 'rating', label: 'Rating' },
  { value: 'aum', label: 'AUM' },
];

const Schemes = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedRisks, setSelectedRisks] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState('returns-1y');
  const [compareList, setCompareList] = useState<number[]>([]);

  const filteredFunds = useMemo(() => {
    let funds = [...allFunds];

    // Search filter
    if (searchQuery) {
      funds = funds.filter(f => 
        f.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        f.subCategory.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Category filter
    if (selectedCategory !== 'All') {
      funds = funds.filter(f => f.category === selectedCategory);
    }

    // Risk filter
    if (selectedRisks.length > 0) {
      funds = funds.filter(f => selectedRisks.includes(f.risk));
    }

    // Sort
    funds.sort((a, b) => {
      switch (sortBy) {
        case 'returns-1y': return b.returns['1Y'] - a.returns['1Y'];
        case 'returns-3y': return b.returns['3Y'] - a.returns['3Y'];
        case 'returns-5y': return b.returns['5Y'] - a.returns['5Y'];
        case 'rating': return b.rating - a.rating;
        case 'aum': return parseFloat(b.aum.replace(/[₹, Cr]/g, '')) - parseFloat(a.aum.replace(/[₹, Cr]/g, ''));
        default: return 0;
      }
    });

    return funds;
  }, [searchQuery, selectedCategory, selectedRisks, sortBy]);

  const toggleCompare = (fundId: number) => {
    setCompareList(prev => 
      prev.includes(fundId) 
        ? prev.filter(id => id !== fundId)
        : prev.length < 3 
          ? [...prev, fundId]
          : prev
    );
  };

  const toggleRisk = (risk: string) => {
    setSelectedRisks(prev =>
      prev.includes(risk)
        ? prev.filter(r => r !== risk)
        : [...prev, risk]
    );
  };

  const comparedFunds = allFunds.filter(f => compareList.includes(f.id));

  return (
    <Layout>
      {/* Hero */}
      <section className="hero-gradient py-16">
        <div className="container-width">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Explore Our <span className="text-green-400">Mutual Funds</span>
          </h1>
          <p className="text-navy-100/90 text-lg max-w-2xl">
            Choose from 50+ carefully curated schemes designed to meet your investment goals
          </p>
        </div>
      </section>

      <div className="container-width py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <aside className="lg:w-72 flex-shrink-0">
            <div className="card-elevated p-6 sticky top-24">
              <div className="flex items-center gap-2 mb-6">
                <Filter className="h-5 w-5 text-secondary" />
                <h2 className="font-semibold text-foreground">Filters</h2>
              </div>

              <Accordion type="multiple" defaultValue={['category', 'risk']}>
                <AccordionItem value="category">
                  <AccordionTrigger className="text-sm font-medium">Category</AccordionTrigger>
                  <AccordionContent>
                    <div className="space-y-2">
                      {categories.map(cat => (
                        <button
                          key={cat}
                          onClick={() => setSelectedCategory(cat)}
                          className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                            selectedCategory === cat 
                              ? 'bg-secondary text-secondary-foreground' 
                              : 'hover:bg-muted'
                          }`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="risk">
                  <AccordionTrigger className="text-sm font-medium">Risk Level</AccordionTrigger>
                  <AccordionContent>
                    <div className="space-y-2">
                      {riskLevels.map(risk => (
                        <div key={risk} className="flex items-center gap-2">
                          <Checkbox
                            id={risk}
                            checked={selectedRisks.includes(risk)}
                            onCheckedChange={() => toggleRisk(risk)}
                          />
                          <label htmlFor={risk} className="text-sm cursor-pointer">{risk}</label>
                        </div>
                      ))}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>

              {(selectedCategory !== 'All' || selectedRisks.length > 0) && (
                <Button
                  variant="ghost"
                  size="sm"
                  className="mt-4 w-full"
                  onClick={() => {
                    setSelectedCategory('All');
                    setSelectedRisks([]);
                  }}
                >
                  Clear All Filters
                </Button>
              )}
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-1">
            {/* Search & Sort Bar */}
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Search funds..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <div className="flex items-center gap-2">
                <ArrowUpDown className="h-4 w-4 text-muted-foreground" />
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-[160px]">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    {sortOptions.map(opt => (
                      <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Compare Bar */}
            {compareList.length > 0 && (
              <div className="bg-accent rounded-lg p-4 mb-6 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5 text-secondary" />
                  <span className="font-medium text-foreground">
                    {compareList.length} fund{compareList.length > 1 ? 's' : ''} selected
                  </span>
                  <span className="text-sm text-muted-foreground">(Max 3)</span>
                </div>
                <div className="flex gap-2">
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setCompareList([])}
                  >
                    Clear
                  </Button>
                  <Button 
                    size="sm" 
                    className="bg-secondary hover:bg-secondary/90"
                    disabled={compareList.length < 2}
                  >
                    Compare Now
                  </Button>
                </div>
              </div>
            )}

            {/* Results Count */}
            <p className="text-muted-foreground mb-4">
              Showing {filteredFunds.length} of {allFunds.length} funds
            </p>

            {/* Fund Cards */}
            <div className="space-y-4">
              {filteredFunds.map((fund) => (
                <div key={fund.id} className="fund-card">
                  <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                    {/* Fund Info */}
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <Badge variant="secondary" className="bg-accent text-accent-foreground">
                              {fund.subCategory}
                            </Badge>
                            <Badge 
                              variant="outline" 
                              className={
                                fund.risk === 'Low' ? 'border-green-500 text-green-600' :
                                fund.risk === 'Moderate' ? 'border-yellow-500 text-yellow-600' :
                                fund.risk === 'High' ? 'border-orange-500 text-orange-600' :
                                'border-red-500 text-red-600'
                              }
                            >
                              {fund.risk} Risk
                            </Badge>
                          </div>
                          <h3 className="text-lg font-semibold text-foreground">{fund.name}</h3>
                        </div>
                        <div className="flex gap-0.5">
                          {Array.from({ length: fund.rating }).map((_, i) => (
                            <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                          ))}
                        </div>
                      </div>
                      
                      <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                        <span>NAV: ₹{fund.nav}</span>
                        <span>AUM: {fund.aum}</span>
                        <span>Min: {fund.minInvestment}</span>
                        <span>Expense: {fund.expenseRatio}%</span>
                      </div>
                    </div>

                    {/* Returns */}
                    <div className="flex items-center gap-6 lg:gap-8">
                      <div className="text-center">
                        <p className="text-xl font-bold text-secondary">{fund.returns['1Y']}%</p>
                        <p className="text-xs text-muted-foreground">1Y</p>
                      </div>
                      <div className="text-center">
                        <p className="text-xl font-bold text-foreground">{fund.returns['3Y']}%</p>
                        <p className="text-xs text-muted-foreground">3Y</p>
                      </div>
                      <div className="text-center">
                        <p className="text-xl font-bold text-foreground">{fund.returns['5Y']}%</p>
                        <p className="text-xs text-muted-foreground">5Y</p>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2 lg:ml-4">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => toggleCompare(fund.id)}
                        className={compareList.includes(fund.id) ? 'border-secondary text-secondary' : ''}
                      >
                        {compareList.includes(fund.id) ? 'Selected' : 'Compare'}
                      </Button>
                      <Link to={`/schemes/${fund.id}`}>
                        <Button size="sm" className="bg-secondary hover:bg-secondary/90">
                          Invest
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {filteredFunds.length === 0 && (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No funds match your criteria</p>
                <Button 
                  variant="outline" 
                  className="mt-4"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('All');
                    setSelectedRisks([]);
                  }}
                >
                  Clear Filters
                </Button>
              </div>
            )}
          </div>
        </div>

        {/* Comparison Table */}
        {comparedFunds.length >= 2 && (
          <section className="mt-16">
            <h2 className="text-2xl font-bold text-foreground mb-6">Fund Comparison</h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left p-4 font-semibold text-foreground">Feature</th>
                    {comparedFunds.map(fund => (
                      <th key={fund.id} className="text-left p-4 font-semibold text-foreground min-w-[200px]">
                        {fund.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="text-sm">
                  {[
                    { label: 'Category', key: 'subCategory' },
                    { label: 'Risk Level', key: 'risk' },
                    { label: '1Y Returns', key: 'returns', sub: '1Y', suffix: '%' },
                    { label: '3Y Returns', key: 'returns', sub: '3Y', suffix: '%' },
                    { label: '5Y Returns', key: 'returns', sub: '5Y', suffix: '%' },
                    { label: 'AUM', key: 'aum' },
                    { label: 'Min Investment', key: 'minInvestment' },
                    { label: 'NAV', key: 'nav', prefix: '₹' },
                    { label: 'Expense Ratio', key: 'expenseRatio', suffix: '%' },
                    { label: 'Exit Load', key: 'exitLoad' },
                  ].map(row => (
                    <tr key={row.label} className="border-b border-border">
                      <td className="p-4 font-medium text-muted-foreground">{row.label}</td>
                      {comparedFunds.map(fund => {
                        const value = row.sub 
                          ? (fund as any)[row.key][row.sub]
                          : (fund as any)[row.key];
                        return (
                          <td key={fund.id} className="p-4 text-foreground">
                            {row.prefix || ''}{value}{row.suffix || ''}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}
      </div>
    </Layout>
  );
};

export default Schemes;

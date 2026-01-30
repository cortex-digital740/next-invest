import { useState } from 'react';
import { Layout } from '@/components/layout/Layout';
import { Calculator, TrendingUp, Target, BarChart3, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { PieChart, Pie, Cell, ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip } from 'recharts';

const Calculators = () => {
  // SIP Calculator State
  const [sipAmount, setSipAmount] = useState(5000);
  const [sipDuration, setSipDuration] = useState(10);
  const [sipReturn, setSipReturn] = useState(12);

  // Lumpsum Calculator State
  const [lumpsumAmount, setLumpsumAmount] = useState(100000);
  const [lumpsumDuration, setLumpsumDuration] = useState(10);
  const [lumpsumReturn, setLumpsumReturn] = useState(12);

  // Goal Calculator State
  const [goalAmount, setGoalAmount] = useState(10000000);
  const [goalDuration, setGoalDuration] = useState(15);
  const [goalReturn, setGoalReturn] = useState(12);

  // SIP Calculations
  const calculateSIP = () => {
    const monthlyRate = sipReturn / 12 / 100;
    const months = sipDuration * 12;
    const futureValue = sipAmount * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate);
    const totalInvestment = sipAmount * months;
    const estimatedReturns = futureValue - totalInvestment;
    return { futureValue, totalInvestment, estimatedReturns };
  };

  // Lumpsum Calculations
  const calculateLumpsum = () => {
    const futureValue = lumpsumAmount * Math.pow(1 + lumpsumReturn / 100, lumpsumDuration);
    const estimatedReturns = futureValue - lumpsumAmount;
    return { futureValue, totalInvestment: lumpsumAmount, estimatedReturns };
  };

  // Goal SIP Calculation
  const calculateGoalSIP = () => {
    const monthlyRate = goalReturn / 12 / 100;
    const months = goalDuration * 12;
    const sipRequired = goalAmount / (((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate));
    return sipRequired;
  };

  const sipResult = calculateSIP();
  const lumpsumResult = calculateLumpsum();
  const goalSIP = calculateGoalSIP();

  const formatCurrency = (value: number) => {
    if (value >= 10000000) return `₹${(value / 10000000).toFixed(2)} Cr`;
    if (value >= 100000) return `₹${(value / 100000).toFixed(2)} L`;
    return `₹${value.toLocaleString('en-IN')}`;
  };

  // Generate growth chart data
  const generateGrowthData = (principal: number, rate: number, years: number, isSIP: boolean) => {
    const data = [];
    for (let year = 0; year <= years; year++) {
      let value;
      let invested;
      if (isSIP) {
        const monthlyRate = rate / 12 / 100;
        const months = year * 12;
        value = principal * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate);
        invested = principal * months;
      } else {
        value = principal * Math.pow(1 + rate / 100, year);
        invested = principal;
      }
      data.push({ year, value: Math.round(value), invested: Math.round(invested) });
    }
    return data;
  };

  const sipChartData = generateGrowthData(sipAmount, sipReturn, sipDuration, true);
  const lumpsumChartData = generateGrowthData(lumpsumAmount, lumpsumReturn, lumpsumDuration, false);

  const pieColors = ['hsl(215, 70%, 25%)', 'hsl(145, 65%, 40%)'];

  return (
    <Layout>
      {/* Hero */}
      <section className="hero-gradient py-16">
        <div className="container-width">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Investment <span className="text-green-400">Calculators</span>
          </h1>
          <p className="text-navy-100/90 text-lg max-w-2xl">
            Plan your investments with our easy-to-use calculators and visualize your wealth growth
          </p>
        </div>
      </section>

      <div className="container-width py-12">
        <Tabs defaultValue="sip" className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-3 mb-12">
            <TabsTrigger value="sip" className="gap-2">
              <Calculator className="h-4 w-4" />
              SIP
            </TabsTrigger>
            <TabsTrigger value="lumpsum" className="gap-2">
              <TrendingUp className="h-4 w-4" />
              Lumpsum
            </TabsTrigger>
            <TabsTrigger value="goal" className="gap-2">
              <Target className="h-4 w-4" />
              Goal
            </TabsTrigger>
          </TabsList>

          {/* SIP Calculator */}
          <TabsContent value="sip">
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Inputs */}
              <div className="card-elevated p-8">
                <h2 className="text-2xl font-bold text-foreground mb-8">SIP Calculator</h2>
                
                <div className="space-y-8">
                  {/* Monthly Investment */}
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <label className="font-medium text-foreground">Monthly Investment</label>
                      <div className="bg-accent px-4 py-2 rounded-lg font-semibold text-foreground">
                        {formatCurrency(sipAmount)}
                      </div>
                    </div>
                    <Slider
                      value={[sipAmount]}
                      onValueChange={(v) => setSipAmount(v[0])}
                      min={500}
                      max={100000}
                      step={500}
                      className="py-2"
                    />
                    <div className="flex justify-between text-xs text-muted-foreground mt-1">
                      <span>₹500</span>
                      <span>₹1,00,000</span>
                    </div>
                  </div>

                  {/* Duration */}
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <label className="font-medium text-foreground">Investment Period</label>
                      <div className="bg-accent px-4 py-2 rounded-lg font-semibold text-foreground">
                        {sipDuration} Years
                      </div>
                    </div>
                    <Slider
                      value={[sipDuration]}
                      onValueChange={(v) => setSipDuration(v[0])}
                      min={1}
                      max={30}
                      step={1}
                      className="py-2"
                    />
                    <div className="flex justify-between text-xs text-muted-foreground mt-1">
                      <span>1 Year</span>
                      <span>30 Years</span>
                    </div>
                  </div>

                  {/* Expected Return */}
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <label className="font-medium text-foreground">Expected Return</label>
                        <Tooltip>
                          <TooltipTrigger>
                            <Info className="h-4 w-4 text-muted-foreground" />
                          </TooltipTrigger>
                          <TooltipContent>
                            <p className="max-w-xs">Expected annual returns. Historical equity returns average 12-15% p.a.</p>
                          </TooltipContent>
                        </Tooltip>
                      </div>
                      <div className="bg-accent px-4 py-2 rounded-lg font-semibold text-foreground">
                        {sipReturn}% p.a.
                      </div>
                    </div>
                    <Slider
                      value={[sipReturn]}
                      onValueChange={(v) => setSipReturn(v[0])}
                      min={1}
                      max={30}
                      step={0.5}
                      className="py-2"
                    />
                    <div className="flex justify-between text-xs text-muted-foreground mt-1">
                      <span>1%</span>
                      <span>30%</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Results */}
              <div className="space-y-6">
                <div className="card-elevated p-8">
                  <h3 className="text-lg font-semibold text-foreground mb-6">Your Investment Growth</h3>
                  
                  <div className="flex items-center gap-8">
                    <div className="w-48 h-48">
                      <ResponsiveContainer>
                        <PieChart>
                          <Pie
                            data={[
                              { name: 'Invested', value: sipResult.totalInvestment },
                              { name: 'Returns', value: sipResult.estimatedReturns },
                            ]}
                            cx="50%"
                            cy="50%"
                            innerRadius={50}
                            outerRadius={70}
                            paddingAngle={5}
                            dataKey="value"
                          >
                            {pieColors.map((color, index) => (
                              <Cell key={`cell-${index}`} fill={color} />
                            ))}
                          </Pie>
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                    
                    <div className="space-y-4 flex-1">
                      <div className="flex items-center gap-3">
                        <div className="w-4 h-4 rounded bg-primary" />
                        <div>
                          <p className="text-sm text-muted-foreground">Total Investment</p>
                          <p className="text-lg font-semibold text-foreground">{formatCurrency(sipResult.totalInvestment)}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-4 h-4 rounded bg-secondary" />
                        <div>
                          <p className="text-sm text-muted-foreground">Est. Returns</p>
                          <p className="text-lg font-semibold text-secondary">{formatCurrency(sipResult.estimatedReturns)}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-6 pt-6 border-t border-border">
                    <p className="text-sm text-muted-foreground mb-2">Total Value</p>
                    <p className="number-highlight">{formatCurrency(sipResult.futureValue)}</p>
                  </div>
                </div>

                {/* Growth Chart */}
                <div className="card-elevated p-8">
                  <h3 className="text-lg font-semibold text-foreground mb-6">Wealth Growth Over Time</h3>
                  <div className="h-64">
                    <ResponsiveContainer>
                      <AreaChart data={sipChartData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                        <XAxis dataKey="year" tick={{ fill: 'hsl(var(--muted-foreground))' }} />
                        <YAxis 
                          tickFormatter={(v) => v >= 10000000 ? `${(v/10000000).toFixed(0)}Cr` : v >= 100000 ? `${(v/100000).toFixed(0)}L` : v}
                          tick={{ fill: 'hsl(var(--muted-foreground))' }}
                        />
                        <RechartsTooltip 
                          formatter={(value: number) => formatCurrency(value)}
                          contentStyle={{ 
                            backgroundColor: 'hsl(var(--card))',
                            border: '1px solid hsl(var(--border))',
                            borderRadius: '8px'
                          }}
                        />
                        <Area type="monotone" dataKey="invested" stackId="1" stroke="hsl(215, 70%, 25%)" fill="hsl(215, 70%, 25%)" fillOpacity={0.6} name="Invested" />
                        <Area type="monotone" dataKey="value" stroke="hsl(145, 65%, 40%)" fill="hsl(145, 65%, 40%)" fillOpacity={0.6} name="Total Value" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Lumpsum Calculator */}
          <TabsContent value="lumpsum">
            <div className="grid lg:grid-cols-2 gap-12">
              <div className="card-elevated p-8">
                <h2 className="text-2xl font-bold text-foreground mb-8">Lumpsum Calculator</h2>
                
                <div className="space-y-8">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <label className="font-medium text-foreground">Investment Amount</label>
                      <div className="bg-accent px-4 py-2 rounded-lg font-semibold text-foreground">
                        {formatCurrency(lumpsumAmount)}
                      </div>
                    </div>
                    <Slider
                      value={[lumpsumAmount]}
                      onValueChange={(v) => setLumpsumAmount(v[0])}
                      min={10000}
                      max={10000000}
                      step={10000}
                      className="py-2"
                    />
                    <div className="flex justify-between text-xs text-muted-foreground mt-1">
                      <span>₹10,000</span>
                      <span>₹1 Cr</span>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <label className="font-medium text-foreground">Investment Period</label>
                      <div className="bg-accent px-4 py-2 rounded-lg font-semibold text-foreground">
                        {lumpsumDuration} Years
                      </div>
                    </div>
                    <Slider
                      value={[lumpsumDuration]}
                      onValueChange={(v) => setLumpsumDuration(v[0])}
                      min={1}
                      max={30}
                      step={1}
                      className="py-2"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <label className="font-medium text-foreground">Expected Return</label>
                      <div className="bg-accent px-4 py-2 rounded-lg font-semibold text-foreground">
                        {lumpsumReturn}% p.a.
                      </div>
                    </div>
                    <Slider
                      value={[lumpsumReturn]}
                      onValueChange={(v) => setLumpsumReturn(v[0])}
                      min={1}
                      max={30}
                      step={0.5}
                      className="py-2"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div className="card-elevated p-8">
                  <h3 className="text-lg font-semibold text-foreground mb-6">Your Investment Growth</h3>
                  
                  <div className="flex items-center gap-8">
                    <div className="w-48 h-48">
                      <ResponsiveContainer>
                        <PieChart>
                          <Pie
                            data={[
                              { name: 'Invested', value: lumpsumResult.totalInvestment },
                              { name: 'Returns', value: lumpsumResult.estimatedReturns },
                            ]}
                            cx="50%"
                            cy="50%"
                            innerRadius={50}
                            outerRadius={70}
                            paddingAngle={5}
                            dataKey="value"
                          >
                            {pieColors.map((color, index) => (
                              <Cell key={`cell-${index}`} fill={color} />
                            ))}
                          </Pie>
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                    
                    <div className="space-y-4 flex-1">
                      <div className="flex items-center gap-3">
                        <div className="w-4 h-4 rounded bg-primary" />
                        <div>
                          <p className="text-sm text-muted-foreground">Total Investment</p>
                          <p className="text-lg font-semibold text-foreground">{formatCurrency(lumpsumResult.totalInvestment)}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-4 h-4 rounded bg-secondary" />
                        <div>
                          <p className="text-sm text-muted-foreground">Est. Returns</p>
                          <p className="text-lg font-semibold text-secondary">{formatCurrency(lumpsumResult.estimatedReturns)}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-6 pt-6 border-t border-border">
                    <p className="text-sm text-muted-foreground mb-2">Total Value</p>
                    <p className="number-highlight">{formatCurrency(lumpsumResult.futureValue)}</p>
                  </div>
                </div>

                <div className="card-elevated p-8">
                  <h3 className="text-lg font-semibold text-foreground mb-6">Wealth Growth Over Time</h3>
                  <div className="h-64">
                    <ResponsiveContainer>
                      <AreaChart data={lumpsumChartData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                        <XAxis dataKey="year" tick={{ fill: 'hsl(var(--muted-foreground))' }} />
                        <YAxis 
                          tickFormatter={(v) => v >= 10000000 ? `${(v/10000000).toFixed(0)}Cr` : v >= 100000 ? `${(v/100000).toFixed(0)}L` : v}
                          tick={{ fill: 'hsl(var(--muted-foreground))' }}
                        />
                        <RechartsTooltip 
                          formatter={(value: number) => formatCurrency(value)}
                          contentStyle={{ 
                            backgroundColor: 'hsl(var(--card))',
                            border: '1px solid hsl(var(--border))',
                            borderRadius: '8px'
                          }}
                        />
                        <Area type="monotone" dataKey="invested" stackId="1" stroke="hsl(215, 70%, 25%)" fill="hsl(215, 70%, 25%)" fillOpacity={0.6} name="Invested" />
                        <Area type="monotone" dataKey="value" stroke="hsl(145, 65%, 40%)" fill="hsl(145, 65%, 40%)" fillOpacity={0.6} name="Total Value" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Goal Calculator */}
          <TabsContent value="goal">
            <div className="grid lg:grid-cols-2 gap-12">
              <div className="card-elevated p-8">
                <h2 className="text-2xl font-bold text-foreground mb-8">Goal Planner</h2>
                <p className="text-muted-foreground mb-8">
                  Calculate the monthly SIP required to achieve your financial goal
                </p>
                
                <div className="space-y-8">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <label className="font-medium text-foreground">Target Amount</label>
                      <div className="bg-accent px-4 py-2 rounded-lg font-semibold text-foreground">
                        {formatCurrency(goalAmount)}
                      </div>
                    </div>
                    <Slider
                      value={[goalAmount]}
                      onValueChange={(v) => setGoalAmount(v[0])}
                      min={100000}
                      max={100000000}
                      step={100000}
                      className="py-2"
                    />
                    <div className="flex justify-between text-xs text-muted-foreground mt-1">
                      <span>₹1 L</span>
                      <span>₹10 Cr</span>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <label className="font-medium text-foreground">Time to Goal</label>
                      <div className="bg-accent px-4 py-2 rounded-lg font-semibold text-foreground">
                        {goalDuration} Years
                      </div>
                    </div>
                    <Slider
                      value={[goalDuration]}
                      onValueChange={(v) => setGoalDuration(v[0])}
                      min={1}
                      max={30}
                      step={1}
                      className="py-2"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <label className="font-medium text-foreground">Expected Return</label>
                      <div className="bg-accent px-4 py-2 rounded-lg font-semibold text-foreground">
                        {goalReturn}% p.a.
                      </div>
                    </div>
                    <Slider
                      value={[goalReturn]}
                      onValueChange={(v) => setGoalReturn(v[0])}
                      min={1}
                      max={30}
                      step={0.5}
                      className="py-2"
                    />
                  </div>
                </div>
              </div>

              <div className="flex items-center">
                <div className="card-elevated p-8 w-full text-center">
                  <div className="w-20 h-20 rounded-full bg-secondary/10 flex items-center justify-center mx-auto mb-6">
                    <Target className="h-10 w-10 text-secondary" />
                  </div>
                  <p className="text-muted-foreground mb-2">Required Monthly SIP</p>
                  <p className="number-highlight text-5xl">{formatCurrency(goalSIP)}</p>
                  <p className="text-sm text-muted-foreground mt-4">
                    Invest {formatCurrency(goalSIP)} monthly for {goalDuration} years to achieve your goal of {formatCurrency(goalAmount)}
                  </p>
                  <Button className="mt-8 btn-cta">
                    Start SIP Now
                  </Button>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>

        {/* Disclaimer */}
        <div className="mt-12 p-6 bg-muted/50 rounded-xl">
          <p className="text-sm text-muted-foreground text-center">
            <strong>Disclaimer:</strong> These calculators are for illustration purposes only. Actual returns may vary based on 
            market conditions. Mutual fund investments are subject to market risks. Please read all scheme documents carefully before investing.
          </p>
        </div>
      </div>
    </Layout>
  );
};

export default Calculators;

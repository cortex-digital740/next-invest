import { Layout } from '@/components/layout/Layout';
import { User, Wallet, TrendingUp, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';

const UserDashboard = () => {
  const profileStats = [
    { label: 'Total Investments', value: '$45,230', icon: Wallet },
    { label: 'Current Returns', value: '+12.5%', icon: TrendingUp },
    { label: 'Active Schemes', value: '5', icon: Clock },
  ];

  const userInfo = {
    name: 'John Smith',
    email: 'john@example.com',
    phone: '+1 (555) 123-4567',
    joinDate: 'January 15, 2024',
    accountStatus: 'Active',
    kyc: 'Verified',
  };

  const investments = [
    { id: 1, schemeName: 'Growth Equity Fund', amount: '$15,000', returns: '+8.2%', date: '2024-01-10' },
    { id: 2, schemeName: 'Balanced Fund', amount: '$12,500', returns: '+5.3%', date: '2024-01-08' },
    { id: 3, schemeName: 'Debt Fund', amount: '$10,230', returns: '+2.1%', date: '2024-01-05' },
    { id: 4, schemeName: 'Liquid Fund', amount: '$7,500', returns: '+1.8%', date: '2023-12-28' },
  ];

  const activityLog = [
    { id: 1, action: 'Invested in Growth Equity Fund', amount: '$5,000', date: '2024-01-15' },
    { id: 2, action: 'SIP Payment Processed', amount: '$500', date: '2024-01-10' },
    { id: 3, action: 'Profile Updated', amount: '-', date: '2024-01-05' },
    { id: 4, action: 'Dividend Received', amount: '$125', date: '2024-01-01' },
  ];

  return (
    <Layout>
      {/* Hero */}
      <section className="hero-gradient py-12">
        <div className="container-width">
          <h1 className="text-3xl md:text-4xl font-bold text-white">
            Welcome, <span className="text-green-400">{userInfo.name.split(' ')[0]}</span>
          </h1>
          <p className="text-navy-100/90 text-base mt-2">Manage your investments and account details</p>
        </div>
      </section>

      <div className="container-width py-12">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {profileStats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="card-elevated p-6">
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-sm text-muted-foreground font-medium">{stat.label}</h3>
                  <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center">
                    <Icon className="h-5 w-5 text-secondary" />
                  </div>
                </div>
                <p className="text-3xl font-bold text-foreground">{stat.value}</p>
              </div>
            );
          })}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Profile Information */}
          <div className="lg:col-span-1">
            <div className="card-elevated p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center">
                  <User className="h-6 w-6 text-secondary" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-foreground">{userInfo.name}</h2>
                  <p className="text-xs text-muted-foreground">{userInfo.accountStatus}</p>
                </div>
              </div>

              <div className="space-y-4 border-t border-border pt-4">
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Email</p>
                  <p className="text-sm text-foreground">{userInfo.email}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Phone</p>
                  <p className="text-sm text-foreground">{userInfo.phone}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Member Since</p>
                  <p className="text-sm text-foreground">{userInfo.joinDate}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">KYC Status</p>
                  <span className="inline-block px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">
                    {userInfo.kyc}
                  </span>
                </div>
              </div>

              <Button className="w-full mt-6 btn-cta">Edit Profile</Button>
            </div>
          </div>

          {/* Active Investments */}
          <div className="lg:col-span-2">
            <div className="card-elevated p-6">
              <h2 className="text-xl font-bold text-foreground mb-6">Your Investments</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-3 px-4 font-semibold text-foreground">Scheme</th>
                      <th className="text-left py-3 px-4 font-semibold text-foreground">Amount</th>
                      <th className="text-left py-3 px-4 font-semibold text-foreground">Returns</th>
                      <th className="text-left py-3 px-4 font-semibold text-foreground">Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {investments.map((investment) => (
                      <tr key={investment.id} className="border-b border-border last:border-0 hover:bg-muted/50">
                        <td className="py-4 px-4 text-foreground font-medium">{investment.schemeName}</td>
                        <td className="py-4 px-4 text-foreground">{investment.amount}</td>
                        <td className="py-4 px-4 text-green-600 font-medium">{investment.returns}</td>
                        <td className="py-4 px-4 text-muted-foreground">{investment.date}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        {/* Activity Log */}
        <div className="card-elevated p-6 mt-6">
          <h2 className="text-xl font-bold text-foreground mb-6">Recent Activity</h2>
          <div className="space-y-3">
            {activityLog.map((activity) => (
              <div key={activity.id} className="flex items-center justify-between py-3 border-b border-border last:border-0">
                <div>
                  <p className="text-foreground font-medium">{activity.action}</p>
                  <p className="text-xs text-muted-foreground mt-1">{activity.date}</p>
                </div>
                <p className={`font-semibold ${activity.amount === '-' ? 'text-muted-foreground' : 'text-green-600'}`}>
                  {activity.amount}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default UserDashboard;

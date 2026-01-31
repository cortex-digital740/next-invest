import { Layout } from '@/components/layout/Layout';
import { Users, MessageSquare, Eye, TrendingUp } from 'lucide-react';

const AdminDashboard = () => {
  const stats = [
    { label: 'Total Users', value: '5,234', icon: Users },
    { label: 'Total Inquiries', value: '1,842', icon: MessageSquare },
    { label: 'Active Sessions', value: '342', icon: Eye },
    { label: 'Growth (This Month)', value: '+12.5%', icon: TrendingUp },
  ];

  const recentUsers = [
    { id: 1, name: 'John Smith', email: 'john@example.com', joinDate: '2024-01-15', status: 'Active' },
    { id: 2, name: 'Sarah Johnson', email: 'sarah@example.com', joinDate: '2024-01-14', status: 'Active' },
    { id: 3, name: 'Michael Brown', email: 'michael@example.com', joinDate: '2024-01-13', status: 'Active' },
    { id: 4, name: 'Emily Davis', email: 'emily@example.com', joinDate: '2024-01-12', status: 'Inactive' },
    { id: 5, name: 'David Wilson', email: 'david@example.com', joinDate: '2024-01-11', status: 'Active' },
  ];

  const recentInquiries = [
    { id: 1, user: 'John Smith', subject: 'Investment Query', date: '2024-01-15', status: 'Pending' },
    { id: 2, user: 'Sarah Johnson', subject: 'Account Issue', date: '2024-01-14', status: 'Resolved' },
    { id: 3, user: 'Michael Brown', subject: 'Scheme Information', date: '2024-01-13', status: 'Pending' },
    { id: 4, user: 'Emily Davis', subject: 'Complaint', date: '2024-01-12', status: 'Resolved' },
  ];

  return (
    <Layout>
      {/* Hero */}
      <section className="hero-gradient py-12">
        <div className="container-width">
          <h1 className="text-3xl md:text-4xl font-bold text-white">
            Admin <span className="text-green-400">Dashboard</span>
          </h1>
          <p className="text-navy-100/90 text-base mt-2">Manage users, inquiries, and platform activity</p>
        </div>
      </section>

      <div className="container-width py-12">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats.map((stat) => {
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
          {/* Recent Users */}
          <div className="lg:col-span-2">
            <div className="card-elevated p-6">
              <h2 className="text-xl font-bold text-foreground mb-6">Recent Users</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-3 px-4 font-semibold text-foreground">Name</th>
                      <th className="text-left py-3 px-4 font-semibold text-foreground">Email</th>
                      <th className="text-left py-3 px-4 font-semibold text-foreground">Join Date</th>
                      <th className="text-left py-3 px-4 font-semibold text-foreground">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentUsers.map((user) => (
                      <tr key={user.id} className="border-b border-border last:border-0 hover:bg-muted/50">
                        <td className="py-4 px-4 text-foreground font-medium">{user.name}</td>
                        <td className="py-4 px-4 text-muted-foreground">{user.email}</td>
                        <td className="py-4 px-4 text-muted-foreground">{user.joinDate}</td>
                        <td className="py-4 px-4">
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-medium ${
                              user.status === 'Active'
                                ? 'bg-green-100 text-green-700'
                                : 'bg-gray-100 text-gray-700'
                            }`}
                          >
                            {user.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Quick Info */}
          <div className="card-elevated p-6">
            <h2 className="text-xl font-bold text-foreground mb-6">Platform Overview</h2>
            <div className="space-y-4">
              <div className="pb-4 border-b border-border">
                <p className="text-sm text-muted-foreground mb-1">Last Updated</p>
                <p className="text-foreground font-medium">2024-01-15 14:32 UTC</p>
              </div>
              <div className="pb-4 border-b border-border">
                <p className="text-sm text-muted-foreground mb-1">System Status</p>
                <p className="text-foreground font-medium">Operational</p>
              </div>
              <div className="pb-4 border-b border-border">
                <p className="text-sm text-muted-foreground mb-1">Data Last Synced</p>
                <p className="text-foreground font-medium">1 minute ago</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">API Health</p>
                <p className="text-foreground font-medium">100% Uptime</p>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Inquiries */}
        <div className="card-elevated p-6 mt-6">
          <h2 className="text-xl font-bold text-foreground mb-6">Recent Inquiries</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-semibold text-foreground">User</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Subject</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Date</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Status</th>
                </tr>
              </thead>
              <tbody>
                {recentInquiries.map((inquiry) => (
                  <tr key={inquiry.id} className="border-b border-border last:border-0 hover:bg-muted/50">
                    <td className="py-4 px-4 text-foreground font-medium">{inquiry.user}</td>
                    <td className="py-4 px-4 text-foreground">{inquiry.subject}</td>
                    <td className="py-4 px-4 text-muted-foreground">{inquiry.date}</td>
                    <td className="py-4 px-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          inquiry.status === 'Resolved'
                            ? 'bg-green-100 text-green-700'
                            : 'bg-yellow-100 text-yellow-700'
                        }`}
                      >
                        {inquiry.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default AdminDashboard;

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { AlertTriangle, CheckCircle2, Clock, TrendingUp, FileText } from 'lucide-react';

const monthlyData = [
  { name: 'Jan', total: 120, fraudulent: 12 },
  { name: 'Feb', total: 150, fraudulent: 18 },
  { name: 'Mar', total: 180, fraudulent: 15 },
  { name: 'Apr', total: 140, fraudulent: 10 },
  { name: 'May', total: 200, fraudulent: 25 },
  { name: 'Jun', total: 170, fraudulent: 14 },
];

const fraudTypes = [
  { name: 'Exaggerated Damage', value: 45 },
  { name: 'Staged Accident', value: 25 },
  { name: 'Fictitious Claim', value: 20 },
  { name: 'Pre-existing Damage', value: 10 },
];

export function Dashboard() {
  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Dashboard Overview</h1>
        <p className="text-slate-500 mt-2">Real-time insights into insurance claims and fraud detection.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Claims (YTD)" 
          value="1,245" 
          trend="+12.5%" 
          icon={FileText} 
          color="blue"
        />
        <StatCard 
          title="Flagged Fraudulent" 
          value="142" 
          trend="+4.2%" 
          icon={AlertTriangle} 
          color="red"
        />
        <StatCard 
          title="Cleared Claims" 
          value="1,083" 
          trend="+8.1%" 
          icon={CheckCircle2} 
          color="emerald"
        />
        <StatCard 
          title="Avg. Processing Time" 
          value="2.4 hrs" 
          trend="-15.3%" 
          icon={Clock} 
          color="amber"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-900 mb-6">Claims Volume vs. Fraud Detected</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} dx={-10} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  cursor={{ fill: '#f1f5f9' }}
                />
                <Bar dataKey="total" name="Total Claims" fill="#94a3b8" radius={[4, 4, 0, 0]} />
                <Bar dataKey="fraudulent" name="Fraudulent" fill="#ef4444" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-900 mb-6">Fraud Detection Rate Trend</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} dx={-10} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Line 
                  type="monotone" 
                  dataKey={(d) => (d.fraudulent / d.total) * 100} 
                  name="Fraud Rate (%)" 
                  stroke="#10b981" 
                  strokeWidth={3}
                  dot={{ r: 4, fill: '#10b981', strokeWidth: 2, stroke: '#fff' }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, trend, icon: Icon, color }: any) {
  const colorMap: Record<string, string> = {
    blue: 'bg-blue-50 text-blue-600',
    red: 'bg-red-50 text-red-600',
    emerald: 'bg-emerald-50 text-emerald-600',
    amber: 'bg-amber-50 text-amber-600',
  };

  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-start justify-between">
      <div>
        <p className="text-sm font-medium text-slate-500">{title}</p>
        <h4 className="text-3xl font-bold text-slate-900 mt-2">{value}</h4>
        <div className="flex items-center gap-1 mt-2">
          <TrendingUp className="w-4 h-4 text-emerald-500" />
          <span className="text-sm font-medium text-emerald-600">{trend}</span>
          <span className="text-xs text-slate-400 ml-1">vs last month</span>
        </div>
      </div>
      <div className={`p-3 rounded-xl ${colorMap[color]}`}>
        <Icon className="w-6 h-6" />
      </div>
    </div>
  );
}

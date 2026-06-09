import React, { useEffect, useState } from "react";
import { motion } from "motion/react";
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, AreaChart, Area
} from "recharts";
import { TrendingUp, AlertTriangle, CheckCircle2, Info, ArrowUpRight, Activity } from "lucide-react";
import { TrendingClaim } from "../types";

const MOCK_DATA = [
  { name: "Mon", claims: 45, true: 30, false: 15 },
  { name: "Tue", claims: 52, true: 32, false: 20 },
  { name: "Wed", claims: 38, true: 25, false: 13 },
  { name: "Thu", claims: 65, true: 42, false: 23 },
  { name: "Fri", claims: 48, true: 30, false: 18 },
  { name: "Sat", claims: 24, true: 18, false: 6 },
  { name: "Sun", claims: 20, true: 15, false: 5 },
];

const PIE_DATA = [
  { name: "True", value: 65, color: "#10B981" },
  { name: "False", value: 20, color: "#EF4444" },
  { name: "Misleading", value: 10, color: "#F59E0B" },
  { name: "Unknown", value: 5, color: "#6B7280" },
];

export const Dashboard = () => {
  const [trending, setTrending] = useState<TrendingClaim[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetch("/api/trending")
      .then(res => res.json())
      .then(data => {
        setTrending(data);
        setIsLoading(false);
      });
  }, []);

  return (
    <div className="flex flex-col lg:flex-row gap-8 pb-12">
      <div className="flex-1 space-y-8 relative z-10">
        {/* Dashboard Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">Intelligence Dashboard</h2>
            <p className="text-white/40 text-xs font-mono uppercase tracking-widest">ID: VRTX-992384-Z • SESSION: ACTIVE</p>
          </div>
          <div className="flex gap-2">
            <div className="bg-white/5 rounded-lg px-4 py-2 border border-white/10 text-center">
              <p className="text-[10px] text-white/40 uppercase">Network Load</p>
              <p className="text-sm font-bold text-veritas-cyan font-mono tracking-tighter">0.42ms</p>
            </div>
            <div className="bg-white/5 rounded-lg px-4 py-2 border border-white/10 text-center">
              <p className="text-[10px] text-white/40 uppercase">AI Confidence</p>
              <p className="text-sm font-bold text-veritas-purple font-mono tracking-tighter">99.8%</p>
            </div>
          </div>
        </div>

        {/* Primary Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatCard 
            label="Total Debunks" 
            value="42,891" 
            change="+12.5%" 
            positive={true}
            icon={Activity}
          />
          <StatCard 
            label="Verification Rate" 
            value="98.2%" 
            change="+0.4%" 
            positive={true}
            icon={CheckCircle2}
          />
          <StatCard 
            label="Global Confidence" 
            value="89.4" 
            sub="Indexed Score"
            icon={TrendingUp}
          />
        </div>

        <div className="grid grid-cols-1 gap-6">
          {/* Main Chart */}
          <div className="glass-card p-6 min-h-[400px] flex flex-col">
            <div className="flex items-center justify-between mb-8">
               <h3 className="text-lg font-bold">Verification Velocity</h3>
               <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-veritas-blue animate-pulse" />
                  <span className="text-[10px] font-mono text-veritas-cyan">LIVE STREAM</span>
               </div>
            </div>
            <div className="flex-1 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={MOCK_DATA}>
                  <defs>
                    <linearGradient id="colorTrue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#ffffff10" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 10}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 10}} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#060816', border: '1px solid #ffffff10', borderRadius: '12px' }}
                    itemStyle={{ fontSize: '10px' }}
                  />
                  <Area type="monotone" dataKey="true" stroke="#3B82F6" fillOpacity={1} fill="url(#colorTrue)" strokeWidth={3} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Viral Table */}
        <div className="glass-card overflow-hidden">
          <div className="p-6 border-b border-white/5">
            <h3 className="text-lg font-bold">Viral Propagation Monitoring</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-white/5 text-[10px] uppercase tracking-widest text-slate-500 font-bold">
                  <th className="px-6 py-4">Metadata</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Integrity</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {trending.map((item) => (
                  <tr key={item.id} className="hover:bg-white/[0.02] transition-colors group">
                    <td className="px-6 py-4">
                      <p className="font-medium text-xs group-hover:text-veritas-cyan transition-colors">{item.title}</p>
                      <p className="text-[9px] text-white/40">VRTX-ID: #VX-{item.id}</p>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`text-[9px] font-bold px-2 py-1 rounded border border-opacity-30 ${
                        item.status === 'True' ? 'bg-verdict-true/10 text-verdict-true border-verdict-true' :
                        item.status === 'False' ? 'bg-verdict-false/10 text-verdict-false border-verdict-false' :
                        'bg-verdict-misleading/10 text-verdict-misleading border-verdict-misleading'
                      }`}>
                        {item.status.toUpperCase()}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-mono text-[10px] font-bold">
                      {item.confidence}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Intelligence Side Panel */}
      <aside className="w-full lg:w-72 border-l border-white/10 bg-veritas-black/40 p-4 flex flex-col gap-6 relative z-10">
        <div>
          <p className="text-[10px] text-white/40 uppercase tracking-widest mb-4 font-bold">Credibility Ratings</p>
          <div className="space-y-4">
            <RatingRow label="Reuters" value={96} color="veritas-cyan" />
            <RatingRow label="Assoc. Press" value={94} color="veritas-cyan" />
            <RatingRow label="PatriotNews.xyz" value={12} color="verict-false" />
            <RatingRow label="TruthSeeker88" value={8} color="verict-false" />
          </div>
        </div>

        <div className="flex-1 bg-white/5 rounded-xl border border-white/10 p-4 relative flex flex-col">
          <p className="text-[10px] text-white/40 uppercase tracking-widest mb-4 font-bold">Impact Heatmap</p>
          <div className="flex-1 min-h-[140px] bg-white/5 border border-white/5 rounded relative flex items-center justify-center overflow-hidden">
            <div className="absolute w-full h-full opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:10px_10px]" />
            <div className="absolute w-2 h-2 bg-red-500 rounded-full blur-[4px] top-1/4 left-1/3 animate-pulse" />
            <div className="absolute w-4 h-4 bg-red-500/40 rounded-full top-1/4 left-1/3 animate-ping" />
            <div className="absolute w-2 h-2 bg-red-500 rounded-full blur-[4px] top-1/2 right-1/4 animate-pulse" />
            <div className="absolute w-2 h-2 bg-veritas-cyan rounded-full blur-[4px] bottom-1/3 right-1/2 animate-pulse" />
            <span className="text-[10px] font-mono text-white/40 z-10">GEO-INTEL: ACTIVE</span>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2">
            <div className="bg-white/5 p-2 rounded">
               <p className="text-[9px] text-white/40 tracking-tighter uppercase font-bold">TOTAL DEBUNKS</p>
               <p className="text-lg font-bold">42,891</p>
            </div>
            <div className="bg-white/5 p-2 rounded">
               <p className="text-[9px] text-white/40 tracking-tighter uppercase font-bold">SAVE RATE</p>
               <p className="text-lg font-bold text-veritas-cyan">82%</p>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
};

const RatingRow = ({ label, value, color }: { label: string; value: number; color: string }) => (
  <div className="space-y-1.5">
    <div className="flex items-center justify-between">
      <span className="text-[10px] text-white/60">{label}</span>
      <span className="text-[10px] font-mono text-white/40">{value}%</span>
    </div>
    <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
      <div 
        className={`h-full bg-${color}`} 
        style={{ width: `${value}%`, backgroundColor: value > 50 ? '#06B6D4' : '#EF4444' }} 
      />
    </div>
  </div>
);

const StatCard = ({ label, value, change, positive, icon: Icon, sub }: any) => (
  <div className="bg-white/5 rounded-xl border border-white/10 p-4 relative overflow-hidden group hover:border-veritas-blue/30 transition-all">
    <div className="absolute -right-2 -top-2 p-4 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity">
      <Icon className="w-16 h-16" />
    </div>
    <div className="space-y-1 relative z-10">
      <p className="text-[10px] text-white/40 uppercase tracking-widest font-bold">{label}</p>
      <div className="flex items-baseline gap-2">
        <p className="text-2xl font-bold tracking-tight">{value}</p>
        {(change || sub) && (
          <p className="text-[10px] font-mono text-white/30">
            {change && <span className={positive ? 'text-verdict-true' : 'text-verdict-false'}>{change}</span>}
            {sub && <span className="ml-1 italic">{sub}</span>}
          </p>
        )}
      </div>
    </div>
  </div>
);

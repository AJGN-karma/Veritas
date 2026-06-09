import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Shield, LayoutDashboard, History, Zap, Search, Bell, User } from "lucide-react";
import { motion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const Navbar = () => {
  const location = useLocation();
  const isDashboard = location.pathname.startsWith("/dashboard");

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-veritas-black/80 backdrop-blur-md">
      <div className="max-w-[1440px] mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group shrink-0">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-veritas-blue to-veritas-cyan flex items-center justify-center shadow-[0_0_15px_rgba(59,130,246,0.4)] group-hover:scale-110 transition-transform">
            <span className="font-bold text-white text-lg font-sans">V</span>
          </div>
          <span className="text-xl font-bold tracking-tight uppercase italic text-white hidden md:flex items-center gap-4">
            VERITAS
            <span className="status-badge">SYSTEM READY</span>
          </span>
        </Link>

        <div className="flex-1 max-w-xl px-10 hidden lg:block">
          <div className="relative flex items-center group">
            <div className="absolute left-3 text-white/40 group-focus-within:text-veritas-blue transition-colors">
              <Search className="w-4 h-4" />
            </div>
            <input 
              type="text" 
              placeholder="Paste URL or News Headline for AI Verification..." 
              className="w-full bg-white/5 border border-white/10 rounded-full py-2 pl-10 pr-4 text-xs text-slate-100 placeholder:text-white/20 focus:outline-none focus:border-veritas-blue focus:shadow-[0_0_15px_rgba(59,130,246,0.2)] transition-all"
            />
          </div>
        </div>

        <div className="flex items-center gap-6 shrink-0">
          <div className="hidden lg:block text-right">
            <p className="text-[10px] text-white/40 uppercase tracking-tighter">Live Feed Status</p>
            <p className="text-xs text-veritas-cyan font-mono">SCANNING 14.2k SOURCES/SEC</p>
          </div>
          <Link 
            to="/dashboard" 
            className="flex items-center gap-2 px-5 py-2 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-colors text-sm font-medium"
          >
            <LayoutDashboard className="w-4 h-4" />
            <span>Launch App</span>
          </Link>
        </div>
      </div>
    </nav>
  );
};

const NavLink = ({ to, children }: { to: string; children: React.ReactNode }) => (
  <Link 
    to={to} 
    className="text-sm font-medium text-slate-400 hover:text-white transition-colors"
  >
    {children}
  </Link>
);

export const Sidebar = () => {
  const location = useLocation();

  const menuItems = [
    { icon: LayoutDashboard, label: "Intelligence Dashboard", hp: "/dashboard" },
    { icon: Search, label: "Global Claims Feed", hp: "/dashboard/verify" },
    { icon: Zap, label: "Deepfake Analysis", hp: "/dashboard/trending" },
    { icon: History, label: "Credibility Explorer", hp: "/dashboard/history" },
  ];

  return (
    <aside className="fixed left-0 top-16 bottom-0 w-64 border-r border-white/10 bg-veritas-black/40 backdrop-blur-sm hidden lg:flex flex-col p-4 gap-6">
      <nav className="flex flex-col gap-1">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.hp;
          return (
            <Link
              key={item.label}
              to={item.hp}
              className={cn(
                "flex items-center gap-3 px-3 py-2 rounded-lg transition-all text-sm font-medium",
                isActive 
                  ? "bg-white/5 text-veritas-blue border border-white/10" 
                  : "text-slate-400 hover:bg-white/5 hover:text-white"
              )}
            >
              <item.icon className={cn("w-4 h-4", isActive ? "text-veritas-blue" : "")} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto border-t border-white/10 pt-4">
        <p className="text-[10px] text-white/40 uppercase tracking-widest mb-3">Viral Misinformation</p>
        <div className="flex flex-col gap-3">
          <div className="p-2 bg-red-500/10 border-l-2 border-red-500 rounded flex flex-col gap-1">
            <p className="text-[11px] font-medium leading-tight">CBDC Implementation Rumors</p>
            <span className="text-[9px] text-red-400 font-mono tracking-tighter">PROBABILITY: 98% FALSE</span>
          </div>
          <div className="p-2 bg-orange-500/10 border-l-2 border-orange-500 rounded flex flex-col gap-1">
            <p className="text-[11px] font-medium leading-tight">Saturn-V Leak Footage</p>
            <span className="text-[9px] text-orange-400 font-mono tracking-tighter">STATUS: MISLEADING</span>
          </div>
        </div>
      </div>
    </aside>
  );
};

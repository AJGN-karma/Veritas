/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { BrowserRouter as Router, Routes, Route, Outlet } from "react-router-dom";
import { Navbar, Sidebar } from "./components/layout/Navigation";
import { LandingPage } from "./pages/LandingPage";
import { Dashboard } from "./pages/Dashboard";
import { VerificationPanel } from "./components/VerificationPanel";
import { TrendingPage } from "./pages/TrendingPage";
import { HistoryPage } from "./pages/HistoryPage";
import { motion, AnimatePresence } from "motion/react";

const DashboardLayout = () => (
  <div className="min-h-screen bg-veritas-black pt-16 flex relative overflow-hidden">
    {/* Global Mesh Background */}
    <div className="mesh-bg">
      <div className="mesh-circle-1" />
      <div className="mesh-circle-2" />
      <div className="mesh-circle-3" />
    </div>

    <Sidebar />
    <main className="flex-1 lg:ml-64 p-6 md:p-8 relative z-10 overflow-y-auto max-h-[calc(100vh-64px-32px)] custom-scrollbar">
      <AnimatePresence mode="wait">
        <Outlet />
      </AnimatePresence>
    </main>
  </div>
);

const VerifyPage = () => (
  <div className="space-y-12 relative z-10">
    <div className="text-center space-y-4 pt-12">
       <h2 className="text-2xl font-bold tracking-tight">Live Analysis</h2>
       <p className="text-white/40 text-xs font-mono uppercase tracking-widest">ID: VRTX-992384-Z • SESSION: ACTIVE</p>
    </div>
    <VerificationPanel />
  </div>
);

const Footer = () => (
  <footer className="h-8 bg-black border-t border-white/10 px-4 flex items-center justify-between z-50 fixed bottom-0 left-0 right-0">
    <div className="flex gap-4">
       <p className="text-[10px] font-mono text-veritas-cyan flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-veritas-cyan animate-pulse"></span>
          VERITAS CLOUD: OPERATIONAL
       </p>
       <p className="text-[10px] font-mono text-white/20">LATENCY: 12ms</p>
    </div>
    <div className="flex gap-4">
       <p className="text-[10px] font-mono text-white/20">V2.4.0-STABLE</p>
       <p className="text-[10px] font-mono text-white/40">© 2026 VERITAS INTELLIGENCE</p>
    </div>
  </footer>
);

export default function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="verify" element={<VerifyPage />} />
          <Route path="trending" element={<TrendingPage />} />
          <Route path="history" element={<HistoryPage />} />
        </Route>
      </Routes>
      <Footer />
    </Router>
  );
}


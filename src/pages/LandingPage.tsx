import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "motion/react";
import { Shield, Zap, Target, Globe, ArrowRight, CheckCircle, Search, BarChart3, Lock } from "lucide-react";
import { VerificationPanel } from "../components/VerificationPanel";

export const LandingPage = () => {
  const { scrollYProgress } = useScroll();
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  return (
    <div className="relative min-h-screen overflow-hidden bg-veritas-black">
      {/* Dynamic Background */}
      <div className="mesh-bg">
        <div className="mesh-circle-1" />
        <div className="mesh-circle-2" />
        <div className="mesh-circle-3" />
      </div>

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-soft-light pointer-events-none" />

      {/* Hero Section */}
      <section className="relative z-10 pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto text-center space-y-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-veritas-cyan animate-ping" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-veritas-cyan">Real-time web grounding active</span>
            </div>
            
            <h1 className="text-6xl md:text-8xl font-display font-bold tracking-tighter leading-[0.9] text-white">
              VERIFY NEWS<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-veritas-blue via-veritas-cyan to-veritas-purple">
                INSTANTLY.
              </span>
            </h1>
            
            <p className="max-w-2xl mx-auto text-lg md:text-xl text-slate-400 font-light leading-relaxed">
              Veritas uses enterprise-grade AI to cross-reference headlines, viral posts, and claims against thousands of verified sources in sub-seconds.
            </p>
          </motion.div>

          {/* Core Verification Input */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            <VerificationPanel />
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="flex flex-wrap justify-center gap-12 opacity-50 grayscale hover:grayscale-0 transition-all duration-700"
          >
             <p className="text-xs font-bold uppercase tracking-[0.3em] text-slate-500 w-full mb-4">Trusted by Intelligence Teams</p>
             <LogoPlaceholder name="REUTERS" />
             <LogoPlaceholder name="BLOOMBERG" />
             <LogoPlaceholder name="AP NEWS" />
             <LogoPlaceholder name="NY TIMES" />
          </motion.div>
        </div>
      </section>

      {/* Features Bento Grid */}
      <section className="relative z-10 py-32 px-4 bg-veritas-navy/30 border-y border-white/5">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center space-y-4">
            <h2 className="text-4xl font-display font-bold">Cyber Intelligence Architecture</h2>
            <p className="text-slate-500">Beyond simple checking. Advanced forensic analysis for every claim.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <FeatureCard 
              icon={Target}
              title="Semantic Grounding"
              description="Our AI maps semantic nuances to distinguish between satire, propaganda, and factual reporting."
              color="text-veritas-blue"
            />
            <FeatureCard 
              icon={Globe}
              title="Global Source Network"
              description="Access to real-time feeds from over 150 countries and 50+ languages."
              color="text-veritas-cyan"
            />
            <FeatureCard 
              icon={Lock}
              title="Veritas Protocols"
              description="Proprietary algorithms ensure zero-hallucination results using cryptographic source verification."
              color="text-veritas-purple"
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 py-20 px-4 border-t border-white/5 text-center">
        <div className="max-w-7xl mx-auto space-y-8">
           <div className="flex justify-center gap-2 items-center">
              <Shield className="w-8 h-8 text-veritas-blue" />
              <span className="text-2xl font-display font-bold">VERITAS</span>
           </div>
           <p className="text-slate-500 text-sm">© 2026 Veritas Intelligence. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

const FeatureCard = ({ icon: Icon, title, description, color }: any) => (
  <div className="glass-card p-8 space-y-4 glass-card-hover group">
    <div className={`w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center ${color} group-hover:scale-110 transition-transform`}>
      <Icon className="w-6 h-6" />
    </div>
    <h3 className="text-xl font-bold">{title}</h3>
    <p className="text-slate-400 text-sm leading-relaxed">{description}</p>
  </div>
);

const LogoPlaceholder = ({ name }: { name: string }) => (
  <span className="text-xl font-display font-black tracking-tighter text-white">{name}</span>
);

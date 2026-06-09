import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Zap, HelpCircle, Activity, Heart, RefreshCw } from "lucide-react";

interface RiskAnalysisResult {
  riskLevel: string;
  clickbaitRisk: number;
  emotionalBias: number;
  distortionSeverity: number;
  commentary: string;
}

export const TrendingPage = () => {
  const [claim, setClaim] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<RiskAnalysisResult | null>(null);
  const [trends, setTrends] = useState<any[]>([]);

  useEffect(() => {
    fetch("/api/trending")
      .then(res => res.json())
      .then(setTrends)
      .catch(console.error);
  }, []);

  const handleAnalyzeRisk = async (selectedClaim: string) => {
    setClaim(selectedClaim);
    setIsAnalyzing(true);
    setResult(null);
    try {
      const response = await fetch("/api/analyze-risk", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ claim: selectedClaim }),
      });
      const data = await response.json();
      setResult(data);
    } catch (e) {
      console.error(e);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="space-y-8 relative z-10 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Viral Propagation Analyzer</h2>
          <p className="text-white/40 text-xs font-mono uppercase tracking-widest">ID: DEEPFAKE-MDS-9008 • VERIFICATION NODES ACTIVE</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 relative overflow-hidden">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-4 flex items-center gap-2">
              <Zap className="w-4 h-4 text-veritas-blue animate-pulse" />
              Live Viral Outbreak Vectors
            </h3>
            
            <div className="space-y-3">
              {trends.map((item) => (
                <div 
                  key={item.id} 
                  className="p-4 bg-white/5 border border-white/10 rounded-xl hover:border-veritas-blue/40 hover:bg-white/[0.08] transition-all flex items-center justify-between group cursor-pointer"
                  onClick={() => handleAnalyzeRisk(item.title)}
                >
                  <div className="space-y-1">
                    <p className="text-sm font-medium pr-4 leading-tight group-hover:text-veritas-cyan transition-colors">{item.title}</p>
                    <div className="flex items-center gap-3 text-[10px] text-white/40 font-mono">
                      <span>#VX-{item.id}</span>
                      <span>CATEGORY: {item.category}</span>
                      <span>PROPAGATION LEVEL: {item.volume?.toLocaleString() || "15k"} SHARES</span>
                    </div>
                  </div>
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      handleAnalyzeRisk(item.title);
                    }}
                    className="px-3 py-1.5 bg-veritas-blue/20 hover:bg-veritas-blue text-xs font-bold font-mono rounded text-veritas-blue hover:text-white border border-veritas-blue/30 transition-all shrink-0"
                  >
                    ANALYZE RISK
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 relative overflow-hidden">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-4">Ad-Hoc Risk Predictor</h3>
            <div className="flex gap-3">
              <input 
                type="text" 
                value={claim}
                onChange={e => setClaim(e.target.value)}
                placeholder="Paste doubtful social media message or post to evaluate bias and clickbait..."
                className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-veritas-blue focus:shadow-[0_0_15px_rgba(59,130,246,0.2)] transition-all placeholder:text-white/20 text-slate-100"
              />
              <button 
                onClick={() => handleAnalyzeRisk(claim)}
                disabled={isAnalyzing || !claim.trim()}
                className="px-6 py-3 bg-veritas-blue hover:bg-veritas-blue/90 disabled:opacity-50 font-bold rounded-xl text-sm text-white transition-all neon-glow-blue shrink-0 cursor-pointer"
              >
                {isAnalyzing ? "Calculating..." : "Predict"}
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <AnimatePresence mode="wait">
            {isAnalyzing && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="bg-white/5 border border-white/10 rounded-2xl p-6 min-h-[300px] flex flex-col items-center justify-center text-center gap-4"
              >
                <div className="w-10 h-10 border-4 border-veritas-blue border-t-transparent rounded-full animate-spin" />
                <p className="text-xs font-mono text-white/40 uppercase tracking-widest animate-pulse">Running Neural Outbreak Scan...</p>
              </motion.div>
            )}

            {!isAnalyzing && result && (
              <motion.div 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-6 relative overflow-hidden"
              >
                <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-veritas-blue to-veritas-cyan" />
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-xs font-bold text-white/40 uppercase tracking-wider">Classification Index</h4>
                    <p className="text-sm font-bold mt-1 text-slate-200">OUTBREAK METRICS</p>
                  </div>
                  <span className={`px-2.5 py-1 rounded text-xs font-bold font-mono tracking-wider ${
                    result.riskLevel === 'LOW' ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-400' :
                    result.riskLevel === 'MEDIUM' ? 'bg-amber-500/10 border border-amber-500/20 text-amber-400' :
                    'bg-rose-500/10 border border-rose-500/20 text-rose-400'
                  }`}>
                    {result.riskLevel} RISK
                  </span>
                </div>

                <div className="space-y-4">
                  <RiskItem label="Clickbait Coefficient" value={result.clickbaitRisk} />
                  <RiskItem label="Sentiment Bias / Emotional Bait" value={result.emotionalBias} />
                  <RiskItem label="Context Distortion Margin" value={result.distortionSeverity} />
                </div>

                <div className="pt-4 border-t border-white/5 space-y-2">
                  <p className="text-[10px] font-mono text-white/40 uppercase tracking-wider">Stylistic Commentary</p>
                  <p className="text-xs text-white/70 leading-relaxed italic">
                    "{result.commentary}"
                  </p>
                </div>
              </motion.div>
            )}

            {!isAnalyzing && !result && (
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6 min-h-[300px] flex flex-col items-center justify-center text-center gap-3">
                <HelpCircle className="w-8 h-8 text-white/20" />
                <p className="text-xs text-white/40 max-w-[200px]">
                  Select any viral claim outbreak vector from the list or enter custom headers to analyze misinformation risk factors live today.
                </p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

const RiskItem = ({ label, value }: { label: string; value: number }) => {
  const getProgressColor = (v: number) => {
    if (v < 35) return "bg-emerald-500";
    if (v < 70) return "bg-amber-500";
    return "bg-rose-500";
  };

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between text-xs">
        <span className="text-white/60">{label}</span>
        <span className="font-mono text-white/40 font-bold">{value}%</span>
      </div>
      <div className="h-1 bg-white/10 rounded-full overflow-hidden w-full">
        <div 
          className={`h-full ${getProgressColor(value)} transition-all duration-500`}
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
};

import React, { useState, useEffect } from "react";
import { History, ExternalLink, RefreshCw } from "lucide-react";

export const HistoryPage = () => {
  const [historyList, setHistoryList] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchHistory = () => {
    setIsLoading(true);
    fetch("/api/history")
      .then(res => res.json())
      .then(data => {
        setHistoryList(data);
        setIsLoading(false);
      })
      .catch(err => {
        console.error(err);
        setIsLoading(false);
      });
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  return (
    <div className="space-y-8 relative z-10 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Credibility Explorer</h2>
          <p className="text-white/40 text-xs font-mono uppercase tracking-widest">ID: HIST-QUERY-AUDIT • LEDGER ACCESS SECURE</p>
        </div>
        <button 
          onClick={fetchHistory}
          className="p-2 bg-white/5 border border-white/10 hover:bg-white/10 rounded-lg text-slate-400 hover:text-white transition-colors cursor-pointer"
        >
          <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
        </button>
      </div>

      <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
        <div className="p-6 border-b border-white/10 flex items-center justify-between">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400">Past Audit Summaries</h3>
          <span className="text-xs text-white/30 font-mono">RECORD STORAGE: CLOUD FIRESTORE</span>
        </div>

        {isLoading ? (
          <div className="p-12 text-center flex flex-col items-center justify-center gap-3">
            <div className="w-8 h-8 border-4 border-veritas-blue border-t-transparent rounded-full animate-spin" />
            <p className="text-xs font-mono text-white/30 uppercase">Syncing with Veritas Ledger...</p>
          </div>
        ) : historyList.length === 0 ? (
          <div className="p-12 text-center text-slate-500 font-mono text-sm flex flex-col items-center justify-center gap-2">
            <History className="w-8 h-8 text-white/20 mb-2 animate-pulse" />
            No fact check records found. Start exploring and analyzing verification vectors.
          </div>
        ) : (
          <div className="divide-y divide-white/5">
            {historyList.map((record, i) => (
              <div key={record.id || i} className="p-6 hover:bg-white/[0.01] transition-all flex flex-col md:flex-row md:items-center justify-between gap-6 group">
                <div className="space-y-2 max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`text-[9px] font-bold px-2 py-0.5 rounded border border-opacity-30 uppercase tracking-widest font-mono ${
                      record.verdict === 'True' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30' :
                      record.verdict === 'False' ? 'bg-rose-500/10 text-rose-400 border-rose-500/30' :
                      record.verdict === 'Misleading' ? 'bg-amber-500/10 text-amber-500/30' :
                      'bg-slate-500/10 text-slate-400 border-slate-500'
                    }`}>
                      {record.verdict}
                    </span>
                    <span className="text-[10px] text-white/30 font-mono">CONFIDENCE: {record.confidenceScore}%</span>
                    <span className="text-[10px] text-white/30 font-mono">• {new Date(record.createdAt).toLocaleString()}</span>
                  </div>
                  <h4 className="text-base font-bold text-slate-100 italic group-hover:text-veritas-cyan transition-colors">“{record.claim}”</h4>
                  <p className="text-xs text-white/50 leading-relaxed pr-6">{record.reasoning}</p>
                </div>

                <div className="flex md:flex-col items-start gap-4 md:items-end justify-between shrink-0">
                  <div className="text-left md:text-right">
                    <span className="text-[9px] text-white/30 uppercase tracking-wider block font-bold">Misinf. Risk</span>
                    <span className={`text-xs font-bold font-mono ${
                      record.misinformationRisk === 'LOW' ? 'text-emerald-400' :
                      record.misinformationRisk === 'MEDIUM' ? 'text-amber-400' :
                      'text-rose-400'
                    }`}>{record.misinformationRisk}</span>
                  </div>
                  <div className="flex gap-2">
                    {record.sources?.[0] && (
                      <a 
                        href={record.sources[0].url} 
                        target="_blank" 
                        rel="noreferrer" 
                        className="p-2 bg-white/5 hover:bg-white/10 rounded-lg text-slate-400 hover:text-white border border-white/10 hover:border-veritas-blue/40 transition-colors flex items-center gap-1.5 text-xs font-mono font-bold"
                      >
                        Source <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

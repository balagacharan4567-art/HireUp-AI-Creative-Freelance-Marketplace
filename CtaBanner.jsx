import React from 'react';
import { Sparkles, ArrowRight, Search, Zap } from 'lucide-react';

export default function CtaBanner({ onOpenFindWork, onOpenHireCreator }) {
  return (
    <section className="py-20 relative overflow-hidden bg-[#07090E]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden p-8 sm:p-14 border border-purple-500/30 bg-gradient-to-r from-purple-950/60 via-indigo-950/60 to-slate-950/80 backdrop-blur-2xl shadow-2xl">
          
          {/* Ambient Lighting Background */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/20 rounded-full blur-[100px] pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/20 rounded-full blur-[100px] pointer-events-none" />

          <div className="relative z-10 text-center max-w-3xl mx-auto">
            
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 text-purple-300 text-xs font-semibold uppercase tracking-wider mb-6 border border-white/10 backdrop-blur-md">
              <Zap className="w-3.5 h-3.5 text-yellow-300" />
              Empowering 100,000+ Young Creatives
            </div>

            <h2 className="text-3xl sm:text-5xl font-extrabold font-display text-white tracking-tight leading-tight mb-6">
              Ready to Elevate Your Creative Journey?
            </h2>

            <p className="text-slate-300 text-base sm:text-lg mb-8 max-w-2xl mx-auto leading-relaxed">
              Whether you're looking for your next high-paying video editing client or hiring top motion design talent, HireUp is your launchpad.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={onOpenFindWork}
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-base border border-white/20 transition-all flex items-center justify-center gap-2 backdrop-blur-md shadow-lg"
              >
                <Search className="w-4 h-4 text-purple-400" />
                <span>Find Creative Work</span>
              </button>

              <button
                onClick={onOpenHireCreator}
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 text-white font-semibold text-base transition-all shadow-xl shadow-purple-600/40 flex items-center justify-center gap-2 hover:-translate-y-0.5 group"
              >
                <Sparkles className="w-5 h-5 text-yellow-300 animate-spin-slow" />
                <span>Hire a Creator Now</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

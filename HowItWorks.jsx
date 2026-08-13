import React from 'react';
import { UserCheck, Zap, MessageSquare, ShieldCheck, ArrowRight, Sparkles } from 'lucide-react';
import { HOW_IT_WORKS_STEPS } from '../data/mockData';

const iconMap = {
  UserCheck: UserCheck,
  Zap: Zap,
  MessageSquareCheck: MessageSquare,
  ShieldCheck: ShieldCheck,
};

export default function HowItWorks({ onGetStarted }) {
  return (
    <section id="how-it-works" className="py-24 relative overflow-hidden bg-[#07090E]">
      
      {/* Background Radial Light */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-indigo-600/10 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-4 border border-cyan-500/20">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            Seamless Workflow
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold font-display text-white tracking-tight leading-tight">
            How HireUp Works
          </h2>
          <p className="text-slate-400 mt-4 text-base sm:text-lg leading-relaxed">
            Engineered to remove lowball friction, endless emails, and late payments. HireUp turns your creative craft into a streamlined career.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          
          {HOW_IT_WORKS_STEPS.map((step, idx) => {
            const IconComponent = iconMap[step.iconName] || Zap;

            return (
              <div 
                key={step.number}
                className="relative group rounded-2xl bg-white/[0.03] border border-white/10 p-6 backdrop-blur-xl hover:bg-white/[0.06] hover:border-purple-500/40 transition-all duration-300 flex flex-col justify-between"
              >
                {/* Step Number Glow */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-purple-400 group-hover:scale-110 group-hover:bg-purple-500/20 group-hover:border-purple-500/40 transition-all">
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <span className="text-3xl font-extrabold font-display text-white/20 group-hover:text-purple-400/40 transition-colors">
                    {step.number}
                  </span>
                </div>

                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-cyan-400 bg-cyan-500/10 px-2.5 py-1 rounded-md border border-cyan-500/20 inline-block mb-3">
                    {step.tag}
                  </span>
                  <h3 className="text-xl font-bold font-display text-white mb-1 group-hover:text-purple-300 transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-xs font-semibold text-purple-400/80 mb-3">
                    {step.subtitle}
                  </p>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/[0.05] flex items-center justify-between text-xs text-slate-500 group-hover:text-slate-300">
                  <span>Step {idx + 1} of 4</span>
                  <ArrowRight className="w-4 h-4 text-purple-400 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                </div>
              </div>
            );
          })}

        </div>

        {/* Bottom CTA Box */}
        <div className="mt-16 text-center">
          <button
            onClick={onGetStarted}
            className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-600 text-white font-semibold text-base shadow-xl shadow-purple-600/30 hover:shadow-purple-500/40 hover:-translate-y-0.5 transition-all group"
          >
            <span>Start Building Your Portfolio</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

      </div>
    </section>
  );
}

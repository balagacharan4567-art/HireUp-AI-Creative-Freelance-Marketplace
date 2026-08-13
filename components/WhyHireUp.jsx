import React from 'react';
import { Sparkle, DollarSign, Cpu, CheckCircle2, Layers, Users, Sparkles, Shield, Zap } from 'lucide-react';
import { WHY_HIREUP_FEATURES } from '../data/mockData';

const iconMap = {
  Sparkle: Sparkle,
  DollarSign: DollarSign,
  Cpu: Cpu,
  CheckCircle2: CheckCircle2,
  Layers: Layers,
  Users: Users,
};

export default function WhyHireUp() {
  return (
    <section id="why-hireup" className="py-24 relative overflow-hidden bg-[#07090E]">
      
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-gradient-to-r from-purple-600/10 via-indigo-600/10 to-cyan-500/10 rounded-full blur-[160px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-violet-500/10 text-violet-400 text-xs font-semibold uppercase tracking-wider mb-4 border border-violet-500/20">
            <Sparkles className="w-3.5 h-3.5" />
            The Creator-First Advantage
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold font-display text-white tracking-tight leading-tight">
            Why HireUp?
          </h2>
          <p className="text-slate-400 mt-4 text-base sm:text-lg leading-relaxed">
            We built HireUp because traditional freelance portals weren't designed for video editors, animators, and digital artists. Here's how we fix freelancing for good.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {WHY_HIREUP_FEATURES.map((feature, idx) => {
            const IconComponent = iconMap[feature.iconName] || Sparkle;

            return (
              <div
                key={idx}
                className="group relative rounded-2xl bg-white/[0.03] border border-white/10 p-8 backdrop-blur-xl hover:bg-white/[0.06] hover:border-purple-500/40 transition-all duration-300 flex flex-col justify-between hover:-translate-y-1"
              >
                <div>
                  <div className={`w-12 h-12 rounded-xl border flex items-center justify-center mb-6 ${feature.accent} group-hover:scale-110 transition-transform duration-300`}>
                    <IconComponent className="w-6 h-6" />
                  </div>

                  <h3 className="text-xl font-bold font-display text-white mb-3 group-hover:text-purple-300 transition-colors">
                    {feature.title}
                  </h3>

                  <p className="text-sm text-slate-400 leading-relaxed">
                    {feature.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/[0.05] flex items-center gap-2 text-xs font-semibold text-purple-400">
                  <Zap className="w-3.5 h-3.5" />
                  <span>Feature built for scale</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

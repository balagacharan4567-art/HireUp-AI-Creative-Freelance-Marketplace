import React from 'react';
import { Sparkles, CheckCircle2, Clock, DollarSign, ArrowRight, ShieldCheck, Star } from 'lucide-react';

export default function JobCard({ job, onApply, onViewDetails, isAlreadyApplied }) {
  return (
    <div className="group relative rounded-2xl bg-white/[0.03] border border-white/10 p-6 backdrop-blur-xl hover:bg-white/[0.06] hover:border-purple-500/40 transition-all duration-300 flex flex-col justify-between hover:-translate-y-1 shadow-xl">
      
      {/* Card Header: AI Match Badge + Category Pill */}
      <div>
        <div className="flex items-center justify-between gap-2 mb-4">
          
          {/* AI Match Badge */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-purple-500/20 to-indigo-500/20 border border-purple-500/30 text-purple-300 text-xs font-extrabold shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-yellow-300 animate-pulse" />
            <span>{job.aiMatch}% AI Match</span>
          </div>

          {/* Category Pill */}
          <span className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-white/5 text-slate-300 border border-white/10">
            {job.category}
          </span>
        </div>

        {/* Job Title */}
        <h3 
          onClick={() => onViewDetails(job)}
          className="text-lg font-bold font-display text-white group-hover:text-purple-300 transition-colors cursor-pointer leading-snug mb-3 line-clamp-2"
        >
          {job.title}
        </h3>

        {/* Client Row */}
        <div className="flex items-center gap-2.5 text-xs text-slate-400 mb-4">
          <div className={`w-6 h-6 rounded-lg bg-gradient-to-br ${job.client.avatarBg} flex items-center justify-center text-white font-bold text-[10px]`}>
            {job.client.avatar}
          </div>
          <span className="font-semibold text-slate-200">{job.client.name}</span>
          {job.client.verified && (
            <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" title="Verified Client" />
          )}
          <span className="text-slate-600">•</span>
          <div className="flex items-center gap-1 text-amber-400">
            <Star className="w-3 h-3 fill-amber-400" />
            <span>{job.client.rating}</span>
          </div>
        </div>

        {/* Short Description */}
        <p className="text-xs text-slate-400 leading-relaxed line-clamp-2 mb-4">
          {job.description}
        </p>

        {/* Required Skill Chips */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {job.skills.map((skill, idx) => (
            <span key={idx} className="text-[10px] bg-white/[0.04] text-slate-300 px-2.5 py-1 rounded-md border border-white/[0.06] font-medium">
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* Card Footer: Budget, Deadline & Apply CTA */}
      <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between gap-3">
        <div>
          <div className="text-base font-extrabold text-white flex items-center gap-1">
            <span className="text-cyan-400">{job.budget}</span>
            <span className="text-[10px] font-normal text-slate-400">({job.budgetType})</span>
          </div>
          <div className="flex items-center gap-1 text-[11px] text-slate-400 mt-0.5">
            <Clock className="w-3 h-3 text-slate-500" />
            <span>{job.deadline} deadline</span>
          </div>
        </div>

        {/* Apply CTA Button */}
        {isAlreadyApplied ? (
          <button 
            disabled 
            className="px-4 py-2 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-semibold flex items-center gap-1.5 cursor-default"
          >
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            Applied
          </button>
        ) : (
          <div className="flex items-center gap-2">
            <button
              onClick={() => onViewDetails(job)}
              className="px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/10 text-xs font-semibold transition-colors"
            >
              Details
            </button>
            <button
              onClick={() => onApply(job)}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-xs font-semibold shadow-md shadow-purple-600/30 transition-all flex items-center gap-1 group/btn"
            >
              <span>Apply</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 transition-transform" />
            </button>
          </div>
        )}
      </div>

    </div>
  );
}

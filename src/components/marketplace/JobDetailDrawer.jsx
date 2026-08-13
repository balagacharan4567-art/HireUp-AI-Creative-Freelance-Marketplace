import React from 'react';
import { X, Sparkles, CheckCircle2, Clock, MapPin, Star, ShieldCheck, ArrowRight } from 'lucide-react';

export default function JobDetailDrawer({ job, onClose, onApply, isAlreadyApplied }) {
  if (!job) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-2xl h-full bg-[#0D111D] border-l border-white/15 p-6 sm:p-8 shadow-2xl overflow-y-auto text-white flex flex-col justify-between"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          {/* Close Header */}
          <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-6">
            <div className="flex items-center gap-2">
              <span className="text-xs uppercase font-bold text-cyan-400 bg-cyan-500/10 px-2.5 py-1 rounded border border-cyan-500/20">
                {job.category}
              </span>
              <span className="text-xs text-slate-400">Posted {job.postedTime}</span>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white border border-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* AI Match Banner */}
          <div className="p-4 rounded-2xl bg-gradient-to-r from-purple-950/60 to-indigo-950/60 border border-purple-500/30 mb-6 flex items-start gap-3">
            <Sparkles className="w-5 h-5 text-yellow-300 shrink-0 mt-0.5" />
            <div>
              <div className="text-sm font-extrabold text-purple-300 flex items-center gap-2">
                <span>{job.aiMatch}% AI Match Score</span>
              </div>
              <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                {job.aiMatchReason}
              </p>
            </div>
          </div>

          {/* Title */}
          <h2 className="text-2xl font-bold font-display text-white leading-snug mb-4">
            {job.title}
          </h2>

          {/* Client Card */}
          <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 mb-6 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${job.client.avatarBg} flex items-center justify-center text-white font-bold text-base shadow-md`}>
                {job.client.avatar}
              </div>
              <div>
                <div className="flex items-center gap-1.5 font-bold text-white text-sm">
                  <span>{job.client.name}</span>
                  {job.client.verified && <CheckCircle2 className="w-4 h-4 text-cyan-400" />}
                </div>
                <div className="flex items-center gap-3 text-xs text-slate-400 mt-0.5">
                  <span className="flex items-center gap-1 text-amber-400 font-semibold">
                    <Star className="w-3.5 h-3.5 fill-amber-400" />
                    {job.client.rating}
                  </span>
                  <span>{job.client.totalSpent} spent</span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-slate-500" />
                    {job.client.location}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Key Specs Row */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/5 text-center">
              <div className="text-[11px] text-slate-400 mb-0.5">Budget</div>
              <div className="text-base font-extrabold text-cyan-400">{job.budget}</div>
              <div className="text-[10px] text-slate-500">{job.budgetType}</div>
            </div>
            <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/5 text-center">
              <div className="text-[11px] text-slate-400 mb-0.5">Deadline</div>
              <div className="text-base font-extrabold text-white">{job.deadline}</div>
              <div className="text-[10px] text-slate-500">Delivery Window</div>
            </div>
            <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/5 text-center">
              <div className="text-[11px] text-slate-400 mb-0.5">Level</div>
              <div className="text-sm font-bold text-purple-300 mt-1">{job.experienceLevel}</div>
            </div>
          </div>

          {/* Description */}
          <div className="mb-6">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Project Brief & Details</h4>
            <p className="text-sm text-slate-300 leading-relaxed bg-white/[0.02] p-4 rounded-xl border border-white/5">
              {job.description}
            </p>
          </div>

          {/* Required Skills */}
          <div className="mb-6">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Required Skills & Tools</h4>
            <div className="flex flex-wrap gap-2">
              {job.skills.map((skill, idx) => (
                <span key={idx} className="text-xs bg-purple-500/10 text-purple-300 px-3 py-1 rounded-lg border border-purple-500/20 font-semibold">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Deliverables Checklist */}
          {job.deliverables && (
            <div className="mb-6">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Expected Deliverables</h4>
              <div className="space-y-2">
                {job.deliverables.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* Action Footer */}
        <div className="pt-6 border-t border-white/10 flex items-center justify-between gap-4 mt-6">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Escrow Protected Payment</span>
          </div>

          {isAlreadyApplied ? (
            <button disabled className="px-6 py-3 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-sm font-semibold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              Application Submitted
            </button>
          ) : (
            <button
              onClick={() => { onClose(); onApply(job); }}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-sm font-semibold shadow-lg shadow-purple-600/30 transition-all flex items-center gap-2"
            >
              <span>Apply for this Gig</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>

      </div>
    </div>
  );
}

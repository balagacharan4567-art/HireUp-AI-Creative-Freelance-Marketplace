import React from 'react';
import { FileText, Clock, CheckCircle2, Sparkles, ExternalLink, ShieldCheck, ArrowUpRight, Search } from 'lucide-react';

export default function MyApplications({ applications = [], onBrowseJobs }) {
  return (
    <div className="py-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-2 border border-cyan-500/20">
            <FileText className="w-3.5 h-3.5" />
            Proposal Tracker
          </div>
          <h1 className="text-3xl font-extrabold font-display text-white tracking-tight">
            My Applications
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Track your submitted proposals, client responses, and escrow status.
          </p>
        </div>

        <button
          onClick={onBrowseJobs}
          className="px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-semibold shadow-md shadow-purple-600/30 transition-all flex items-center gap-2 self-start"
        >
          <Search className="w-4 h-4" />
          <span>Browse More Gigs</span>
        </button>
      </div>

      {applications.length > 0 ? (
        <div className="space-y-4">
          {applications.map((app) => (
            <div
              key={app.id}
              className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-xl hover:border-purple-500/40 transition-all"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/10 mb-4">
                
                {/* Left: Job Title & Client */}
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[11px] font-semibold uppercase text-purple-400 bg-purple-500/10 px-2.5 py-0.5 rounded border border-purple-500/20">
                      {app.category}
                    </span>
                    <span className="text-xs text-slate-400">• Applied on {app.submittedAt}</span>
                  </div>
                  <h3 className="text-lg font-bold font-display text-white">
                    {app.jobTitle}
                  </h3>
                  <div className="flex items-center gap-2 text-xs text-slate-400 mt-1">
                    <span className="text-slate-300 font-semibold">{app.clientName}</span>
                    <span className="text-slate-600">•</span>
                    <span className="text-cyan-400 font-bold">Bid: {app.bidAmount}</span>
                    <span className="text-slate-600">•</span>
                    <span className="text-slate-400">{app.deliveryTime} delivery</span>
                  </div>
                </div>

                {/* Right: Status Pill & AI Match */}
                <div className="flex flex-col items-start sm:items-end gap-2">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 text-xs font-semibold">
                    <Clock className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
                    <span>{app.status}</span>
                  </div>

                  <div className="text-xs text-purple-300 flex items-center gap-1 font-semibold">
                    <Sparkles className="w-3.5 h-3.5 text-yellow-300" />
                    <span>{app.aiMatch}% Match Score</span>
                  </div>
                </div>

              </div>

              {/* Proposal Pitch Preview */}
              <div className="mb-4">
                <div className="text-xs text-slate-500 font-semibold uppercase tracking-wider mb-1">Submitted Cover Letter</div>
                <p className="text-xs text-slate-300 leading-relaxed bg-white/[0.02] p-3 rounded-xl border border-white/5">
                  "{app.proposalText}"
                </p>
              </div>

              {/* Portfolio Link & Status Footer */}
              <div className="flex items-center justify-between text-xs text-slate-400 pt-2">
                <a
                  href={app.portfolioLink}
                  target="_blank"
                  rel="noreferrer"
                  className="text-purple-400 hover:text-purple-300 font-semibold flex items-center gap-1 hover:underline"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>View Attached Portfolio Reel</span>
                </a>

                <div className="flex items-center gap-1 text-emerald-400">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Escrow Active</span>
                </div>
              </div>

            </div>
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="text-center py-20 rounded-2xl bg-white/[0.02] border border-white/5 text-slate-400 max-w-xl mx-auto">
          <div className="w-16 h-16 rounded-2xl bg-purple-500/10 border border-purple-500/20 text-purple-400 flex items-center justify-center mx-auto mb-4">
            <FileText className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold font-display text-white mb-2">No Applications Yet</h3>
          <p className="text-xs text-slate-400 max-w-md mx-auto mb-6 leading-relaxed">
            You haven't submitted any job proposals yet. Explore our live creator job feed and apply for video editing, motion design, or poster art gigs!
          </p>
          <button
            onClick={onBrowseJobs}
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-semibold text-xs shadow-lg shadow-purple-600/30 hover:from-purple-500 hover:to-indigo-500 transition-all"
          >
            Explore Creator Gigs &rarr;
          </button>
        </div>
      )}

    </div>
  );
}

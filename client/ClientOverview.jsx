import React from 'react';
import { PlusCircle, Briefcase, FileText, Users, DollarSign, ArrowRight, Sparkles, CheckCircle2, Clock } from 'lucide-react';

export default function ClientOverview({ 
  clientProfile, 
  jobs = [], 
  applications = [], 
  hiredCreators = [], 
  onPostJobClick, 
  onViewJob 
}) {
  // Compute Stats
  const activeJobsCount = jobs.filter(j => j.status === 'Active' || j.status === 'Hiring' || j.status === 'Reviewing Applicants').length;
  const totalAppsCount = applications.length || 25; // includes demo baseline
  const hiredCount = hiredCreators.length || 18;

  return (
    <div className="py-8">
      
      {/* Welcome Banner Header */}
      <div className="p-8 rounded-3xl bg-gradient-to-r from-cyan-950/40 via-indigo-950/40 to-slate-950/80 border border-cyan-500/30 backdrop-blur-2xl mb-8 relative shadow-2xl overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-300 text-xs font-bold uppercase tracking-wider mb-3 border border-cyan-500/20">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              Verified Client Portal
            </div>
            <h1 className="text-3xl font-extrabold font-display text-white tracking-tight">
              WELCOME BACK, {clientProfile.name.toUpperCase()}
            </h1>
            <p className="text-slate-300 mt-2 text-base max-w-xl">
              Find the right creative talent for your next project. Post gigs, review AI matched applicants, and manage escrow payouts.
            </p>
          </div>

          {/* Prominent CTA */}
          <button
            onClick={onPostJobClick}
            className="px-6 py-4 rounded-2xl bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 text-white font-bold text-base shadow-xl shadow-purple-600/30 transition-all flex items-center justify-center gap-2.5 hover:-translate-y-0.5 group shrink-0"
          >
            <PlusCircle className="w-5 h-5 text-yellow-300 group-hover:rotate-90 transition-transform" />
            <span>+ Post a Creative Job</span>
          </button>
        </div>
      </div>

      {/* Statistics Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        
        {/* Stat 1: Active Jobs */}
        <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-xl">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Active Jobs</span>
            <div className="w-9 h-9 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
              <Briefcase className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-extrabold font-display text-white">{activeJobsCount}</div>
          <div className="text-[11px] text-slate-400 mt-1">Currently open for applicants</div>
        </div>

        {/* Stat 2: Applications Received */}
        <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-xl">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Applications</span>
            <div className="w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
              <FileText className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-extrabold font-display text-cyan-400">{totalAppsCount}</div>
          <div className="text-[11px] text-slate-400 mt-1">Proposals & AI matched creators</div>
        </div>

        {/* Stat 3: Creators Hired */}
        <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-xl">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Creators Hired</span>
            <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-extrabold font-display text-white">{hiredCount}</div>
          <div className="text-[11px] text-slate-400 mt-1">Total talent collaborated with</div>
        </div>

        {/* Stat 4: Total Spent */}
        <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-xl">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Total Spent</span>
            <div className="w-9 h-9 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
              <DollarSign className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-extrabold font-display text-emerald-400">{clientProfile.totalSpent}</div>
          <div className="text-[11px] text-slate-400 mt-1">Escrow secured transactions</div>
        </div>

      </div>

      {/* Recent Jobs Section */}
      <div className="p-8 rounded-3xl bg-white/[0.02] border border-white/10">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-xl font-bold font-display text-white">Recent Posted Jobs</h3>
            <p className="text-xs text-slate-400 mt-0.5">Manage live job posts, view applications, and track progress</p>
          </div>

          <button
            onClick={onPostJobClick}
            className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-200 text-xs font-semibold border border-white/10 flex items-center gap-1.5 transition-all"
          >
            <PlusCircle className="w-4 h-4 text-purple-400" />
            <span>Post New Gig</span>
          </button>
        </div>

        {/* Jobs List */}
        <div className="space-y-4">
          {jobs.map(job => (
            <div
              key={job.id}
              onClick={() => onViewJob(job)}
              className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-purple-500/40 transition-all cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-4 group"
            >
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="text-[10px] font-bold uppercase text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded border border-purple-500/20">
                    {job.category}
                  </span>
                  <span className="text-xs text-slate-400">• Posted {job.postedTime}</span>
                </div>
                
                <h4 className="text-base font-bold font-display text-white group-hover:text-purple-300 transition-colors">
                  {job.title}
                </h4>

                <div className="flex items-center gap-4 text-xs text-slate-400 mt-2">
                  <span className="text-cyan-400 font-bold">Budget: {job.budget}</span>
                  <span>{job.applicationsCount} Applications</span>
                  <span>Deadline: {job.deadline}</span>
                </div>
              </div>

              <div className="flex items-center gap-3 self-start sm:self-center">
                {/* Status Badge */}
                <span className={`px-3 py-1 rounded-full text-xs font-bold border ${
                  job.status === 'Reviewing Applicants'
                    ? 'bg-purple-500/10 text-purple-300 border-purple-500/30'
                    : job.status === 'Hiring'
                    ? 'bg-cyan-500/10 text-cyan-300 border-cyan-500/30'
                    : 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30'
                }`}>
                  {job.status}
                </span>

                <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-purple-400 group-hover:translate-x-1 transition-all" />
              </div>
            </div>
          ))}
        </div>

      </div>

    </div>
  );
}

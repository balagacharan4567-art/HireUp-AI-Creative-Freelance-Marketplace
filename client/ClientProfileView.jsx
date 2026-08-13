import React from 'react';
import { CheckCircle2, MapPin, Calendar, Briefcase, DollarSign, Users, Star, ShieldCheck, Building } from 'lucide-react';

export default function ClientProfileView({ clientProfile }) {
  return (
    <div className="py-8">
      
      {/* Header Card */}
      <div className="p-8 rounded-3xl bg-gradient-to-r from-cyan-950/40 via-indigo-950/40 to-slate-950/80 border border-cyan-500/30 backdrop-blur-2xl mb-8 relative shadow-2xl overflow-hidden">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          
          <div className="flex items-center gap-6">
            <div className={`w-24 h-24 rounded-2xl bg-gradient-to-br ${clientProfile.avatarBg} flex items-center justify-center text-white font-extrabold text-3xl shadow-xl border-2 border-white/20`}>
              {clientProfile.avatar}
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-bold font-display text-white">{clientProfile.name}</h1>
                {clientProfile.verified && (
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-cyan-300 bg-cyan-500/10 px-2.5 py-0.5 rounded-full border border-cyan-500/30">
                    <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                    Verified Client
                  </span>
                )}
              </div>

              <div className="text-sm font-semibold text-purple-300 mt-1">{clientProfile.type}</div>
              
              <div className="flex items-center gap-4 text-xs text-slate-400 mt-2">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-slate-500" />
                  {clientProfile.location}
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-slate-500" />
                  Joined {clientProfile.joinedDate}
                </span>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="flex items-center gap-4 w-full md:w-auto">
            <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/10 text-center flex-1 md:flex-none min-w-[110px]">
              <div className="text-xs text-slate-400">Total Spent</div>
              <div className="text-lg font-extrabold text-cyan-400 mt-0.5">{clientProfile.totalSpent}</div>
            </div>
            <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/10 text-center flex-1 md:flex-none min-w-[110px]">
              <div className="text-xs text-slate-400">Projects Completed</div>
              <div className="text-lg font-extrabold text-white mt-0.5">{clientProfile.projectsCompleted}</div>
            </div>
          </div>

        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        <div className="space-y-6">
          <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">Company Overview</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              {clientProfile.bio}
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 space-y-3 text-xs">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">Client Stats</h3>
            <div className="flex justify-between">
              <span className="text-slate-400">Industry:</span>
              <span className="font-semibold text-white">{clientProfile.industry}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Creators Hired:</span>
              <span className="font-semibold text-white">{clientProfile.creatorsHired}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Avg Rating Given:</span>
              <span className="font-bold text-amber-400 flex items-center gap-1">
                <Star className="w-3.5 h-3.5 fill-amber-400" />
                {clientProfile.avgRatingGiven} / 5.0
              </span>
            </div>
          </div>
        </div>

        <div className="md:col-span-2">
          <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">Hiring Trust & Security</h3>
            <div className="p-4 rounded-xl bg-emerald-950/30 border border-emerald-500/30 flex items-start gap-3 mb-4">
              <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-bold text-emerald-300">100% Verified Payment & Escrow History</div>
                <p className="text-[11px] text-slate-300 mt-0.5 leading-relaxed">
                  NeuralCraft Studio deposits all gig payments into HireUp Escrow prior to project commencement. 18 consecutive milestone payouts completed with zero dispute history.
                </p>
              </div>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}

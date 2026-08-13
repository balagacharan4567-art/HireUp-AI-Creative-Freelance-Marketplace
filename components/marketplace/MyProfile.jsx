import React from 'react';
import { User, MapPin, Star, DollarSign, CheckCircle2, ShieldCheck, Play, Award, Edit3 } from 'lucide-react';

export default function MyProfile({ userProfile }) {
  return (
    <div className="py-8">
      
      {/* Profile Header Card */}
      <div className="p-8 rounded-3xl bg-gradient-to-r from-purple-950/40 via-indigo-950/40 to-slate-950/60 border border-white/10 backdrop-blur-2xl mb-8 relative shadow-2xl">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          
          <div className="flex items-center gap-6">
            <div className="relative">
              <div className="w-24 h-24 rounded-2xl bg-gradient-to-tr from-purple-600 via-indigo-600 to-cyan-400 flex items-center justify-center text-white font-extrabold text-3xl shadow-xl border-2 border-white/20">
                AR
              </div>
              <div className="absolute -bottom-2 -right-2 w-7 h-7 rounded-full bg-emerald-500 border-2 border-[#07090E] flex items-center justify-center text-white" title="Verified Creator">
                <CheckCircle2 className="w-4 h-4" />
              </div>
            </div>

            <div>
              <div className="flex items-center gap-3">
                <h1 className="text-2xl font-bold font-display text-white">{userProfile.name}</h1>
                <span className="text-xs px-3 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30 font-semibold">
                  Lvl {userProfile.level} • {userProfile.levelTitle}
                </span>
              </div>

              <div className="text-sm font-semibold text-cyan-400 mt-1">{userProfile.role}</div>
              
              <div className="flex items-center gap-4 text-xs text-slate-400 mt-2">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-slate-500" />
                  {userProfile.location}
                </span>
                <span className="flex items-center gap-1 text-amber-400 font-bold">
                  <Star className="w-3.5 h-3.5 fill-amber-400" />
                  {userProfile.rating} ({userProfile.reviewsCount} reviews)
                </span>
                <span className="text-white font-bold">{userProfile.hourlyRate}</span>
              </div>
            </div>
          </div>

          {/* Key Creator Stats */}
          <div className="flex items-center gap-4 w-full md:w-auto">
            <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/10 text-center flex-1 md:flex-none min-w-[110px]">
              <div className="text-xs text-slate-400">Total Earned</div>
              <div className="text-lg font-extrabold text-emerald-400 mt-0.5">{userProfile.totalEarned}</div>
            </div>
            <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/10 text-center flex-1 md:flex-none min-w-[110px]">
              <div className="text-xs text-slate-400">Completed</div>
              <div className="text-lg font-extrabold text-white mt-0.5">{userProfile.completedJobs} Gigs</div>
            </div>
          </div>

        </div>
      </div>

      {/* Profile Details Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Bio & Skills */}
        <div className="space-y-6">
          
          {/* Bio */}
          <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-xl">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">About Me</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              {userProfile.bio}
            </p>
          </div>

          {/* Technical Skills */}
          <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-xl">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">Verified Creative Tools</h3>
            <div className="flex flex-wrap gap-2">
              {userProfile.skills.map((skill, idx) => (
                <span key={idx} className="text-xs bg-purple-500/10 text-purple-300 px-3 py-1 rounded-lg border border-purple-500/20 font-semibold">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Badges */}
          <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-xl">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">Achievements & Badges</h3>
            <div className="space-y-2.5">
              <div className="flex items-center gap-3 p-2.5 rounded-xl bg-white/[0.02] border border-white/5">
                <Award className="w-5 h-5 text-yellow-400" />
                <div>
                  <div className="text-xs font-bold text-white">Top Retention Editor 2026</div>
                  <div className="text-[10px] text-slate-400">Awarded for 60%+ view duration cuts</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-2.5 rounded-xl bg-white/[0.02] border border-white/5">
                <ShieldCheck className="w-5 h-5 text-cyan-400" />
                <div>
                  <div className="text-xs font-bold text-white">100% Escrow Integrity</div>
                  <div className="text-[10px] text-slate-400">18 consecutive on-time milestone payouts</div>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Right Column: Portfolio Reel & Work Showcase */}
        <div className="lg:col-span-2 space-y-6">
          <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">My Portfolio Showcase</h3>
              <span className="text-xs text-purple-400 font-semibold">Auto-tagged by AI</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              <div className="group relative rounded-xl bg-white/[0.03] border border-white/10 overflow-hidden p-3 hover:border-purple-500/40 transition-all">
                <div className="w-full h-36 rounded-lg bg-gradient-to-tr from-purple-900 to-indigo-900 flex items-center justify-center relative mb-3">
                  <Play className="w-10 h-10 text-white/90 group-hover:scale-110 transition-transform" />
                  <span className="absolute bottom-2 right-2 text-[10px] bg-black/60 text-slate-300 px-2 py-0.5 rounded">2.4M Views</span>
                </div>
                <div className="text-sm font-bold text-white">Cyberpunk Travel Vlog Cut</div>
                <div className="text-xs text-purple-400">Premiere Pro • Color Grade</div>
              </div>

              <div className="group relative rounded-xl bg-white/[0.03] border border-white/10 overflow-hidden p-3 hover:border-purple-500/40 transition-all">
                <div className="w-full h-36 rounded-lg bg-gradient-to-tr from-blue-900 to-cyan-900 flex items-center justify-center relative mb-3">
                  <Play className="w-10 h-10 text-white/90 group-hover:scale-110 transition-transform" />
                  <span className="absolute bottom-2 right-2 text-[10px] bg-black/60 text-slate-300 px-2 py-0.5 rounded">850K Views</span>
                </div>
                <div className="text-sm font-bold text-white">Indie Electronic Album Intros</div>
                <div className="text-xs text-cyan-400">After Effects • Kinetic Type</div>
              </div>

            </div>
          </div>
        </div>

      </div>

    </div>
  );
}

import React from 'react';
import { Trophy, Sparkles, CheckCircle2, Lock, Zap, ArrowRight, ShieldCheck, Star } from 'lucide-react';

export default function MyLevel({ userProfile }) {
  const xpPercent = Math.min(100, Math.round((userProfile.xpCurrent / userProfile.xpNextLevel) * 100));

  const levelsRoadmap = [
    { level: 1, title: 'Novice Creator', xpNeeded: '0 XP', status: 'Unlocked', badgeBg: 'bg-slate-700' },
    { level: 2, title: 'Rising Artist', xpNeeded: '1,000 XP', status: 'Unlocked', badgeBg: 'bg-blue-600' },
    { level: 3, title: 'Pro Visual Creator', xpNeeded: '2,500 XP', status: 'Current', badgeBg: 'bg-purple-600' },
    { level: 4, title: 'Master Director', xpNeeded: '5,000 XP', status: 'Locked', badgeBg: 'bg-indigo-600' },
    { level: 5, title: 'HireUp Legend', xpNeeded: '10,000 XP', status: 'Locked', badgeBg: 'bg-amber-500' },
  ];

  return (
    <div className="py-8">
      
      {/* Level Header Banner */}
      <div className="p-8 rounded-3xl bg-gradient-to-r from-purple-950/60 via-indigo-950/60 to-slate-950/80 border border-purple-500/30 backdrop-blur-2xl mb-8 relative shadow-2xl overflow-hidden">
        
        {/* Glow */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-purple-500/20 rounded-full blur-[100px] pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          
          <div className="flex items-center gap-5">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-yellow-500 via-amber-500 to-purple-600 flex items-center justify-center text-white shadow-xl border border-yellow-400/30">
              <Trophy className="w-10 h-10 text-yellow-200" />
            </div>
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-yellow-500/10 text-yellow-300 text-xs font-bold border border-yellow-500/30 mb-1">
                <Sparkles className="w-3.5 h-3.5" />
                Level {userProfile.level} Creator Status
              </div>
              <h1 className="text-3xl font-extrabold font-display text-white">{userProfile.levelTitle}</h1>
              <p className="text-xs text-slate-300 mt-1">
                Earn XP by delivering on-time gigs, receiving 5-star ratings, and passing AI skills checks.
              </p>
            </div>
          </div>

          {/* XP Meter Box */}
          <div className="w-full md:w-80 p-5 rounded-2xl bg-white/[0.04] border border-white/10">
            <div className="flex items-center justify-between text-xs font-bold mb-2">
              <span className="text-slate-300">Level Progression</span>
              <span className="text-yellow-400 font-mono">{userProfile.xpCurrent} / {userProfile.xpNextLevel} XP</span>
            </div>
            
            {/* Progress Bar */}
            <div className="w-full h-3 rounded-full bg-white/10 overflow-hidden mb-2 p-0.5">
              <div 
                className="h-full rounded-full bg-gradient-to-r from-purple-500 via-indigo-400 to-yellow-400 transition-all duration-500 shadow-md"
                style={{ width: `${xpPercent}%` }}
              />
            </div>
            
            <div className="text-[11px] text-slate-400 text-right font-medium">
              {userProfile.xpNextLevel - userProfile.xpCurrent} XP to Level 4 Master
            </div>
          </div>

        </div>
      </div>

      {/* Perks & Unlocked Benefits */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {userProfile.perks.map((perk, idx) => (
          <div key={idx} className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-xl flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-purple-500/20 border border-purple-500/30 flex items-center justify-center text-purple-300 shrink-0">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white mb-1">{perk.title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">{perk.description}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Level Roadmap Timeline */}
      <div className="p-8 rounded-3xl bg-white/[0.02] border border-white/10">
        <h3 className="text-lg font-bold font-display text-white mb-6 flex items-center gap-2">
          <Trophy className="w-5 h-5 text-yellow-400" />
          <span>Creator Level Progression Roadmap</span>
        </h3>

        <div className="space-y-4">
          {levelsRoadmap.map((item) => (
            <div
              key={item.level}
              className={`p-4 rounded-xl border flex items-center justify-between transition-all ${
                item.status === 'Current'
                  ? 'bg-purple-950/40 border-purple-500/50 shadow-lg shadow-purple-950/30'
                  : item.status === 'Unlocked'
                  ? 'bg-white/[0.03] border-white/10 opacity-80'
                  : 'bg-white/[0.01] border-white/5 opacity-50'
              }`}
            >
              <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-xl ${item.badgeBg} flex items-center justify-center text-white font-bold text-sm shadow-md`}>
                  L{item.level}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-white">{item.title}</span>
                    {item.status === 'Current' && (
                      <span className="text-[10px] bg-purple-500/20 text-purple-300 px-2 py-0.5 rounded font-bold">
                        ACTIVE LEVEL
                      </span>
                    )}
                  </div>
                  <span className="text-xs text-slate-400">Unlocks at {item.xpNeeded}</span>
                </div>
              </div>

              <div>
                {item.status === 'Unlocked' || item.status === 'Current' ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                ) : (
                  <Lock className="w-5 h-5 text-slate-600" />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}

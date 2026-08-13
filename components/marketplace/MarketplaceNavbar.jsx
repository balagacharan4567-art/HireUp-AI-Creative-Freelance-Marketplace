import React from 'react';
import { Zap, Briefcase, FileText, User, Trophy, ArrowLeft, Sparkles, Bell } from 'lucide-react';

export default function MarketplaceNavbar({ 
  activeTab, 
  onTabChange, 
  onBackToHome, 
  applicationsCount = 0,
  userProfile 
}) {
  return (
    <header className="sticky top-[36px] z-40 bg-[#07090E]/90 backdrop-blur-xl border-b border-white/10 py-3">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          
          {/* Logo + Back Link */}
          <div className="flex items-center gap-4">
            <button
              onClick={onBackToHome}
              className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white border border-white/10 transition-all flex items-center gap-1.5 text-xs font-semibold"
              title="Return to Landing Page"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Landing Page</span>
            </button>

            <div 
              onClick={onBackToHome}
              className="flex items-center gap-2.5 cursor-pointer group"
            >
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-purple-600 to-cyan-500 p-[1px] flex items-center justify-center shadow-md">
                <div className="w-full h-full bg-[#07090E] rounded-[7px] flex items-center justify-center">
                  <Zap className="w-4 h-4 text-purple-400 fill-purple-400/20 group-hover:rotate-12 transition-transform" />
                </div>
              </div>
              <div className="flex items-center gap-1">
                <span className="text-lg font-extrabold tracking-tight font-display text-white">
                  Hire<span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-indigo-400 to-cyan-400">Up</span>
                </span>
                <span className="text-[10px] uppercase font-bold text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20">
                  Gigs
                </span>
              </div>
            </div>
          </div>

          {/* Creator Navigation Tabs */}
          <nav className="flex items-center gap-1 bg-white/[0.04] border border-white/10 p-1 rounded-2xl">
            
            {/* Tab 1: Find Work */}
            <button
              onClick={() => onTabChange('find-work')}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all ${
                activeTab === 'find-work'
                  ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-md shadow-purple-600/30'
                  : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
            >
              <Briefcase className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Find Work</span>
            </button>

            {/* Tab 2: My Applications */}
            <button
              onClick={() => onTabChange('my-applications')}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all relative ${
                activeTab === 'my-applications'
                  ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-md shadow-purple-600/30'
                  : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span className="hidden md:inline">My Applications</span>
              {applicationsCount > 0 && (
                <span className="px-1.5 py-0.2 rounded-full bg-cyan-500 text-[#07090E] text-[10px] font-extrabold">
                  {applicationsCount}
                </span>
              )}
            </button>

            {/* Tab 3: My Profile */}
            <button
              onClick={() => onTabChange('my-profile')}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all ${
                activeTab === 'my-profile'
                  ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-md shadow-purple-600/30'
                  : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
            >
              <User className="w-3.5 h-3.5" />
              <span className="hidden md:inline">My Profile</span>
            </button>

            {/* Tab 4: My Level */}
            <button
              onClick={() => onTabChange('my-level')}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all ${
                activeTab === 'my-level'
                  ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-md shadow-purple-600/30'
                  : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
            >
              <Trophy className="w-3.5 h-3.5 text-yellow-400" />
              <span className="hidden md:inline">My Level</span>
              <span className="text-[10px] bg-yellow-500/20 text-yellow-300 px-1.5 py-0.2 rounded font-bold border border-yellow-500/30">
                Lvl {userProfile.level}
              </span>
            </button>

          </nav>

          {/* User Mini Badge */}
          <div className="flex items-center gap-3">
            <div className="hidden lg:flex items-center gap-2.5 py-1 px-2.5 rounded-xl bg-white/5 border border-white/10">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center font-bold text-white text-xs">
                AR
              </div>
              <div className="text-left">
                <div className="text-xs font-bold text-white leading-none">{userProfile.name}</div>
                <div className="text-[10px] text-purple-400 font-semibold">{userProfile.levelTitle}</div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </header>
  );
}

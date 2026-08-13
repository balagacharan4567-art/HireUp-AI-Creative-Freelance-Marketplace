import React from 'react';
import { Zap, PlusCircle, Briefcase, Users, MessageSquare, UserCheck, LayoutDashboard, FileText, CheckCircle2, ArrowRightLeft } from 'lucide-react';

export default function ClientNavbar({ 
  activeTab, 
  onTabChange, 
  clientProfile,
  onSwitchView,
  applicationsCount = 0
}) {
  return (
    <header className="sticky top-[36px] z-40 bg-[#07090E]/95 backdrop-blur-xl border-b border-white/10 py-3">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          
          {/* Logo & Portal Badge */}
          <div className="flex items-center gap-3">
            <div 
              onClick={() => onSwitchView('landing')}
              className="flex items-center gap-2.5 cursor-pointer group"
            >
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-500 via-indigo-600 to-purple-600 p-[1px] flex items-center justify-center shadow-md">
                <div className="w-full h-full bg-[#07090E] rounded-[7px] flex items-center justify-center">
                  <Zap className="w-4 h-4 text-cyan-400 fill-cyan-400/20 group-hover:rotate-12 transition-transform" />
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-lg font-extrabold tracking-tight font-display text-white">
                  Hire<span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-indigo-400 to-purple-400">Up</span>
                </span>
                <span className="text-[10px] uppercase font-bold text-cyan-300 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/30">
                  Client Portal
                </span>
              </div>
            </div>
          </div>

          {/* Client Navigation Tabs */}
          <nav className="hidden lg:flex items-center gap-1 bg-white/[0.04] border border-white/10 p-1 rounded-2xl">
            
            <button
              onClick={() => onTabChange('dashboard')}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
                activeTab === 'dashboard'
                  ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-md shadow-cyan-600/30'
                  : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
            >
              <LayoutDashboard className="w-3.5 h-3.5" />
              <span>Dashboard</span>
            </button>

            <button
              onClick={() => onTabChange('post-job')}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
                activeTab === 'post-job'
                  ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-md shadow-purple-600/30'
                  : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
            >
              <PlusCircle className="w-3.5 h-3.5 text-yellow-300" />
              <span>Post a Job</span>
            </button>

            <button
              onClick={() => onTabChange('my-jobs')}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
                activeTab === 'my-jobs'
                  ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-md shadow-cyan-600/30'
                  : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
            >
              <Briefcase className="w-3.5 h-3.5" />
              <span>My Jobs</span>
            </button>

            <button
              onClick={() => onTabChange('applications')}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all relative ${
                activeTab === 'applications'
                  ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-md shadow-cyan-600/30'
                  : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Applications</span>
              {applicationsCount > 0 && (
                <span className="px-1.5 py-0.2 rounded-full bg-cyan-400 text-[#07090E] text-[10px] font-extrabold">
                  {applicationsCount}
                </span>
              )}
            </button>

            <button
              onClick={() => onTabChange('hired-creators')}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
                activeTab === 'hired-creators'
                  ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-md shadow-cyan-600/30'
                  : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
            >
              <Users className="w-3.5 h-3.5" />
              <span>Hired Creators</span>
            </button>

            <button
              onClick={() => onTabChange('messages')}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
                activeTab === 'messages'
                  ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-md shadow-cyan-600/30'
                  : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Messages</span>
            </button>

            <button
              onClick={() => onTabChange('profile')}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
                activeTab === 'profile'
                  ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-md shadow-cyan-600/30'
                  : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
            >
              <UserCheck className="w-3.5 h-3.5" />
              <span>Profile</span>
            </button>

          </nav>

          {/* Right Side: Role Switcher & Client Profile Card */}
          <div className="flex items-center gap-3">
            
            {/* Global Role Switcher Pill */}
            <div className="flex items-center gap-1 bg-white/5 p-1 rounded-xl border border-white/10 text-[11px]">
              <button
                onClick={() => onSwitchView('landing')}
                className="px-2.5 py-1 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
                title="Go to Landing Page"
              >
                Home
              </button>
              <button
                onClick={() => onSwitchView('creator')}
                className="px-2.5 py-1 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors flex items-center gap-1"
                title="Switch to Creator View"
              >
                <ArrowRightLeft className="w-3 h-3 text-purple-400" />
                Creator
              </button>
            </div>

            {/* Top-Right Client Profile Badge */}
            <div 
              onClick={() => onTabChange('profile')}
              className="flex items-center gap-2.5 py-1 px-3 rounded-xl bg-white/5 border border-white/10 cursor-pointer hover:border-cyan-500/40 transition-all"
            >
              <div className={`w-7 h-7 rounded-lg bg-gradient-to-br ${clientProfile.avatarBg} flex items-center justify-center text-white font-bold text-xs shadow-sm`}>
                {clientProfile.avatar}
              </div>
              <div className="text-left hidden sm:block">
                <div className="text-xs font-bold text-white leading-none flex items-center gap-1">
                  <span>{clientProfile.name}</span>
                  {clientProfile.verified && <CheckCircle2 className="w-3 h-3 text-cyan-400" />}
                </div>
                <div className="text-[10px] text-cyan-400 font-semibold">{clientProfile.type}</div>
              </div>
            </div>

          </div>

        </div>

        {/* Mobile Nav Links Row */}
        <div className="flex lg:hidden items-center gap-2 overflow-x-auto pt-3 pb-1 no-scrollbar">
          {['dashboard', 'post-job', 'my-jobs', 'applications', 'hired-creators', 'messages', 'profile'].map(tab => (
            <button
              key={tab}
              onClick={() => onTabChange(tab)}
              className={`px-3 py-1 rounded-lg text-xs font-semibold whitespace-nowrap capitalize ${
                activeTab === tab ? 'bg-cyan-600 text-white' : 'bg-white/5 text-slate-300'
              }`}
            >
              {tab.replace('-', ' ')}
            </button>
          ))}
        </div>

      </div>
    </header>
  );
}

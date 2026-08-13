import React from 'react';
import { Sparkles, ArrowRight, Play, CheckCircle2, Zap, Shield, Star, Users, Film, Award } from 'lucide-react';
import { STATS } from '../data/mockData';

export default function Hero({ onOpenFindWork, onOpenHireCreator }) {
  return (
    <section className="relative min-h-screen pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden flex items-center">
      {/* Background Ambient Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] sm:w-[900px] h-[400px] sm:h-[600px] bg-gradient-to-tr from-purple-700/20 via-indigo-600/15 to-cyan-500/10 rounded-full blur-[120px] pointer-events-none -z-10" />
      <div className="absolute top-1/3 left-10 w-72 h-72 bg-purple-600/10 rounded-full blur-[100px] pointer-events-none -z-10 animate-pulse-slow" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px] pointer-events-none -z-10" />
      
      {/* Subtle Grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293d0a_1px,transparent_1px),linear-gradient(to_bottom,#1f293d0a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Hero Column */}
          <div className="lg:col-span-7 text-center lg:text-left">
            
            {/* AI Announcement Tag */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-purple-500/30 text-purple-300 text-xs sm:text-sm font-medium mb-6 shadow-inner backdrop-blur-md hover:border-purple-500/50 transition-colors">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-500"></span>
              </span>
              <Sparkles className="w-3.5 h-3.5 text-yellow-300" />
              <span>Next-Gen Creator Freelancing Platform</span>
              <span className="hidden sm:inline-block text-slate-500">•</span>
              <span className="hidden sm:inline-block text-cyan-300 font-semibold">AI Match Engine v2.0</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-6xl lg:text-6xl xl:text-7xl font-extrabold font-display tracking-tight text-white leading-[1.1] mb-6">
              Creative Careers{' '}
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-indigo-300 to-cyan-400 drop-shadow-sm">
                Start Right Here.
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-lg sm:text-xl text-slate-300 font-normal max-w-2xl mx-auto lg:mx-0 leading-relaxed mb-8">
              Showcase your creativity, connect with clients, build your portfolio, and turn your skills into real opportunities.
            </p>

            {/* Primary Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-12">
              
              {/* Action 1: Find Creative Work */}
              <button
                onClick={onOpenFindWork}
                className="w-full sm:w-auto px-7 py-4 rounded-xl bg-white/5 hover:bg-white/10 text-white font-semibold text-base border border-white/15 hover:border-purple-500/50 transition-all duration-300 flex items-center justify-center gap-3 backdrop-blur-md shadow-lg shadow-black/40 group"
              >
                <span>Find Creative Work</span>
                <div className="w-6 h-6 rounded-lg bg-purple-500/20 text-purple-300 flex items-center justify-center group-hover:bg-purple-500/40 transition-colors">
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </button>

              {/* Action 2: Hire a Creator */}
              <button
                onClick={onOpenHireCreator}
                className="w-full sm:w-auto px-7 py-4 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-600 hover:from-purple-500 hover:to-cyan-500 text-white font-semibold text-base transition-all duration-300 flex items-center justify-center gap-3 shadow-xl shadow-purple-600/30 hover:shadow-purple-500/40 hover:-translate-y-0.5 group"
              >
                <Sparkles className="w-5 h-5 text-yellow-300 animate-spin-slow" />
                <span>Hire a Creator</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            {/* Micro Feature Bullets */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-y-2 gap-x-6 text-xs sm:text-sm text-slate-400">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Zero Lowball Bidding</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-cyan-400" />
                <span>Escrow Secured Payments</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-purple-400" />
                <span>Smart AI Matching</span>
              </div>
            </div>

          </div>

          {/* Right Hero Column: Interactive Card Showcase */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Outer Card Glow */}
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-purple-600 via-indigo-500 to-cyan-500 opacity-30 blur-2xl group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>

              {/* Main Card Container */}
              <div className="relative rounded-2xl bg-[#0F1524]/90 border border-white/10 p-6 backdrop-blur-2xl shadow-2xl overflow-hidden">
                
                {/* Header of Mock Card */}
                <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-rose-500/80"></div>
                    <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
                    <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
                    <span className="text-xs text-slate-400 font-mono ml-2">hireup.ai/live-feed</span>
                  </div>
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    LIVE MATCHING
                  </span>
                </div>

                {/* Creator Showcase item 1 */}
                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5 mb-3 hover:border-purple-500/30 transition-colors">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 to-indigo-600 flex items-center justify-center text-white font-bold text-sm shadow-md">
                      RE
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h4 className="text-sm font-semibold text-white truncate">Reels & Shorts Editor Needed</h4>
                        <span className="text-xs font-bold text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded-md">$1,200</span>
                      </div>
                      <p className="text-xs text-slate-400 mt-1">Looking for high-retention video editor for tech channel (1.2M subs)</p>
                      <div className="flex items-center gap-2 mt-2">
                        <span className="text-[10px] bg-purple-500/20 text-purple-300 px-2 py-0.5 rounded">Premier Pro</span>
                        <span className="text-[10px] bg-indigo-500/20 text-indigo-300 px-2 py-0.5 rounded">Color Grading</span>
                        <span className="text-[10px] text-slate-400 ml-auto">Matched 2m ago</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Creator Showcase item 2 */}
                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5 hover:border-blue-500/30 transition-colors">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-cyan-600 flex items-center justify-center text-white font-bold text-sm shadow-md">
                      3D
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h4 className="text-sm font-semibold text-white truncate">Album Cover & 3D Title Art</h4>
                        <span className="text-xs font-bold text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded-md">$850</span>
                      </div>
                      <p className="text-xs text-slate-400 mt-1">Indie Electronic duo seeking futuristic key poster visual</p>
                      <div className="flex items-center gap-2 mt-2">
                        <span className="text-[10px] bg-blue-500/20 text-blue-300 px-2 py-0.5 rounded">Blender</span>
                        <span className="text-[10px] bg-cyan-500/20 text-cyan-300 px-2 py-0.5 rounded">Key Art</span>
                        <span className="text-[10px] text-slate-400 ml-auto">Matched 8m ago</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating Stat Badge */}
                <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs text-slate-300">
                  <div className="flex items-center gap-2">
                    <div className="flex -space-x-2">
                      <div className="w-6 h-6 rounded-full bg-purple-500 border border-[#0F1524] text-[9px] flex items-center justify-center text-white font-bold">AS</div>
                      <div className="w-6 h-6 rounded-full bg-pink-500 border border-[#0F1524] text-[9px] flex items-center justify-center text-white font-bold">ML</div>
                      <div className="w-6 h-6 rounded-full bg-cyan-500 border border-[#0F1524] text-[9px] flex items-center justify-center text-white font-bold">ZT</div>
                    </div>
                    <span className="text-slate-400 text-[11px]">Joined by 12,000+ creators this month</span>
                  </div>
                  <div className="flex items-center gap-1 text-amber-400 font-semibold">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    <span>4.9 / 5</span>
                  </div>
                </div>

              </div>
            </div>
          </div>

        </div>

        {/* Stats Row */}
        <div className="mt-16 pt-10 border-t border-white/[0.08] grid grid-cols-2 md:grid-cols-4 gap-6">
          {STATS.map((stat, idx) => (
            <div key={idx} className="text-center p-4 rounded-xl bg-white/[0.02] border border-white/[0.05]">
              <div className="text-2xl sm:text-3xl font-extrabold font-display text-white text-gradient-purple mb-1">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm text-slate-400 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

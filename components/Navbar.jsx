import React, { useState, useEffect } from 'react';
import { Sparkles, Menu, X, ArrowUpRight, Zap, Search, LogIn, LogOut, UserCircle2 } from 'lucide-react';

export default function Navbar({ onOpenFindWork, onOpenHireCreator, currentUser, onOpenLogin, onLogout }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-[36px] left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-[#07090E]/90 backdrop-blur-xl border-b border-white/10 py-3 shadow-2xl shadow-purple-950/20' 
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 via-indigo-600 to-cyan-400 p-[1px] shadow-lg shadow-purple-500/25 group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-[#07090E] rounded-[11px] flex items-center justify-center">
                <Zap className="w-5 h-5 text-purple-400 fill-purple-400/20 group-hover:rotate-12 transition-transform duration-300" />
              </div>
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="text-xl font-extrabold tracking-tight font-display text-white">
                  Hire<span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-indigo-400 to-cyan-400">Up</span>
                </span>
                <span className="inline-flex items-center px-1.5 py-0.5 rounded-full text-[10px] font-semibold bg-purple-500/10 text-purple-300 border border-purple-500/20">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse mr-1"></span>
                  AI
                </span>
              </div>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-1 bg-white/[0.03] border border-white/[0.08] px-4 py-1.5 rounded-full backdrop-blur-md">
            <a 
              href="#categories" 
              className="px-3.5 py-1.5 text-sm font-medium text-slate-300 hover:text-white transition-colors hover:bg-white/5 rounded-full"
            >
              Categories
            </a>
            <a 
              href="#how-it-works" 
              className="px-3.5 py-1.5 text-sm font-medium text-slate-300 hover:text-white transition-colors hover:bg-white/5 rounded-full"
            >
              How it Works
            </a>
            <a 
              href="#featured-creators" 
              className="px-3.5 py-1.5 text-sm font-medium text-slate-300 hover:text-white transition-colors hover:bg-white/5 rounded-full"
            >
              Featured Creators
            </a>
            <a 
              href="#why-hireup" 
              className="px-3.5 py-1.5 text-sm font-medium text-slate-300 hover:text-white transition-colors hover:bg-white/5 rounded-full"
            >
              Why HireUp
            </a>
          </nav>

          {/* Dual Action CTAs */}
          <div className="hidden lg:flex items-center gap-3">
            {/* Find Creative Work */}
            <button
              onClick={onOpenFindWork}
              className="px-4 py-2 text-sm font-semibold text-slate-200 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 hover:border-purple-500/40 rounded-xl transition-all duration-200 flex items-center gap-1.5 shadow-sm"
            >
              <Search className="w-4 h-4 text-purple-400" />
              Find Creative Work
            </button>

            {/* Account: Log In or logged-in user */}
            {currentUser ? (
              <button
                onClick={onLogout}
                className="px-3.5 py-2 text-sm font-semibold text-slate-200 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 hover:border-red-500/30 rounded-xl transition-all duration-200 flex items-center gap-1.5"
                title="Log out"
              >
                <UserCircle2 className="w-4 h-4 text-cyan-400" />
                <span className="max-w-[100px] truncate">{currentUser.user_metadata?.full_name || currentUser.email}</span>
                <LogOut className="w-3.5 h-3.5 opacity-60" />
              </button>
            ) : (
              <button
                onClick={onOpenLogin}
                className="px-4 py-2 text-sm font-semibold text-slate-200 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 hover:border-purple-500/40 rounded-xl transition-all duration-200 flex items-center gap-1.5 shadow-sm"
              >
                <LogIn className="w-4 h-4 text-purple-400" />
                Log In
              </button>
            )}

            {/* Hire a Creator */}
            <button
              onClick={onOpenHireCreator}
              className="relative group overflow-hidden rounded-xl p-[1px] font-semibold text-sm focus:outline-none"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-500 rounded-xl group-hover:opacity-90 transition-opacity"></span>
              <span className="relative px-5 py-2 rounded-[11px] bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white flex items-center gap-1.5 transition-all shadow-md shadow-purple-600/30">
                <Sparkles className="w-4 h-4 text-yellow-300 animate-spin-slow" />
                Hire a Creator
                <ArrowUpRight className="w-4 h-4 opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-xl bg-white/5 border border-white/10 text-slate-300 hover:text-white focus:outline-none"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-x-0 top-[65px] bg-[#0C101A]/95 backdrop-blur-2xl border-b border-white/10 p-6 transition-all animate-in slide-in-from-top duration-200 shadow-2xl">
          <div className="flex flex-col gap-4">
            <a 
              href="#categories" 
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 text-base font-medium text-slate-200 hover:text-purple-400 border-b border-white/5"
            >
              Creative Categories
            </a>
            <a 
              href="#how-it-works" 
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 text-base font-medium text-slate-200 hover:text-purple-400 border-b border-white/5"
            >
              How HireUp Works
            </a>
            <a 
              href="#featured-creators" 
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 text-base font-medium text-slate-200 hover:text-purple-400 border-b border-white/5"
            >
              Featured Creators
            </a>
            <a 
              href="#why-hireup" 
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 text-base font-medium text-slate-200 hover:text-purple-400 border-b border-white/5"
            >
              Why HireUp
            </a>

            <div className="pt-2 flex flex-col gap-3">
              <button
                onClick={() => { setMobileMenuOpen(false); onOpenFindWork(); }}
                className="w-full py-3 text-sm font-semibold text-white bg-white/5 border border-white/10 rounded-xl flex items-center justify-center gap-2"
              >
                <Search className="w-4 h-4 text-purple-400" />
                Find Creative Work
              </button>
              {currentUser ? (
                <button
                  onClick={() => { setMobileMenuOpen(false); onLogout(); }}
                  className="w-full py-3 text-sm font-semibold text-white bg-white/5 border border-white/10 rounded-xl flex items-center justify-center gap-2"
                >
                  <LogOut className="w-4 h-4 text-red-400" />
                  Log Out ({currentUser.user_metadata?.full_name || currentUser.email})
                </button>
              ) : (
                <button
                  onClick={() => { setMobileMenuOpen(false); onOpenLogin(); }}
                  className="w-full py-3 text-sm font-semibold text-white bg-white/5 border border-white/10 rounded-xl flex items-center justify-center gap-2"
                >
                  <LogIn className="w-4 h-4 text-purple-400" />
                  Log In
                </button>
              )}
              <button
                onClick={() => { setMobileMenuOpen(false); onOpenHireCreator(); }}
                className="w-full py-3 text-sm font-semibold text-white bg-gradient-to-r from-purple-600 to-indigo-600 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-purple-600/30"
              >
                <Sparkles className="w-4 h-4 text-yellow-300" />
                Hire a Creator
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

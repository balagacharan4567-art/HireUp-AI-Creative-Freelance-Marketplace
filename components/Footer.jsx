import React from 'react';
import { Zap, Heart, Twitter, Instagram, Youtube, Linkedin, ArrowUpRight } from 'lucide-react';

export default function Footer({ onOpenCategory }) {
  return (
    <footer className="bg-[#05070B] border-t border-white/[0.08] text-slate-400 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          
          {/* Brand Col */}
          <div className="lg:col-span-2">
            <a href="#" className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-purple-600 to-cyan-500 p-[1px] flex items-center justify-center">
                <div className="w-full h-full bg-[#07090E] rounded-[11px] flex items-center justify-center">
                  <Zap className="w-4 h-4 text-purple-400 fill-purple-400/20" />
                </div>
              </div>
              <span className="text-2xl font-extrabold tracking-tight font-display text-white">
                Hire<span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-indigo-400 to-cyan-400">Up</span>
              </span>
            </a>

            <p className="text-sm text-slate-400 max-w-sm leading-relaxed mb-6">
              HireUp is the AI-powered creative freelancing platform connecting young creators with world-class clients, brands, and projects.
            </p>

            <div className="flex items-center gap-3">
              <a href="#" className="w-9 h-9 rounded-xl bg-white/5 hover:bg-purple-600/20 hover:text-purple-300 border border-white/10 flex items-center justify-center transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-xl bg-white/5 hover:bg-purple-600/20 hover:text-purple-300 border border-white/10 flex items-center justify-center transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-xl bg-white/5 hover:bg-purple-600/20 hover:text-purple-300 border border-white/10 flex items-center justify-center transition-colors">
                <Youtube className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-xl bg-white/5 hover:bg-purple-600/20 hover:text-purple-300 border border-white/10 flex items-center justify-center transition-colors">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Categories Col */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">Categories</h4>
            <ul className="space-y-2.5 text-sm">
              <li><a href="#categories" className="hover:text-white transition-colors">Video Editing</a></li>
              <li><a href="#categories" className="hover:text-white transition-colors">Graphic Design</a></li>
              <li><a href="#categories" className="hover:text-white transition-colors">Motion Graphics</a></li>
              <li><a href="#categories" className="hover:text-white transition-colors">Cinematography</a></li>
              <li><a href="#categories" className="hover:text-white transition-colors">Animators & 3D</a></li>
              <li><a href="#categories" className="hover:text-white transition-colors">Poster Key Art</a></li>
            </ul>
          </div>

          {/* Platform Links */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">Platform</h4>
            <ul className="space-y-2.5 text-sm">
              <li><a href="#how-it-works" className="hover:text-white transition-colors">How it Works</a></li>
              <li><a href="#featured-creators" className="hover:text-white transition-colors">Featured Creators</a></li>
              <li><a href="#why-hireup" className="hover:text-white transition-colors">Why HireUp</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Pricing & Escrow</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Creator Community</a></li>
            </ul>
          </div>

          {/* Newsletter Column */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">Stay Inspired</h4>
            <p className="text-xs text-slate-400 mb-3">Get weekly creative gig drops & industry trends in your inbox.</p>
            <div className="flex flex-col gap-2">
              <input
                type="email"
                placeholder="enter your email..."
                className="px-3.5 py-2.5 rounded-xl bg-white/[0.05] border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-purple-500"
              />
              <button className="w-full py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-semibold text-xs transition-colors shadow-md shadow-purple-600/30">
                Subscribe
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} HireUp Inc. All rights reserved. Creative Careers Start Right Here.
          </div>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-slate-300">Privacy Policy</a>
            <a href="#" className="hover:text-slate-300">Terms of Service</a>
            <a href="#" className="hover:text-slate-300">Cookie Preferences</a>
          </div>
        </div>

      </div>
    </footer>
  );
}

import React, { useState } from 'react';
import { X, Search, Sparkles, CheckCircle2, ArrowRight, Zap, Briefcase, UserCheck } from 'lucide-react';
import { CATEGORIES } from '../data/mockData';

export function FindWorkModal({ isOpen, onClose, onSelectCategory }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-xl rounded-3xl bg-[#0D111D] border border-white/15 p-6 sm:p-8 shadow-2xl shadow-purple-950/50 text-white"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white border border-white/10 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-purple-500/20 border border-purple-500/30 flex items-center justify-center text-purple-400">
            <Search className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-xl font-bold font-display text-white">Find Creative Work</h3>
            <p className="text-xs text-slate-400">Select your specialty to view available paid gigs</p>
          </div>
        </div>

        <div className="space-y-3 mb-6 max-h-72 overflow-y-auto pr-1">
          {CATEGORIES.map((cat) => (
            <div
              key={cat.id}
              onClick={() => { onClose(); onSelectCategory(cat); }}
              className="p-3.5 rounded-xl bg-white/[0.03] border border-white/10 hover:border-purple-500/50 hover:bg-purple-500/10 transition-all cursor-pointer flex items-center justify-between group"
            >
              <div className="flex items-center gap-3">
                <span className="text-sm font-semibold text-white group-hover:text-purple-300">{cat.title}</span>
                <span className="text-[10px] bg-white/5 px-2 py-0.5 rounded text-slate-400">{cat.count}</span>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-purple-400 group-hover:translate-x-1 transition-all" />
            </div>
          ))}
        </div>

        <div className="text-xs text-slate-500 text-center border-t border-white/5 pt-4">
          ✨ Zero lowball bids. AI automatically tags your portfolio for direct client match.
        </div>
      </div>
    </div>
  );
}

export function HireCreatorModal({ isOpen, onClose, preselectedCreator }) {
  const [submitted, setSubmitted] = useState(false);
  const [projectTitle, setProjectTitle] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-xl rounded-3xl bg-[#0D111D] border border-white/15 p-6 sm:p-8 shadow-2xl shadow-purple-950/50 text-white"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={() => { setSubmitted(false); onClose(); }}
          className="absolute top-5 right-5 p-2 rounded-full bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white border border-white/10 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 flex items-center justify-center text-white">
                <Sparkles className="w-5 h-5 text-yellow-300" />
              </div>
              <div>
                <h3 className="text-xl font-bold font-display text-white">
                  {preselectedCreator ? `Hire ${preselectedCreator.name}` : 'Post a Project & Hire Top Talent'}
                </h3>
                <p className="text-xs text-slate-400">Describe your project — AI matches top talent in &lt; 45 mins</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Project Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. YouTube Video Editor for Tech Channel / Album Cover Art"
                  value={projectTitle}
                  onChange={(e) => setProjectTitle(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-white/[0.05] border border-white/10 text-sm text-white focus:outline-none focus:border-purple-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Estimated Budget</label>
                  <select className="w-full px-3 py-2.5 rounded-xl bg-[#121826] border border-white/10 text-xs text-white focus:outline-none focus:border-purple-500">
                    <option>$200 - $500 (Short Form / Thumbnail)</option>
                    <option>$500 - $1,500 (Commercial Cut / 3D Render)</option>
                    <option>$1,500 - $5,000+ (Full Film / Branding)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Timeline</label>
                  <select className="w-full px-3 py-2.5 rounded-xl bg-[#121826] border border-white/10 text-xs text-white focus:outline-none focus:border-purple-500">
                    <option>Urgent (&lt; 48 hrs)</option>
                    <option>1 Week</option>
                    <option>Flexible / Ongoing</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Project Details & References</label>
                <textarea
                  rows={3}
                  placeholder="Paste YouTube inspiration link or specify key deliverables..."
                  className="w-full px-4 py-2 rounded-xl bg-white/[0.05] border border-white/10 text-xs text-white focus:outline-none focus:border-purple-500"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 text-white font-semibold text-sm shadow-xl shadow-purple-600/30 transition-all flex items-center justify-center gap-2"
              >
                <Zap className="w-4 h-4 text-yellow-300" />
                <span>Submit & Match AI Talent</span>
              </button>
            </form>
          </>
        ) : (
          <div className="text-center py-8">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto mb-4 border border-emerald-500/30">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold font-display text-white mb-2">Matching Underway!</h3>
            <p className="text-slate-300 text-sm max-w-md mx-auto mb-6">
              Your request <span className="text-purple-300 font-semibold">"{projectTitle || 'Creative Project'}"</span> has been dispatched to our AI matching engine.
            </p>
            <button
              onClick={() => { setSubmitted(false); onClose(); }}
              className="px-6 py-2.5 rounded-xl bg-white/10 text-white text-xs font-semibold hover:bg-white/20 transition-colors"
            >
              Back to Landing Page
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

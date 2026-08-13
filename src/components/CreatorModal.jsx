import React from 'react';
import { X, Star, MapPin, CheckCircle2, Play, Eye, MessageSquare, ExternalLink, ShieldCheck } from 'lucide-react';

export default function CreatorModal({ creator, onClose, onHireDirect }) {
  if (!creator) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#0D111D] border border-white/15 p-6 sm:p-8 shadow-2xl shadow-purple-950/50 text-white"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white border border-white/10 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 mb-6 pr-8">
          <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${creator.avatarBg} flex items-center justify-center text-white font-extrabold text-2xl shadow-xl border border-white/20 shrink-0`}>
            {creator.avatarInitials}
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-2xl font-bold font-display text-white">{creator.name}</h2>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30">
                {creator.badge}
              </span>
            </div>
            <div className="text-sm text-cyan-400 font-medium mt-0.5">{creator.role}</div>
            <div className="flex items-center gap-4 text-xs text-slate-400 mt-2">
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-slate-500" />
                {creator.location}
              </span>
              <span className="flex items-center gap-1 text-amber-400 font-semibold">
                <Star className="w-3.5 h-3.5 fill-amber-400" />
                {creator.rating} ({creator.reviewsCount} reviews)
              </span>
              <span className="text-white font-bold">{creator.hourlyRate}</span>
            </div>
          </div>
        </div>

        {/* Bio */}
        <p className="text-sm text-slate-300 leading-relaxed mb-6 bg-white/[0.02] p-4 rounded-xl border border-white/5">
          {creator.bio}
        </p>

        {/* Skills */}
        <div className="mb-6">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Technical Skills & Tools</h4>
          <div className="flex flex-wrap gap-2">
            {creator.skills.map((skill, i) => (
              <span key={i} className="text-xs bg-purple-500/10 text-purple-300 px-3 py-1 rounded-lg border border-purple-500/20 font-medium">
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Sample Works Grid */}
        <div className="mb-8">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">Featured Work Showcase</h4>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {creator.portfolioWorks.map((work, idx) => (
              <div 
                key={idx}
                className="group relative rounded-xl bg-white/[0.03] border border-white/10 overflow-hidden hover:border-purple-500/40 transition-all p-3"
              >
                <div className={`w-full h-24 rounded-lg bg-gradient-to-tr ${work.color} flex items-center justify-center relative mb-2`}>
                  <Play className="w-8 h-8 text-white/80 group-hover:scale-110 transition-transform" />
                  <span className="absolute bottom-2 right-2 text-[10px] bg-black/60 backdrop-blur-xs text-slate-300 px-1.5 py-0.5 rounded">
                    {work.views} views
                  </span>
                </div>
                <div className="text-xs font-bold text-white truncate">{work.title}</div>
                <div className="text-[10px] text-slate-400">{work.category}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Modal Action Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-white/10 gap-3">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Escrow Protected Project Booking</span>
          </div>
          <button
            onClick={() => { onClose(); onHireDirect(creator); }}
            className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-sm font-semibold shadow-lg shadow-purple-600/30 transition-all"
          >
            Hire {creator.name.split(' ')[0]}
          </button>
        </div>

      </div>
    </div>
  );
}

import React, { useState } from 'react';
import { Star, MapPin, Sparkles, ExternalLink, Eye, CheckCircle2, ArrowRight } from 'lucide-react';
import { FEATURED_CREATORS } from '../data/mockData';

export default function FeaturedCreators({ onSelectCreator }) {
  return (
    <section id="featured-creators" className="py-24 relative overflow-hidden bg-[#090D16]">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-purple-600/10 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-500/10 text-pink-400 text-xs font-semibold uppercase tracking-wider mb-3 border border-pink-500/20">
              <Sparkles className="w-3.5 h-3.5" />
              Verified Gen-Z Talent
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-white tracking-tight">
              Featured Creators
            </h2>
            <p className="text-slate-400 mt-2 text-base max-w-xl">
              Meet top-performing young editors, animators, DOPs, and poster artists ready for high-impact project collaborations.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400">Handpicked weekly by AI algorithm</span>
          </div>
        </div>

        {/* Creators Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURED_CREATORS.map((creator) => (
            <div
              key={creator.id}
              className="group relative rounded-2xl bg-white/[0.03] border border-white/10 p-6 backdrop-blur-xl hover:bg-white/[0.06] hover:border-purple-500/40 transition-all duration-300 flex flex-col justify-between hover:-translate-y-1.5 shadow-xl"
            >
              <div>
                {/* Header: Avatar + Badge */}
                <div className="flex items-start justify-between mb-4">
                  <div className="relative">
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${creator.avatarBg} flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-purple-950/40 border border-white/20`}>
                      {creator.avatarInitials}
                    </div>
                    <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-emerald-500 border-2 border-[#090D16] flex items-center justify-center">
                      <CheckCircle2 className="w-3 h-3 text-white" />
                    </div>
                  </div>

                  <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-purple-500/10 text-purple-300 border border-purple-500/20">
                    {creator.badge}
                  </span>
                </div>

                {/* Name & Handle */}
                <h3 className="text-lg font-bold font-display text-white group-hover:text-purple-300 transition-colors">
                  {creator.name}
                </h3>
                <div className="flex items-center justify-between text-xs text-slate-400 mt-0.5 mb-3">
                  <span>{creator.handle}</span>
                  <div className="flex items-center gap-1 text-slate-400">
                    <MapPin className="w-3 h-3 text-slate-500" />
                    <span className="text-[11px]">{creator.location}</span>
                  </div>
                </div>

                {/* Role & Bio */}
                <div className="text-xs font-semibold text-cyan-400 bg-cyan-500/10 px-2.5 py-1 rounded-md border border-cyan-500/20 inline-block mb-3">
                  {creator.role}
                </div>
                <p className="text-xs text-slate-400 line-clamp-3 leading-relaxed mb-4">
                  {creator.bio}
                </p>

                {/* Rating & Rate */}
                <div className="flex items-center justify-between text-xs py-2.5 px-3 rounded-xl bg-white/[0.03] border border-white/5 mb-4">
                  <div className="flex items-center gap-1.5 text-amber-400 font-bold">
                    <Star className="w-3.5 h-3.5 fill-amber-400" />
                    <span>{creator.rating}</span>
                    <span className="text-slate-500 font-normal">({creator.reviewsCount})</span>
                  </div>
                  <div className="font-extrabold text-white">
                    {creator.hourlyRate}
                  </div>
                </div>

                {/* Skill Chips */}
                <div className="flex flex-wrap gap-1 mb-4">
                  {creator.skills.slice(0, 3).map((skill, idx) => (
                    <span key={idx} className="text-[10px] bg-white/[0.04] text-slate-300 px-2 py-0.5 rounded border border-white/5">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* View Portfolio Trigger */}
              <button
                onClick={() => onSelectCreator(creator)}
                className="w-full py-2.5 rounded-xl bg-white/5 hover:bg-purple-600 text-slate-200 hover:text-white font-semibold text-xs border border-white/10 hover:border-purple-500 transition-all duration-200 flex items-center justify-center gap-2 group/btn"
              >
                <Eye className="w-3.5 h-3.5 text-purple-400 group-hover/btn:text-white transition-colors" />
                <span>View Portfolio & Work</span>
                <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover/btn:opacity-100 group-hover/btn:translate-x-0.5 transition-all" />
              </button>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

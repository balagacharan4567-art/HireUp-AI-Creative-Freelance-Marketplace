import React, { useState } from 'react';
import { Sparkles, Star, ExternalLink, MessageSquare, CheckCircle2, SlidersHorizontal, ArrowUpDown, ShieldCheck } from 'lucide-react';
import { AI_RECOMMENDED_CREATORS } from '../../data/clientData';

export default function ApplicationsView({ 
  applications = [], 
  onViewCreatorProfile, 
  onHireCreator,
  onOpenMessage
}) {
  const [selectedLevel, setSelectedLevel] = useState('All');
  const [selectedTool, setSelectedTool] = useState('All');
  const [selectedSort, setSelectedSort] = useState('bestMatch');

  // Convert raw applications + mock candidates into applicant cards
  const allApplicants = [
    ...applications.map(app => ({
      id: app.id,
      name: 'Alex Rivera',
      avatarBg: 'from-purple-600 to-indigo-700',
      avatarInitials: 'AR',
      level: 3,
      levelTitle: 'Level 3 • Pro Visual Creator',
      rating: 4.98,
      completedGigs: 18,
      jobTitle: app.jobTitle,
      proposal: app.proposalText,
      bidAmount: app.bidAmount,
      deliveryTime: app.deliveryTime,
      portfolioLink: app.portfolioLink,
      aiMatch: app.aiMatch || 98,
      skills: ['Video Editing', 'Sound Design', 'Color Grading'],
      tools: ['Premiere Pro', 'DaVinci Resolve', 'After Effects']
    })),
    // Additional candidate 1
    {
      id: 'app-cand-2',
      name: 'Maya Chen',
      avatarBg: 'from-pink-600 to-purple-700',
      avatarInitials: 'MC',
      level: 2,
      levelTitle: 'Level 2 • Rising Artist',
      rating: 4.92,
      completedGigs: 11,
      jobTitle: '3D Product Animation',
      proposal: 'I specialize in Blender Octane renders and kinetic typography loops. Can finish within 5 days.',
      bidAmount: '$2,600',
      deliveryTime: '5 Days',
      portfolioLink: 'https://hireup.ai/creator/mayaviz',
      aiMatch: 94,
      skills: ['3D Design', 'Motion Graphics'],
      tools: ['Blender', 'Cinema 4D', 'After Effects']
    },
    // Additional candidate 2
    {
      id: 'app-cand-3',
      name: 'Rohan Mehta',
      avatarBg: 'from-amber-600 to-red-700',
      avatarInitials: 'RM',
      level: 4,
      levelTitle: 'Level 4 • Master Creator',
      rating: 5.0,
      completedGigs: 29,
      jobTitle: 'YouTube Retention Video Editor',
      proposal: '5+ years experience editing top YouTube channels. Pacing retention & sound effects guaranteed.',
      bidAmount: '$1,350',
      deliveryTime: '3 Days',
      portfolioLink: 'https://hireup.ai/creator/rohan_dop',
      aiMatch: 91,
      skills: ['Video Editing', 'Color Grading'],
      tools: ['Premiere Pro', 'DaVinci Resolve', 'RED Camera']
    }
  ];

  // Filtering & Sorting
  const filteredApplicants = allApplicants.filter(cand => {
    const matchesLevel = selectedLevel === 'All' || cand.levelTitle.includes(selectedLevel);
    const matchesTool = selectedTool === 'All' || cand.tools.includes(selectedTool);
    return matchesLevel && matchesTool;
  }).sort((a, b) => {
    if (selectedSort === 'bestMatch') return b.aiMatch - a.aiMatch;
    if (selectedSort === 'highestRated') return b.rating - a.rating;
    if (selectedSort === 'lowestPrice') {
      const valA = parseInt(a.bidAmount.replace(/[^0-9]/g, '')) || 0;
      const valB = parseInt(b.bidAmount.replace(/[^0-9]/g, '')) || 0;
      return valA - valB;
    }
    return 0;
  });

  return (
    <div className="py-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 text-purple-300 text-xs font-bold uppercase tracking-wider mb-2 border border-purple-500/20">
            <Sparkles className="w-3.5 h-3.5 text-yellow-300" />
            Applicant Review Hub
          </div>
          <h1 className="text-3xl font-extrabold font-display text-white tracking-tight">
            Applications Received
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Review proposals, AI match percentages, portfolios, and hire the ideal creator.
          </p>
        </div>
      </div>

      {/* Filter & Sort Bar */}
      <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/10 mb-8 flex flex-wrap items-center justify-between gap-4">
        
        <div className="flex flex-wrap items-center gap-3">
          
          {/* Creator Level Filter */}
          <div className="flex items-center gap-1.5 text-xs text-slate-300">
            <span className="text-slate-500 font-medium">Level:</span>
            <select
              value={selectedLevel}
              onChange={(e) => setSelectedLevel(e.target.value)}
              className="px-2.5 py-1.5 rounded-lg bg-[#121826] border border-white/10 text-xs text-white focus:outline-none focus:border-purple-500"
            >
              <option value="All">All Creator Levels</option>
              <option value="Level 1">Level 1 — Novice</option>
              <option value="Level 2">Level 2 — Rising</option>
              <option value="Level 3">Level 3 — Pro</option>
              <option value="Level 4">Level 4 — Master</option>
            </select>
          </div>

          {/* Tool Filter */}
          <div className="flex items-center gap-1.5 text-xs text-slate-300">
            <span className="text-slate-500 font-medium">Tool:</span>
            <select
              value={selectedTool}
              onChange={(e) => setSelectedTool(e.target.value)}
              className="px-2.5 py-1.5 rounded-lg bg-[#121826] border border-white/10 text-xs text-white focus:outline-none focus:border-purple-500"
            >
              <option value="All">All Tools</option>
              <option value="Premiere Pro">Premiere Pro</option>
              <option value="DaVinci Resolve">DaVinci Resolve</option>
              <option value="Blender">Blender</option>
              <option value="After Effects">After Effects</option>
            </select>
          </div>

        </div>

        {/* Sort Dropdown */}
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <ArrowUpDown className="w-3.5 h-3.5 text-slate-500" />
          <span>Sort by:</span>
          <select
            value={selectedSort}
            onChange={(e) => setSelectedSort(e.target.value)}
            className="px-2.5 py-1.5 rounded-lg bg-[#121826] border border-white/10 text-xs text-white focus:outline-none focus:border-purple-500 font-semibold"
          >
            <option value="bestMatch">Best AI Match</option>
            <option value="highestRated">Highest Rated</option>
            <option value="lowestPrice">Lowest Price</option>
          </select>
        </div>

      </div>

      {/* Applicant Cards List */}
      <div className="space-y-6">
        {filteredApplicants.map(cand => (
          <div
            key={cand.id}
            className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-xl hover:border-purple-500/40 transition-all flex flex-col justify-between"
          >
            <div>
              {/* Header: AI Match Badge + Job Title */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4 pb-3 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-gradient-to-r from-purple-500/20 to-indigo-500/20 text-purple-300 font-extrabold text-xs border border-purple-500/30">
                    {cand.aiMatch}% AI MATCH
                  </span>
                  <span className="text-[10px] text-slate-500 font-mono">AI Match Score — Prototype</span>
                </div>

                <div className="text-xs text-slate-400">
                  Applied for: <span className="font-semibold text-white">{cand.jobTitle}</span>
                </div>
              </div>

              {/* Creator Info Row */}
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-4">
                
                <div className="flex items-center gap-4">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${cand.avatarBg} flex items-center justify-center text-white font-bold text-lg shadow-md`}>
                    {cand.avatarInitials}
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-white flex items-center gap-2">
                      <span>{cand.name}</span>
                    </h3>
                    <div className="text-xs text-purple-300 font-semibold">{cand.levelTitle}</div>
                    
                    <div className="flex items-center gap-3 text-xs text-slate-400 mt-1">
                      <span className="flex items-center gap-1 text-amber-400 font-bold">
                        <Star className="w-3.5 h-3.5 fill-amber-400" />
                        {cand.rating}
                      </span>
                      <span>{cand.completedGigs} completed gigs</span>
                    </div>
                  </div>
                </div>

                {/* Proposed Bid & Delivery */}
                <div className="p-3.5 rounded-xl bg-white/[0.04] border border-white/5 text-left md:text-right w-full md:w-auto">
                  <div className="text-xs text-slate-400">Proposed Bid</div>
                  <div className="text-xl font-extrabold text-cyan-400">{cand.bidAmount}</div>
                  <div className="text-[11px] text-slate-400">{cand.deliveryTime} Delivery</div>
                </div>

              </div>

              {/* Proposal Pitch Text */}
              <div className="mb-4">
                <div className="text-[11px] text-slate-500 font-semibold uppercase tracking-wider mb-1">Proposal Pitch</div>
                <p className="text-xs text-slate-300 leading-relaxed bg-white/[0.02] p-3 rounded-xl border border-white/5">
                  "{cand.proposal}"
                </p>
              </div>

              {/* Tools & Portfolio Link */}
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div className="flex flex-wrap gap-1.5">
                  {cand.tools.map(t => (
                    <span key={t} className="text-[10px] bg-purple-500/10 text-purple-300 px-2.5 py-0.5 rounded border border-purple-500/20 font-medium">
                      {t}
                    </span>
                  ))}
                </div>

                <a
                  href={cand.portfolioLink}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs text-purple-400 hover:text-purple-300 font-semibold flex items-center gap-1 hover:underline"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>View Portfolio Reel</span>
                </a>
              </div>

            </div>

            {/* Action Buttons */}
            <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-end gap-2">
              <button
                onClick={() => onViewCreatorProfile(cand)}
                className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-200 text-xs font-semibold border border-white/10 transition-colors"
              >
                View Profile
              </button>
              <button
                onClick={() => onOpenMessage(cand)}
                className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-200 text-xs font-semibold border border-white/10 flex items-center gap-1.5 transition-colors"
              >
                <MessageSquare className="w-3.5 h-3.5 text-cyan-400" />
                <span>Message</span>
              </button>
              <button
                onClick={() => onHireCreator(cand)}
                className="px-6 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 text-white text-xs font-bold shadow-lg shadow-purple-600/30 transition-all"
              >
                Hire Creator
              </button>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
}

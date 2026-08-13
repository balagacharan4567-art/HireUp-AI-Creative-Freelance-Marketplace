import React, { useState } from 'react';
import { Search, Filter, Sparkles, SlidersHorizontal, ArrowUpDown, X } from 'lucide-react';
import { JOBS_DATA } from '../../data/jobsData';
import JobCard from './JobCard';
import JobDetailDrawer from './JobDetailDrawer';
import ApplyModal from './ApplyModal';

export default function JobMarketplace({ applications = [], onApplyJob }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedBudget, setSelectedBudget] = useState('All');
  const [selectedSkill, setSelectedSkill] = useState('All');
  const [selectedLevel, setSelectedLevel] = useState('All');
  const [sortBy, setSortBy] = useState('aiMatch'); // 'aiMatch' | 'budget' | 'newest'

  const [activeJobForDrawer, setActiveJobForDrawer] = useState(null);
  const [activeJobForApply, setActiveJobForApply] = useState(null);

  const categories = ['All', 'Video Editing', 'Graphic Design', 'Motion Graphics', 'Cinematography', 'Photography', 'Animation', 'Poster Design', 'Content Creation'];
  const skills = ['All', 'Premiere Pro', 'DaVinci Resolve', 'Blender', 'Photoshop', 'After Effects', 'Figma', 'RED Camera'];
  const experienceLevels = ['All', 'Entry Level', 'Intermediate', 'Pro / Expert'];

  // Check if job ID has already been applied for
  const isJobApplied = (jobId) => {
    return applications.some(app => app.jobId === jobId);
  };

  // Filtering Logic
  const filteredJobs = JOBS_DATA.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          job.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          job.skills.some(s => s.toLowerCase().includes(searchQuery.toLowerCase())) ||
                          job.category.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory = selectedCategory === 'All' || job.category === selectedCategory;
    const matchesSkill = selectedSkill === 'All' || job.skills.includes(selectedSkill);
    const matchesLevel = selectedLevel === 'All' || job.experienceLevel === selectedLevel;

    let matchesBudget = true;
    if (selectedBudget === '<500') {
      const val = parseInt(job.budget.replace(/[^0-9]/g, '')) || 0;
      matchesBudget = val < 500;
    } else if (selectedBudget === '500-1500') {
      const val = parseInt(job.budget.replace(/[^0-9]/g, '')) || 0;
      matchesBudget = val >= 500 && val <= 1500;
    } else if (selectedBudget === '>1500') {
      const val = parseInt(job.budget.replace(/[^0-9]/g, '')) || 0;
      matchesBudget = val > 1500;
    }

    return matchesSearch && matchesCategory && matchesSkill && matchesLevel && matchesBudget;
  }).sort((a, b) => {
    if (sortBy === 'aiMatch') return b.aiMatch - a.aiMatch;
    if (sortBy === 'budget') {
      const valA = parseInt(a.budget.replace(/[^0-9]/g, '')) || 0;
      const valB = parseInt(b.budget.replace(/[^0-9]/g, '')) || 0;
      return valB - valA;
    }
    return 0;
  });

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedBudget('All');
    setSelectedSkill('All');
    setSelectedLevel('All');
  };

  const hasActiveFilters = searchQuery !== '' || selectedCategory !== 'All' || selectedBudget !== 'All' || selectedSkill !== 'All' || selectedLevel !== 'All';

  return (
    <div className="py-8 relative">
      
      {/* Top Banner / Feed Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 text-purple-400 text-xs font-semibold uppercase tracking-wider mb-2 border border-purple-500/20">
            <Sparkles className="w-3.5 h-3.5" />
            AI Matched Opportunities
          </div>
          <h1 className="text-3xl font-extrabold font-display text-white tracking-tight">
            Creator Job Feed
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Handpicked creative gigs auto-matched to your technical editor & motion artist profile.
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search keywords, tools, titles..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white/[0.05] border border-white/10 rounded-xl text-xs text-white placeholder-slate-400 focus:outline-none focus:border-purple-500/60 focus:bg-white/[0.08] transition-all"
          />
          {searchQuery && (
            <button onClick={() => setSearchQuery('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white">
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Category Pills Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-6 no-scrollbar">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
              selectedCategory === cat
                ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-md shadow-purple-600/30'
                : 'bg-white/[0.04] text-slate-300 hover:bg-white/[0.08] hover:text-white border border-white/5'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Filter Toolbar Controls */}
      <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/10 mb-8 flex flex-wrap items-center justify-between gap-4">
        
        <div className="flex flex-wrap items-center gap-3">
          
          {/* Budget Filter */}
          <div className="flex items-center gap-1.5 text-xs text-slate-300">
            <span className="text-slate-500 font-medium">Budget:</span>
            <select
              value={selectedBudget}
              onChange={(e) => setSelectedBudget(e.target.value)}
              className="px-2.5 py-1.5 rounded-lg bg-[#121826] border border-white/10 text-xs text-white focus:outline-none focus:border-purple-500"
            >
              <option value="All">Any Budget</option>
              <option value="<500">Under $500</option>
              <option value="500-1500">$500 – $1,500</option>
              <option value=">1500">$1,500+</option>
            </select>
          </div>

          {/* Skill Tool Filter */}
          <div className="flex items-center gap-1.5 text-xs text-slate-300">
            <span className="text-slate-500 font-medium">Tool/Skill:</span>
            <select
              value={selectedSkill}
              onChange={(e) => setSelectedSkill(e.target.value)}
              className="px-2.5 py-1.5 rounded-lg bg-[#121826] border border-white/10 text-xs text-white focus:outline-none focus:border-purple-500"
            >
              {skills.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>

          {/* Experience Level Filter */}
          <div className="flex items-center gap-1.5 text-xs text-slate-300">
            <span className="text-slate-500 font-medium">Level:</span>
            <select
              value={selectedLevel}
              onChange={(e) => setSelectedLevel(e.target.value)}
              className="px-2.5 py-1.5 rounded-lg bg-[#121826] border border-white/10 text-xs text-white focus:outline-none focus:border-purple-500"
            >
              {experienceLevels.map(lvl => <option key={lvl} value={lvl}>{lvl}</option>)}
            </select>
          </div>

          {hasActiveFilters && (
            <button
              onClick={clearFilters}
              className="text-xs text-purple-400 hover:text-purple-300 font-medium flex items-center gap-1 underline"
            >
              Reset Filters
            </button>
          )}

        </div>

        {/* Sort Controls */}
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <ArrowUpDown className="w-3.5 h-3.5 text-slate-500" />
          <span>Sort by:</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-2.5 py-1.5 rounded-lg bg-[#121826] border border-white/10 text-xs text-white focus:outline-none focus:border-purple-500 font-semibold"
          >
            <option value="aiMatch">Highest AI Match</option>
            <option value="budget">Highest Budget</option>
          </select>
        </div>

      </div>

      {/* Results Header */}
      <div className="flex items-center justify-between text-xs text-slate-400 mb-6 px-1">
        <span>Showing <strong className="text-white">{filteredJobs.length}</strong> available creative opportunities</span>
        <span className="text-emerald-400 font-semibold flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          Live Escrow Gigs
        </span>
      </div>

      {/* Job Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredJobs.map(job => (
          <JobCard
            key={job.id}
            job={job}
            onApply={(j) => setActiveJobForApply(j)}
            onViewDetails={(j) => setActiveJobForDrawer(j)}
            isAlreadyApplied={isJobApplied(job.id)}
          />
        ))}
      </div>

      {filteredJobs.length === 0 && (
        <div className="text-center py-16 rounded-2xl bg-white/[0.02] border border-white/5 text-slate-400">
          <p className="text-base font-semibold text-white mb-2">No jobs match your filter selection</p>
          <p className="text-xs text-slate-400 mb-4">Try resetting your search query or selecting "All" categories.</p>
          <button
            onClick={clearFilters}
            className="px-4 py-2 rounded-xl bg-purple-600 text-white text-xs font-semibold hover:bg-purple-500 transition-colors"
          >
            Clear All Filters
          </button>
        </div>
      )}

      {/* Job Detail Slide-Over Drawer */}
      <JobDetailDrawer
        job={activeJobForDrawer}
        onClose={() => setActiveJobForDrawer(null)}
        onApply={(j) => setActiveJobForApply(j)}
        isAlreadyApplied={activeJobForDrawer ? isJobApplied(activeJobForDrawer.id) : false}
      />

      {/* Application Proposal Modal */}
      <ApplyModal
        job={activeJobForApply}
        isOpen={!!activeJobForApply}
        onClose={() => setActiveJobForApply(null)}
        onSubmitProposal={(proposalData) => {
          onApplyJob(proposalData);
          setActiveJobForApply(null);
        }}
      />

    </div>
  );
}

import React, { useState } from 'react';
import { Sparkles, ArrowRight, ArrowLeft, CheckCircle2, ShieldCheck, DollarSign, Layers, Zap, Star, Eye } from 'lucide-react';
import { AI_RECOMMENDED_CREATORS } from '../../data/clientData';

export default function PostJobWizard({ onJobPosted, onViewCreatorProfile, onHireCreatorDirect }) {
  const [step, setStep] = useState(1);
  const [isPosted, setIsPosted] = useState(false);
  const [createdJobData, setCreatedJobData] = useState(null);

  // Form State
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Video Editing');
  const [description, setDescription] = useState('');
  const [projectType, setProjectType] = useState('Fixed Price');

  const [selectedSkills, setSelectedSkills] = useState(['Video Editing', 'Color Grading']);
  const [selectedTools, setSelectedTools] = useState(['Premiere Pro', 'DaVinci Resolve']);
  const [levelPref, setLevelPref] = useState('Level 3 — Pro Visual Creator');
  const [creatorsCount, setCreatorsCount] = useState(1);

  const [budget, setBudget] = useState('1200');
  const [currency, setCurrency] = useState('USD ($)');
  const [deadline, setDeadline] = useState('4 Days');
  const [duration, setDuration] = useState('1 Week');

  const allCategories = [
    'Video Editing', 'Graphic / Poster Design', 'Animation', 'Motion Graphics', 
    'Photography', 'Cinematography', '3D Design', 'Content Creation', 'Thumbnail Design'
  ];

  const skillOptions = ['Video Editing', 'Color Grading', 'Motion Graphics', 'Sound Design', '3D Texturing', 'Brand Identity', 'UI/UX', 'Kinetic Typography'];
  const toolOptions = ['Premiere Pro', 'DaVinci Resolve', 'After Effects', 'Blender', 'Cinema 4D', 'Figma', 'Photoshop', 'RED Camera'];

  const levelOptions = [
    { value: 'Any Level', label: 'Any Level', desc: 'Open to all passionate creators across all tiers' },
    { value: 'Level 1 — Novice Creator', label: 'Level 1 — Novice Creator', desc: 'Ideal for smaller budget & entry-level projects' },
    { value: 'Level 2 — Rising Artist', label: 'Level 2 — Rising Artist', desc: 'Proven initial portfolio & positive client ratings' },
    { value: 'Level 3 — Pro Visual Creator', label: 'Level 3 — Pro Visual Creator', desc: 'Experienced specialist with 15+ verified gig completions' },
    { value: 'Level 4 — Master Creator', label: 'Level 4 — Master Creator', desc: 'Top 5% platform talent for complex, high-budget briefs' },
    { value: 'Level 5 — Elite Creator', label: 'Level 5 — Elite Creator', desc: 'Industry leading directors & senior motion masters' }
  ];

  const toggleSkill = (skill) => {
    if (selectedSkills.includes(skill)) {
      setSelectedSkills(selectedSkills.filter(s => s !== skill));
    } else {
      setSelectedSkills([...selectedSkills, skill]);
    }
  };

  const toggleTool = (tool) => {
    if (selectedTools.includes(tool)) {
      setSelectedTools(selectedTools.filter(t => t !== tool));
    } else {
      setSelectedTools([...selectedTools, tool]);
    }
  };

  const handleFinalSubmit = () => {
    const numericBudget = parseInt(budget) || 1200;
    const newJob = {
      id: `cjob-${Date.now()}`,
      title: title || 'Custom Creative Brief',
      category: category,
      budget: `$${numericBudget}`,
      budgetType: projectType,
      applicationsCount: 0,
      status: 'Reviewing Applicants',
      postedTime: 'Just now',
      deadline: deadline,
      description: description || 'Seeking talented creator for custom creative project.',
      skills: selectedSkills,
      tools: selectedTools,
      levelPreference: levelPref
    };

    setCreatedJobData(newJob);
    onJobPosted(newJob);
    setIsPosted(true);
  };

  const budgetNum = parseInt(budget) || 1200;
  const platformFee = Math.round(budgetNum * 0.05);
  const totalAmount = budgetNum + platformFee;

  return (
    <div className="py-8 max-w-4xl mx-auto">
      
      {!isPosted ? (
        <>
          {/* Header */}
          <div className="mb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 text-purple-300 text-xs font-bold uppercase tracking-wider mb-2 border border-purple-500/20">
              <Sparkles className="w-3.5 h-3.5" />
              Multi-Step Job Poster
            </div>
            <h1 className="text-3xl font-extrabold font-display text-white tracking-tight">
              Post a Creative Job
            </h1>
            <p className="text-slate-400 text-sm mt-1">
              Specify your project details, required tools, level preference, and budget. Our AI matching engine will match top talent instantly.
            </p>
          </div>

          {/* Wizard Steps Progress Bar */}
          <div className="grid grid-cols-4 gap-2 mb-8">
            {[
              { num: 1, label: 'Details' },
              { num: 2, label: 'Requirements' },
              { num: 3, label: 'Budget & Escrow' },
              { num: 4, label: 'Review & Post' }
            ].map(s => (
              <div
                key={s.num}
                onClick={() => { if (step > s.num) setStep(s.num); }}
                className={`p-3 rounded-xl border text-center transition-all ${
                  step === s.num
                    ? 'bg-purple-950/50 border-purple-500 text-white font-bold'
                    : step > s.num
                    ? 'bg-white/5 border-emerald-500/40 text-emerald-300 cursor-pointer'
                    : 'bg-white/[0.02] border-white/5 text-slate-500'
                }`}
              >
                <div className="text-[10px] uppercase font-bold text-slate-400">Step {s.num}</div>
                <div className="text-xs font-semibold">{s.label}</div>
              </div>
            ))}
          </div>

          {/* Form Container */}
          <div className="p-8 rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-2xl shadow-2xl">
            
            {/* STEP 1: PROJECT DETAILS */}
            {step === 1 && (
              <div className="space-y-5 animate-in fade-in duration-200">
                <h3 className="text-lg font-bold font-display text-white border-b border-white/10 pb-3">
                  Step 1 — Project Details
                </h3>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">Job Title *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. YouTube Retention Video Editor for Gaming & Tech Channel"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.05] border border-white/10 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-purple-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">Creative Category *</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-[#121826] border border-white/10 text-sm text-white focus:outline-none focus:border-purple-500"
                  >
                    {allCategories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">Project Description & Scope *</label>
                  <textarea
                    rows={4}
                    placeholder="Describe your creative vision, pacing style, key deliverables, and audio/visual requirements..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.05] border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 leading-relaxed"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">Project Payment Type</label>
                  <div className="grid grid-cols-3 gap-3">
                    {['Fixed Price', 'Hourly', 'Milestone Based'].map(t => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setProjectType(t)}
                        className={`py-3 px-4 rounded-xl text-xs font-semibold border transition-all ${
                          projectType === t
                            ? 'bg-purple-600 border-purple-500 text-white shadow-md shadow-purple-600/30'
                            : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-4 flex justify-end">
                  <button
                    onClick={() => setStep(2)}
                    className="px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 text-white font-semibold text-xs flex items-center gap-2 shadow-lg shadow-purple-600/30"
                  >
                    <span>Next: Requirements</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 2: REQUIREMENTS */}
            {step === 2 && (
              <div className="space-y-6 animate-in fade-in duration-200">
                <h3 className="text-lg font-bold font-display text-white border-b border-white/10 pb-3">
                  Step 2 — Requirements & Creator Level
                </h3>

                {/* Required Skills */}
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-2">Required Skills</label>
                  <div className="flex flex-wrap gap-2">
                    {skillOptions.map(skill => (
                      <button
                        key={skill}
                        type="button"
                        onClick={() => toggleSkill(skill)}
                        className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                          selectedSkills.includes(skill)
                            ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/50'
                            : 'bg-white/5 text-slate-400 border-white/10 hover:text-white'
                        }`}
                      >
                        {skill}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Required Tools */}
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-2">Required Creative Tools</label>
                  <div className="flex flex-wrap gap-2">
                    {toolOptions.map(tool => (
                      <button
                        key={tool}
                        type="button"
                        onClick={() => toggleTool(tool)}
                        className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                          selectedTools.includes(tool)
                            ? 'bg-purple-500/20 text-purple-300 border-purple-500/50'
                            : 'bg-white/5 text-slate-400 border-white/10 hover:text-white'
                        }`}
                      >
                        {tool}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Creator Level Preference */}
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-2">Creator Level Preference</label>
                  <div className="space-y-2">
                    {levelOptions.map(l => (
                      <div
                        key={l.value}
                        onClick={() => setLevelPref(l.value)}
                        className={`p-3.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                          levelPref === l.value
                            ? 'bg-purple-950/40 border-purple-500 text-white'
                            : 'bg-white/[0.02] border-white/10 text-slate-300 hover:bg-white/[0.05]'
                        }`}
                      >
                        <div>
                          <div className="text-xs font-bold text-white">{l.label}</div>
                          <div className="text-[11px] text-slate-400 mt-0.5">{l.desc}</div>
                        </div>
                        {levelPref === l.value && <CheckCircle2 className="w-4 h-4 text-purple-400" />}
                      </div>
                    ))}
                  </div>
                  <div className="text-[11px] text-slate-400 mt-2 italic">
                    💡 Note: HireUp matches all levels. Lower level creators bring high energy for entry budgets, while higher levels bring proven experience.
                  </div>
                </div>

                <div className="pt-4 flex items-center justify-between">
                  <button
                    onClick={() => setStep(1)}
                    className="px-4 py-2.5 rounded-xl bg-white/5 text-slate-300 text-xs font-semibold hover:bg-white/10 flex items-center gap-1"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Back</span>
                  </button>

                  <button
                    onClick={() => setStep(3)}
                    className="px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 text-white font-semibold text-xs flex items-center gap-2 shadow-lg shadow-purple-600/30"
                  >
                    <span>Next: Budget & Escrow</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3: BUDGET & DEADLINE */}
            {step === 3 && (
              <div className="space-y-6 animate-in fade-in duration-200">
                <h3 className="text-lg font-bold font-display text-white border-b border-white/10 pb-3">
                  Step 3 — Budget & Escrow Breakdown
                </h3>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">Project Budget ($) *</label>
                    <input
                      type="number"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-white/[0.05] border border-white/10 text-sm text-white font-bold focus:outline-none focus:border-purple-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">Deadline</label>
                    <input
                      type="text"
                      value={deadline}
                      onChange={(e) => setDeadline(e.target.value)}
                      placeholder="e.g. 4 Days"
                      className="w-full px-4 py-3 rounded-xl bg-white/[0.05] border border-white/10 text-sm text-white focus:outline-none focus:border-purple-500"
                    />
                  </div>
                </div>

                {/* Escrow Breakdown Box (Simulated Prototype) */}
                <div className="p-6 rounded-2xl bg-gradient-to-r from-purple-950/40 to-indigo-950/40 border border-purple-500/30">
                  <div className="flex items-center gap-2 text-xs font-bold text-purple-300 uppercase tracking-wider mb-4">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    <span>Estimated Escrow & Protection Breakdown (Simulated)</span>
                  </div>

                  <div className="space-y-2 text-xs text-slate-300">
                    <div className="flex items-center justify-between py-1 border-b border-white/5">
                      <span>Project Budget</span>
                      <span className="font-bold text-white">${budgetNum}</span>
                    </div>
                    <div className="flex items-center justify-between py-1 border-b border-white/5">
                      <span>Escrow Protected (Held until approved)</span>
                      <span className="font-bold text-emerald-400">${budgetNum}</span>
                    </div>
                    <div className="flex items-center justify-between py-1 border-b border-white/5">
                      <span>Platform Protection Fee (5%)</span>
                      <span className="font-bold text-slate-400">${platformFee}</span>
                    </div>
                    <div className="flex items-center justify-between pt-2 font-bold text-sm text-white">
                      <span>Total Deposit</span>
                      <span className="text-cyan-400">${totalAmount}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 flex items-center justify-between">
                  <button
                    onClick={() => setStep(2)}
                    className="px-4 py-2.5 rounded-xl bg-white/5 text-slate-300 text-xs font-semibold hover:bg-white/10 flex items-center gap-1"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Back</span>
                  </button>

                  <button
                    onClick={() => setStep(4)}
                    className="px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 text-white font-semibold text-xs flex items-center gap-2 shadow-lg shadow-purple-600/30"
                  >
                    <span>Next: Review & Post</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 4: REVIEW & POST */}
            {step === 4 && (
              <div className="space-y-6 animate-in fade-in duration-200">
                <h3 className="text-lg font-bold font-display text-white border-b border-white/10 pb-3">
                  Step 4 — Review & Publish Job
                </h3>

                {/* Job Card Preview */}
                <div className="p-6 rounded-2xl bg-white/[0.04] border border-white/10">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold uppercase text-purple-400 bg-purple-500/10 px-2.5 py-0.5 rounded border border-purple-500/20">
                      {category}
                    </span>
                    <span className="text-xs text-slate-400">{projectType}</span>
                  </div>

                  <h2 className="text-xl font-bold font-display text-white mb-2">
                    {title || 'YouTube Retention Video Editor for Gaming & Tech Channel'}
                  </h2>

                  <p className="text-xs text-slate-300 leading-relaxed mb-4">
                    {description || 'Seeking talented video editor for high-retention cuts...'}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {selectedSkills.map(s => (
                      <span key={s} className="text-[10px] bg-cyan-500/10 text-cyan-300 px-2.5 py-0.5 rounded border border-cyan-500/20">
                        {s}
                      </span>
                    ))}
                    {selectedTools.map(t => (
                      <span key={t} className="text-[10px] bg-purple-500/10 text-purple-300 px-2.5 py-0.5 rounded border border-purple-500/20">
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs">
                    <div>
                      <span className="text-slate-400">Budget: </span>
                      <span className="font-extrabold text-cyan-400">${budgetNum}</span>
                    </div>
                    <div>
                      <span className="text-slate-400">Target Level: </span>
                      <span className="font-bold text-white">{levelPref}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 flex items-center justify-between">
                  <button
                    onClick={() => setStep(3)}
                    className="px-4 py-2.5 rounded-xl bg-white/5 text-slate-300 text-xs font-semibold hover:bg-white/10 flex items-center gap-1"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Back</span>
                  </button>

                  <button
                    onClick={handleFinalSubmit}
                    className="px-8 py-4 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 text-white font-bold text-sm shadow-xl shadow-purple-600/40 transition-all flex items-center gap-2"
                  >
                    <Zap className="w-4 h-4 text-yellow-300" />
                    <span>Post Job Now</span>
                  </button>
                </div>
              </div>
            )}

          </div>
        </>
      ) : (
        /* POSTED SUCCESS SCREEN + INSTANT AI CREATOR MATCHING */
        <div className="space-y-8 animate-in zoom-in-95 duration-300">
          
          {/* Post Confirmation Banner */}
          <div className="p-8 rounded-3xl bg-gradient-to-r from-emerald-950/40 via-indigo-950/40 to-slate-950/80 border border-emerald-500/30 text-center">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto mb-4 border border-emerald-500/30">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h2 className="text-3xl font-extrabold font-display text-white mb-2">
              Your Creative Job is Now Live!
            </h2>
            <p className="text-slate-300 text-sm max-w-md mx-auto mb-4">
              Job ID <span className="font-mono text-cyan-400">{createdJobData?.id}</span> is published to the HireUp creator feed.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 text-purple-300 text-xs font-bold border border-purple-500/30">
              <Sparkles className="w-3.5 h-3.5 text-yellow-300 animate-spin-slow" />
              <span>AI Matching Engine Activated — Prototype</span>
            </div>
          </div>

          {/* AI MATCHING ENGINE RECOMMENDED CREATORS */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-xl font-bold font-display text-white flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-yellow-300" />
                  <span>AI Recommended Creators</span>
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Matched based on required tools ({selectedTools.join(', ')}), level preference, and past portfolio views.
                </p>
              </div>

              <span className="text-xs font-mono text-slate-500 bg-white/5 px-2.5 py-1 rounded">
                AI Match Score — Prototype
              </span>
            </div>

            {/* Recommended Creators Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {AI_RECOMMENDED_CREATORS.slice(0, 3).map(creator => (
                <div
                  key={creator.id}
                  className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-purple-500/40 transition-all flex flex-col justify-between"
                >
                  <div>
                    {/* Header: AI Match Badge */}
                    <div className="flex items-center justify-between mb-4">
                      <span className="px-3 py-1 rounded-full bg-gradient-to-r from-purple-500/20 to-indigo-500/20 text-purple-300 font-extrabold text-xs border border-purple-500/30">
                        {creator.aiMatch}% MATCH
                      </span>
                      <span className="text-[10px] text-slate-500">{creator.aiMatchLabel}</span>
                    </div>

                    {/* Avatar & Name */}
                    <div className="flex items-center gap-3 mb-3">
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${creator.avatarBg} flex items-center justify-center text-white font-bold text-base shadow-md`}>
                        {creator.avatarInitials}
                      </div>
                      <div>
                        <h4 className="text-base font-bold text-white">{creator.name}</h4>
                        <div className="text-xs text-purple-300 font-semibold">{creator.levelTitle}</div>
                        <div className="text-[11px] text-amber-400 flex items-center gap-1 mt-0.5">
                          <Star className="w-3 h-3 fill-amber-400" />
                          <span>{creator.rating} ({creator.reviewsCount} reviews)</span>
                        </div>
                      </div>
                    </div>

                    <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed mb-4">
                      {creator.bio}
                    </p>

                    {/* Skill & Tool Chips */}
                    <div className="flex flex-wrap gap-1 mb-4">
                      {creator.tools.map(t => (
                        <span key={t} className="text-[10px] bg-purple-500/10 text-purple-300 px-2 py-0.5 rounded border border-purple-500/20">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-2">
                    <button
                      onClick={() => onViewCreatorProfile(creator)}
                      className="px-3 py-2 rounded-xl bg-white/5 text-slate-300 hover:text-white text-xs font-semibold border border-white/10"
                    >
                      Profile
                    </button>
                    <button
                      onClick={() => onHireCreatorDirect(creator, createdJobData)}
                      className="px-4 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 text-white text-xs font-semibold shadow-md shadow-purple-600/30"
                    >
                      Hire Creator
                    </button>
                  </div>

                </div>
              ))}
            </div>
          </div>

        </div>
      )}

    </div>
  );
}
